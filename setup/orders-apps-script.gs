/**
 * GreenVita website orders -> Google Sheet.
 *
 * Put this in a NEW Google Sheet (Extensions > Apps Script). Do not put it in the
 * Inventory management sheet or in GreenvitaBot: this script is open to the public
 * and must not be able to reach the ledger.
 *
 * Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone.
 * Copy the /exec link into data/site.json as orders.sheetUrl.
 */
const PRODUCTS_URL = 'https://navkn1.github.io/greenvita/data/products.json';
const EMAIL_ME = true;          // send yourself an email for every new order
const MAX_ORDERS_PER_HOUR = 60; // stops someone flooding the sheet
const HEAD = ['Order No', 'Received', 'Status', 'Name', 'Phone', 'Village', 'Mandal', 'District', 'State', 'PIN', 'Items', 'Total', 'Pay by', 'Notes', 'Check'];
const LINE_HEAD = ['Order No', 'SKU', 'Product', 'Size', 'Qty', 'Price', 'Total'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    if (!e || !e.postData || e.postData.contents.length > 60000) return reply({ ok: false, error: 'bad request' });
    const o = JSON.parse(e.postData.contents);
    if (o.website) return reply({ ok: true, orderId: o.id }); // hidden field: only bots fill it
    const c = o.customer || {}, phone = String(c.phone || '');
    if (!/^GV\d{6}-[A-Z0-9]{4}$/.test(o.id) || !/^[6-9]\d{9}$/.test(phone) || String(c.name || '').trim().length < 2) return reply({ ok: false, error: 'missing details' });
    if (!Array.isArray(o.items) || !o.items.length || o.items.length > 200) return reply({ ok: false, error: 'no items' });

    const live = prices();
    let note = '', total = 0;
    const items = o.items.map(function (i) {
      const p = live && live[i.sku], qty = Number(i.qty);
      if (!(qty > 0 && qty < 100000)) throw new Error('bad quantity');
      if (live && !p) throw new Error('unknown product');
      const price = p ? p.price : Number(i.price);
      if (p && p.price !== Number(i.price)) note = 'Price changed after the customer opened the site';
      total += price * qty;
      return { sku: i.sku, name: p ? p.name : i.name, size: p ? p.size : i.size, qty: qty, price: price, total: price * qty };
    });
    if (!live) note = 'Prices not checked: product list could not be read';

    lock.waitLock(20000);
    const s = tab('Orders', HEAD), ids = s.getLastRow() > 1 ? s.getRange(2, 1, s.getLastRow() - 1, 2).getValues() : [];
    if (ids.some(function (r) { return r[0] === o.id; })) return reply({ ok: true, orderId: o.id }); // same order sent twice
    const hour = Date.now() - 3600000;
    if (ids.filter(function (r) { return r[1] instanceof Date && r[1].getTime() > hour; }).length >= MAX_ORDERS_PER_HOUR) return reply({ ok: false, error: 'busy' });

    const text = items.map(function (i) { return i.name + (i.size === 'per gram' ? ' ' + i.qty + ' g' : ' (' + i.size + ') x ' + i.qty) + ' = ' + i.total; }).join('\n');
    s.appendRow([o.id, new Date(), 'NEW', safe(c.name), phone, safe(c.village), safe(c.mandal), safe(c.district), safe(c.state), safe(c.pin), safe(text, 5000), total, safe(o.pay), safe(o.notes, 400), note]);
    const l = tab('Order items', LINE_HEAD);
    l.getRange(l.getLastRow() + 1, 1, items.length, LINE_HEAD.length).setValues(items.map(function (i) { return [o.id, safe(i.sku), safe(i.name), safe(i.size), i.qty, i.price, i.total]; }));
    SpreadsheetApp.flush();
    lock.releaseLock();
    if (EMAIL_ME) { try { MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'New order ' + o.id + ', Rs ' + total, [c.name, phone, [c.village, c.mandal, c.district, c.state, c.pin].filter(String).join(', '), '', text, '', 'Total: ' + total, 'Pay by: ' + o.pay, o.notes ? 'Note: ' + o.notes : ''].join('\n')); } catch (x) { console.warn(x); } }
    return reply({ ok: true, orderId: o.id, total: total });
  } catch (x) {
    console.error(x);
    return reply({ ok: false, error: 'not saved' });
  } finally {
    try { lock.releaseLock(); } catch (x) { }
  }
}
function doGet() { return reply({ ok: true, service: 'GreenVita orders' }); }
function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
// A leading = + - @ would run as a formula in the sheet, so it is stored as plain text.
function safe(v, n) { const t = String(v == null ? '' : v).slice(0, n || 120).trim(); return /^[=+\-@\t\r]/.test(t) ? "'" + t : t; }
function tab(name, head) {
  const ss = SpreadsheetApp.getActive(); let s = ss.getSheetByName(name);
  if (!s) { s = ss.insertSheet(name); s.appendRow(head); s.setFrozenRows(1); s.getRange(1, 1, 1, head.length).setFontWeight('bold'); }
  return s;
}
function prices() {
  const cache = CacheService.getScriptCache(), hit = cache.get('p');
  if (hit) return JSON.parse(hit);
  try {
    const out = {};
    JSON.parse(UrlFetchApp.fetch(PRODUCTS_URL).getContentText()).forEach(function (p) {
      if (p.hidden || p.askOnly) return;
      p.variants.forEach(function (v) { if (v.price != null) out[v.sku] = { name: p.name, size: v.size, price: v.price }; });
    });
    cache.put('p', JSON.stringify(out), 300);
    return out;
  } catch (x) { console.warn(x); return null; }
}
/** Run this once from the editor to give permission and create the two tabs. */
function setup() { tab('Orders', HEAD); tab('Order items', LINE_HEAD); Logger.log('Products read: ' + Object.keys(prices() || {}).length + ', emails left today: ' + MailApp.getRemainingDailyQuota()); }
