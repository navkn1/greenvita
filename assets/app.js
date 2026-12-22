/* GreenVita Agro Tech shop. No build step: edit data/site.json and data/products.json to change the shop. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('gv.' + k)) ?? d } catch { return d } }, set(k, v) { try { localStorage.setItem('gv.' + k, JSON.stringify(v)) } catch { } } };
const rs = n => '₹' + Math.round(n).toLocaleString('en-IN');
const num = n => (+n.toFixed(2)).toLocaleString('en-IN');
const I = {
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/>', cart: '<path d="M3 4h2.4l2.2 11h10.2L20 7.5H6.2"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="16.5" cy="19.5" r="1.3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="m6 6 12 12M18 6 6 18"/>', home: '<path d="M4 11 12 4l8 7v9h-5.5v-6h-5v6H4z"/>', grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>', pause: '<path d="M8.5 6v12M15.5 6v12"/>', chat: '<path d="M4 19.5 5.3 16A8 8 0 1 1 8.4 18.8z"/>', bin: '<path d="M5 7h14M10 7V4.5h4V7M7 7l.8 12.5h8.4L17 7"/>', next: '<path d="M5 12h14m-6-6 6 6-6 6"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

const T = {
  en: { search: 'Search product, brand or problem', cart: 'Cart', home: 'Home', shop: 'Products', videos: 'Videos', shopAll: 'See all products', ask: 'Ask on WhatsApp', cats: 'Choose by category', catsP: 'Every product we sell, sorted by the job it does.', find: 'What is wrong with your crop?', findP: 'Pick what you see in the field. We show the products made for it.', vids: 'Watch how they work', vidsP: 'Short stories for three products in each category.', kits: 'Ready-made crop kits', kitsP: 'Measured, matched and packed together, so there is nothing to work out.', best: 'What farmers buy most', bestP: 'Taken from our own sales.', steps: 'How ordering works', s1: 'Fill your cart', s1p: 'Choose sizes and quantities. No account needed.', s2: 'Send the order', s2p: 'Give your name, phone and village.', s3: 'We call you', s3p: 'We confirm stock and delivery charge. You pay after that.', inside: 'inside', items: 'items', viewKit: 'See what is inside', addKit: 'Add kit', from: 'From', askPrice: 'Ask for price', perG: 'per gram', all: 'All', results: 'products', sort: 'Sort', sRel: 'Suggested', sLow: 'Price: low to high', sHigh: 'Price: high to low', sName: 'Name A to Z', problem: 'Any problem', none: 'No product matches that.', noneP: 'Try a shorter word, or ask us on WhatsApp.', clear: 'Clear filters', size: 'Size', qty: 'Quantity', grams: 'Quantity in grams', add: 'Add to cart', added: 'Added to cart', buy: 'Order now', helps: 'Used for', acre: 'acre', dose: 'How much do I need?', spray: 'Spray', soil: 'Soil or drip', litres: 'Litres of water', acres: 'Acres', use: 'Use', rate: 'Rate', packs: 'pack', packsN: 'packs', doseN: 'Based on GreenVita dosage. Always follow the label on the pack.', drawn: 'Drawing only. The real pack will look different.', photo: 'The photo may show another pack size. You get the size written here.', kitIn: 'Inside this kit', related: 'Others for the same job', empty: 'Your cart is empty.', emptyP: 'Add a product and it will wait here for you.', total: 'Total', noDel: 'Delivery charge is confirmed on the call.', checkout: 'Place order', where: 'Where should we send it?', name: 'Full name', phone: 'Mobile number', village: 'Village or town', mandal: 'Mandal (optional)', district: 'District', state: 'State', pin: 'PIN code (optional)', notes: 'Anything we should know? (optional)', pay: 'How would you like to pay?', payN: 'You pay only after we confirm the order.', send: 'Send order', sendW: 'Send order on WhatsApp', sending: 'Sending your order…', yours: 'Your order', edit: 'Change items', eName: 'Enter your name.', ePhone: 'Enter a 10-digit mobile number.', eVill: 'Enter your village or town.', eDist: 'Enter your district.', ePin: 'PIN code has 6 digits.', doneT: 'Order received', doneP: 'Thank you. We will call you on {p} to confirm stock and delivery.', doneW: 'One last step: press Send in WhatsApp', doneWP: 'WhatsApp opened with your order written out. Your order reaches us only when you press Send there.', openW: 'Open WhatsApp again', orderNo: 'Order number', keep: 'Continue shopping', fail: 'The order did not go through. Your cart is safe. Check your internet and try again, or send it on WhatsApp.', privacy: 'We use these details only to deliver this order.', remove: 'Remove', close: 'Close', follow: 'Follow us', contact: 'Contact', footH: 'Good crops start below the ground.', safe: 'Crop protection products are poisonous if misused. Read the label, wear gloves and a mask, keep away from children and food, and respect the waiting period before harvest.', art: 'Farm pictures and videos on this site are illustrations, not photographs of results.', restricted: 'This product is restricted and cannot be ordered online. Please speak to us first.', less: 'Less', more: 'More', video: 'Product video', stop: 'Pause video', playv: 'Play video', kit: 'kit', best1: 'Most bought', new1: 'New', crumb: 'Products', loadErr: 'The products could not load. Check your internet and refresh the page.' },
  te: { search: 'మందు, బ్రాండ్ లేదా సమస్య వెతకండి', cart: 'కార్ట్', home: 'హోమ్', shop: 'ఉత్పత్తులు', videos: 'వీడియోలు', shopAll: 'అన్ని ఉత్పత్తులు చూడండి', ask: 'WhatsApp లో అడగండి', cats: 'విభాగం ద్వారా ఎంచుకోండి', catsP: 'మేము అమ్మే ప్రతి ఉత్పత్తి, అది చేసే పని ప్రకారం.', find: 'మీ పంటకు ఏమైంది?', findP: 'పొలంలో కనిపించే సమస్యను ఎంచుకోండి. దానికి తగిన మందులు చూపిస్తాము.', vids: 'ఎలా పనిచేస్తాయో చూడండి', vidsP: 'ప్రతి విభాగంలో మూడు ఉత్పత్తులకు చిన్న వీడియోలు.', kits: 'సిద్ధంగా ఉన్న పంట కిట్లు', kitsP: 'కొలిచి, కలిపి ఒకే చోట ప్యాక్ చేసినవి.', best: 'రైతులు ఎక్కువగా కొనేవి', bestP: 'మా అమ్మకాల ఆధారంగా.', steps: 'ఆర్డర్ ఎలా చేయాలి', s1: 'కార్ట్‌లో వేయండి', s1p: 'సైజు, పరిమాణం ఎంచుకోండి. అకౌంట్ అవసరం లేదు.', s2: 'ఆర్డర్ పంపండి', s2p: 'మీ పేరు, ఫోన్, గ్రామం ఇవ్వండి.', s3: 'మేము ఫోన్ చేస్తాము', s3p: 'స్టాక్, డెలివరీ ఛార్జీ చెబుతాము. ఆ తర్వాతే చెల్లించండి.', inside: 'లోపల', items: 'వస్తువులు', viewKit: 'లోపల ఏముందో చూడండి', addKit: 'కిట్ వేయండి', from: 'నుండి', askPrice: 'ధర అడగండి', perG: 'ఒక గ్రాముకు', all: 'అన్నీ', results: 'ఉత్పత్తులు', sort: 'క్రమం', sRel: 'సూచించినవి', sLow: 'ధర: తక్కువ నుండి', sHigh: 'ధర: ఎక్కువ నుండి', sName: 'పేరు A నుండి Z', problem: 'ఏ సమస్య అయినా', none: 'ఏ ఉత్పత్తీ దొరకలేదు.', noneP: 'చిన్న పదంతో వెతకండి, లేదా WhatsApp లో అడగండి.', clear: 'ఫిల్టర్లు తీసేయండి', size: 'సైజు', qty: 'పరిమాణం', grams: 'పరిమాణం (గ్రాములు)', add: 'కార్ట్‌లో వేయండి', added: 'కార్ట్‌లో వేశాము', buy: 'ఇప్పుడే ఆర్డర్ చేయండి', helps: 'దేనికి వాడతారు', acre: 'ఎకరా', dose: 'నాకు ఎంత కావాలి?', spray: 'పిచికారీ', soil: 'నేల లేదా డ్రిప్', litres: 'నీరు (లీటర్లు)', acres: 'ఎకరాలు', use: 'వాడండి', rate: 'మోతాదు', packs: 'ప్యాక్', packsN: 'ప్యాక్‌లు', doseN: 'GreenVita మోతాదు ప్రకారం. ప్యాక్‌పై ఉన్న సూచనలనే పాటించండి.', drawn: 'ఇది బొమ్మ మాత్రమే. అసలు ప్యాక్ వేరుగా ఉంటుంది.', photo: 'ఫోటోలో వేరే సైజు ఉండవచ్చు. ఇక్కడ రాసిన సైజే మీకు వస్తుంది.', kitIn: 'ఈ కిట్‌లో ఉన్నవి', related: 'ఇదే పనికి ఇతర ఉత్పత్తులు', empty: 'మీ కార్ట్ ఖాళీగా ఉంది.', emptyP: 'ఉత్పత్తిని వేస్తే ఇక్కడ కనిపిస్తుంది.', total: 'మొత్తం', noDel: 'డెలివరీ ఛార్జీ ఫోన్‌లో చెబుతాము.', checkout: 'ఆర్డర్ చేయండి', where: 'ఎక్కడికి పంపాలి?', name: 'పూర్తి పేరు', phone: 'మొబైల్ నంబర్', village: 'గ్రామం లేదా పట్టణం', mandal: 'మండలం (ఐచ్ఛికం)', district: 'జిల్లా', state: 'రాష్ట్రం', pin: 'పిన్ కోడ్ (ఐచ్ఛికం)', notes: 'ఇంకేమైనా చెప్పాలా? (ఐచ్ఛికం)', pay: 'ఎలా చెల్లిస్తారు?', payN: 'మేము ఆర్డర్ ఖరారు చేసిన తర్వాతే చెల్లించండి.', send: 'ఆర్డర్ పంపండి', sendW: 'WhatsApp లో ఆర్డర్ పంపండి', sending: 'మీ ఆర్డర్ పంపుతున్నాము…', yours: 'మీ ఆర్డర్', edit: 'మార్చండి', eName: 'మీ పేరు రాయండి.', ePhone: '10 అంకెల మొబైల్ నంబర్ రాయండి.', eVill: 'మీ గ్రామం రాయండి.', eDist: 'మీ జిల్లా రాయండి.', ePin: 'పిన్ కోడ్ 6 అంకెలు ఉండాలి.', doneT: 'ఆర్డర్ అందింది', doneP: 'ధన్యవాదాలు. స్టాక్, డెలివరీ వివరాలకు {p} కు ఫోన్ చేస్తాము.', doneW: 'చివరి పని: WhatsApp లో Send నొక్కండి', doneWP: 'మీ ఆర్డర్ రాసి WhatsApp తెరిచాము. అక్కడ Send నొక్కితేనే ఆర్డర్ మాకు చేరుతుంది.', openW: 'WhatsApp మళ్ళీ తెరవండి', orderNo: 'ఆర్డర్ నంబర్', keep: 'ఇంకా చూడండి', fail: 'ఆర్డర్ వెళ్ళలేదు. మీ కార్ట్ అలాగే ఉంది. ఇంటర్నెట్ చూసి మళ్ళీ ప్రయత్నించండి, లేదా WhatsApp లో పంపండి.', privacy: 'ఈ వివరాలు ఈ ఆర్డర్ డెలివరీకి మాత్రమే వాడతాము.', remove: 'తీసేయండి', close: 'మూసివేయండి', follow: 'మమ్మల్ని అనుసరించండి', contact: 'సంప్రదించండి', footH: 'మంచి పంట నేల కింద మొదలవుతుంది.', safe: 'పంట రక్షణ మందులు తప్పుగా వాడితే ప్రమాదకరం. లేబుల్ చదవండి, గ్లోవ్స్, మాస్క్ వేసుకోండి, పిల్లలకు, ఆహారానికి దూరంగా ఉంచండి, కోతకు ముందు వేచి ఉండాల్సిన రోజులు పాటించండి.', art: 'ఈ సైట్‌లోని పొలం చిత్రాలు, వీడియోలు బొమ్మలు మాత్రమే, ఫలితాల ఫోటోలు కావు.', restricted: 'ఇది నియంత్రిత మందు. ఆన్‌లైన్‌లో ఆర్డర్ చేయలేరు. ముందు మాతో మాట్లాడండి.', less: 'తగ్గించు', more: 'పెంచు', video: 'ఉత్పత్తి వీడియో', stop: 'వీడియో ఆపు', playv: 'వీడియో చూడు', kit: 'కిట్', best1: 'ఎక్కువ అమ్మకం', new1: 'కొత్తది', crumb: 'ఉత్పత్తులు', loadErr: 'ఉత్పత్తులు రాలేదు. ఇంటర్నెట్ చూసి పేజీని రిఫ్రెష్ చేయండి.' }
};
let S, P, lang = store.get('lang', null), cart = store.get('cart', []), lastFocus;
const t = k => (T[lang] || T.en)[k] ?? T.en[k];
const L = (o, k) => (lang === 'te' && o[k + '_te']) || o[k] || '';
const byId = id => P.find(p => p.id === id), cat = id => S.categories.find(c => c.id === id) || S.categories.at(-1);
const small = u => u.replace('.webp', '-s.webp');
const img = (p, v) => (v || p.variants.find(x => !x.drawn) || p.variants[0]).image;
const priced = p => p.variants.filter(v => v.price != null);
const canBuy = (p, v) => !p.askOnly && v.price != null;
const wa = msg => `https://wa.me/${S.shop.whatsapp}?text=${encodeURIComponent(msg)}`;
const unit = v => v.size === 'per gram' ? t('perG') : v.size === '1 kit' ? '1 ' + t('kit') : v.size;
const kitImgs = p => (p.contents || []).map(c => byId(c.id)).filter(Boolean);
const count = () => cart.length;

/* cart */
const line = c => { const p = byId(c.id), v = p && p.variants.find(x => x.sku === c.sku); return p && v && !p.hidden && canBuy(p, v) ? { c, p, v, total: v.price * c.qty } : null };
const lines = () => cart.map(line).filter(Boolean);
const total = () => lines().reduce((a, l) => a + l.total, 0);
const clampQ = (v, q) => { const m = v.min || 1, s = v.step || 1; q = Math.round((+q || m) / s) * s; return Math.max(m, Math.min(99999, q)) };
function save() { store.set('cart', cart); $$('.count').forEach(e => { e.textContent = count(); e.hidden = !count() }) }
function add(p, v, q) { q = clampQ(v, q || v.start || v.min || 1); const e = cart.find(c => c.sku === v.sku); if (e) e.qty = clampQ(v, e.qty + q); else cart.push({ id: p.id, sku: v.sku, qty: q }); save(); toast(`${t('added')}: ${p.name}`) }
function toast(m) { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toast.k); toast.k = setTimeout(() => e.classList.remove('on'), 2200) }
const qtyBox = (v, q, sku) => `<span class="qty" data-qty="${esc(sku)}"><button type="button" data-d="-1" aria-label="${t('less')}">−</button><input type="number" inputmode="numeric" value="${q}" min="${v.min || 1}" step="${v.step || 1}" aria-label="${v.min ? t('grams') : t('qty')}"><button type="button" data-d="1" aria-label="${t('more')}">+</button></span>`;

function drawCart() {
  const ls = lines(), d = $('#cart');
  d.innerHTML = `<div class="ch"><h2 id="cartTitle">${t('cart')}</h2><button class="x" data-close aria-label="${t('close')}">${ic('x')}</button></div>
  <div class="cl">${ls.length ? ls.map(({ c, p, v, total }) => `<div class="ci">${thumb(p, v)}<div class="nm">${esc(p.name)}<small>${esc(unit(v))}, ${rs(v.price)}</small></div><button class="x" data-rm="${esc(v.sku)}" aria-label="${t('remove')} ${esc(p.name)}">${ic('bin')}</button>${qtyBox(v, c.qty, v.sku)}<span class="tot">${rs(total)}</span></div>`).join('') : `<div class="empty"><h3>${t('empty')}</h3><p>${t('emptyP')}</p><a class="btn" href="#/shop" data-close>${t('shopAll')}</a></div>`}</div>
  ${ls.length ? `<div class="cf"><div class="row"><span>${t('total')}</span><span class="price">${rs(totalOf(ls))}</span></div><small>${t('noDel')}</small><a class="btn buy" href="#/order" data-close>${t('checkout')}</a></div>` : ''}`;
}
const totalOf = ls => ls.reduce((a, l) => a + l.total, 0);
const thumb = (p, v) => p.contents ? `<img src="${small(img(kitImgs(p)[0]))}" alt="">` : `<img src="${small(img(p, v))}" alt="">`;
function openCart() { drawCart(); const d = $('#cart'); if (!d.open) { lastFocus = document.activeElement; d.showModal() } }

/* pieces */
const fan = (p, n) => `<div class="fan" aria-hidden="true">${kitImgs(p).slice(0, n).map(k => `<img loading="lazy" src="${small(img(k))}" alt="" width="420" height="420">`).join('')}</div>`;
const badge = p => p.badge ? `<span class="badge">${p.badge === 'new' ? t('new1') : p.badge === 'best' ? t('best1') : esc(p.badge)}</span>` : '';
function card(p) {
  const pr = priced(p), v = pr[0], many = p.variants.length > 1;
  const buy = v && !p.askOnly;
  return `<article class="card">${badge(p)}<div class="im">${p.contents ? `<div style="aspect-ratio:1;display:grid;align-items:center">${fan(p, 5)}</div>` : `<img loading="lazy" src="${small(img(p))}" alt="${esc(p.name)}" width="420" height="420">`}</div>
  <div class="b"><h3><a href="#/p/${p.id}">${esc(p.name)}</a></h3>${p.formula || p.contents ? `<p class="f">${esc(p.formula || `${p.contents.length} ${t('items')}`)}</p>` : ''}
  <div class="row"><span class="price">${buy ? rs(v.price) : ''}<small>${buy ? esc(many ? p.variants.map(unit).join(', ') : unit(v)) : t('askPrice')}</small></span>
  ${buy ? `<button class="add" data-add="${p.id}" aria-label="${t('add')}: ${esc(p.name)}, ${esc(unit(v))}">${ic('plus')}</button>` : `<a class="add" style="background:var(--green)" target="_blank" rel="noopener" href="${wa('Price and stock for ' + p.name + '?')}" aria-label="${t('askPrice')}: ${esc(p.name)}">${ic('chat')}</a>`}</div></div></article>`
}
const vidCard = v => { const p = byId(v.product); return p ? `<div class="vid" data-cat="${v.category}"><video muted loop playsinline preload="none" poster="${v.poster}" src="${v.src}" aria-label="${esc(L(v, 'line'))} ${esc(p.name)}"></video><button class="play" aria-label="${t('playv')}: ${esc(p.name)}">${ic('play')}</button><a href="#/p/${p.id}"><span>${esc(p.name)}</span>${ic('next')}</a></div>` : '' };

/* pages */
function home() {
  const vis = P.filter(p => !p.hidden), packs = { kits: 'nutri', pesticides: 'green-claim', fungicides: 'green-gold', herbicides: 'green-d', micro: 'zinc-pro', npk: 'phospho-plus', organic: 'neem-oil-with-emulsifier', bio: 'trichoderma-viride-5-billion', pgr: 'flower-booster' };
  const cats = S.categories.filter(c => c.id !== 'kits' && c.id !== 'other' && vis.some(p => p.category === c.id));
  return `<section class="hero"><picture><source media="(max-width:760px)" srcset="assets/img/hero-tall.webp"><img src="assets/img/hero-wide.webp" alt="" fetchpriority="high" width="2200" height="1238"></picture>
  <div class="say"><h1>${esc(L(S.hero, 'title'))}</h1><p>${esc(L(S.hero, 'text'))}</p></div>
  ${S.plantSpots.map(s => `<a class="spot ${s.side}" href="#/shop?cat=${s.category}" data-tall="${s.tall}" data-wide="${s.wide}"><i></i><span>${esc(L(s, 'label'))}</span></a>`).join('')}
  <div class="go"><a class="btn buy" href="#/shop">${t('shopAll')}</a><a class="btn light" target="_blank" rel="noopener" href="${wa('Hello GreenVita, I need help with my crop.')}">${t('ask')}</a></div></section>
  <section class="sec wrap"><div class="head"><h2>${t('cats')}</h2><p>${t('catsP')}</p></div><div class="shelf">${cats.map(c => { const k = byId(packs[c.id]) || vis.find(p => p.category === c.id); return `<a class="cat" style="--c:${c.color}" href="#/shop?cat=${c.id}"><div class="scene"><img loading="lazy" src="assets/img/c-${c.id}.webp" alt="" width="560" height="700"><img class="pk" loading="lazy" src="${small(img(k))}" alt="" width="420" height="420"></div><div class="t"><h3>${esc(L(c, 'name'))}</h3><p>${esc(L(c, 'note'))}</p></div></a>` }).join('')}</div></section>
  <section class="find sec"><div class="wrap grid"><img class="pic" loading="lazy" src="assets/img/c-pesticides.webp" alt="" width="560" height="700"><div><div class="head"><h2>${t('find')}</h2><p>${t('findP')}</p></div><div class="chips">${S.problems.filter(q => vis.some(p => p.helps.includes(q.id))).map(q => `<a class="chip" href="#/shop?for=${q.id}">${esc(L(q, 'name'))}</a>`).join('')}</div></div></div></section>
  <section class="sec wrap"><div class="head"><h2>${t('best')}</h2><p>${t('bestP')}</p></div><div class="goods four">${S.bestSellers.map(byId).filter(p => p && !p.hidden).map(card).join('')}</div></section>
  <section class="sec wrap" style="padding-top:0" id="kits"><div class="head"><h2>${t('kits')}</h2><p>${t('kitsP')}</p></div><div class="kits">${vis.filter(p => p.category === 'kits').map(p => `<article class="kit">${fan(p, 7)}<h3><a href="#/p/${p.id}">${esc(p.name)}</a></h3><p>${esc(p.about)}. <a class="link" href="#/p/${p.id}">${t('viewKit')} (${p.contents.length})</a></p><div class="row"><span class="price">${rs(p.variants[0].price)}</span><button class="btn buy" data-add="${p.id}">${t('addKit')}</button></div></article>`).join('')}</div></section>
  <section class="sec" id="videos" style="background:var(--tile);overflow:hidden"><div class="wrap">${videoRail()}</div></section>
  <section class="sec wrap"><div class="head"><h2>${t('steps')}</h2></div><ol class="steps">${[1, 2, 3].map(n => `<li><h3>${t('s' + n)}</h3><p>${t('s' + n + 'p')}</p></li>`).join('')}</ol></section>`
}
const videoRail = () => `<div class="head"><h2>${t('vids')}</h2><p>${t('vidsP')}</p></div><div class="tabs" role="group" aria-label="${t('videos')}"><button class="tab" data-vt="" aria-pressed="true">${t('all')}</button>${S.categories.filter(c => S.videos.some(v => v.category === c.id)).map(c => `<button class="tab" data-vt="${c.id}" aria-pressed="false">${esc(L(c, 'name'))}</button>`).join('')}</div><div class="rail" tabindex="0" role="region" aria-label="${t('vids')}">${S.videos.map(vidCard).join('')}</div>`;

const norm = s => String(s).toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
function hay(p) { if (!p._h) { const c = cat(p.category), pr = S.problems.filter(q => p.helps.includes(q.id)); p._n = norm(p.name + ' ' + (p.formula || '')); p._h = norm([p.name, p.formula, p.about, c.name, c.name_te, ...p.keywords, ...p.variants.map(v => v.size), ...pr.flatMap(q => [q.name, q.name_te])].join(' ')); p._j = p._h.replace(/ /g, '') } return p }
function query(q) { const o = new URLSearchParams(q || ''); return { cat: o.get('cat') || '', for: o.get('for') || '', q: o.get('q') || '', sort: o.get('sort') || '' } }
const qs = o => { const u = new URLSearchParams(); Object.entries(o).forEach(([k, v]) => v && u.set(k, v)); const s = u.toString(); return '#/shop' + (s ? '?' + s : '') };
const near = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; const A = a.slice(i), B = b.slice(i); return A.slice(1) === B.slice(1) || A.slice(1) === B || A === B.slice(1) || (A[0] === B[1] && A[1] === B[0] && A.slice(2) === B.slice(2)) };
function filter(f) { const r = match(f); return r.length || !f.q ? r : match(f, true) }
function match(f, loose) {
  const w = norm(f.q).split(' ').filter(Boolean);
  let r = P.filter(p => !p.hidden && (!f.cat || p.category === f.cat) && (!f.for || p.helps.includes(f.for)) && w.every(x => hay(p)._h.includes(x) || (x.length > 2 && p._j.includes(x)) || (loose && x.length > 3 && p._h.split(' ').some(y => near(x, y) || (y.length > x.length && near(x, y.slice(0, x.length)))))));
  const pr = p => (priced(p)[0] || {}).price, sc = p => (w.length ? w.filter(x => p._n.includes(x)).length * 10 + (p._n.startsWith(w[0]) ? 5 : 0) : 0) + (p.badge ? 2 : 0) + (p.variants.some(v => !v.drawn) ? 1 : 0) - (priced(p).length ? 0 : 4);
  if (f.sort === 'low') r.sort((a, b) => (pr(a) ?? 1e9) - (pr(b) ?? 1e9)); else if (f.sort === 'high') r.sort((a, b) => (pr(b) ?? -1) - (pr(a) ?? -1)); else if (f.sort === 'name') r.sort((a, b) => a.name.localeCompare(b.name)); else if (!(f.cat === 'kits')) r.sort((a, b) => sc(b) - sc(a));
  return r
}
function shop(f) {
  const r = filter(f), c = f.cat && cat(f.cat), pb = S.problems.find(q => q.id === f.for);
  return `<div class="wrap" style="padding-bottom:72px"><div class="shoph"><h1>${f.q ? '“' + esc(f.q) + '”' : pb ? esc(L(pb, 'name')) : c ? esc(L(c, 'name')) : t('shop')}</h1>${c && !f.q && !pb ? `<p>${esc(L(c, 'note'))}</p>` : ''}</div>
  <div class="tabs"><a class="tab" ${f.cat ? '' : 'aria-current="true"'} href="${qs({ ...f, cat: '' })}">${t('all')}</a>${S.categories.filter(k => P.some(p => !p.hidden && p.category === k.id)).map(k => `<a class="tab" ${f.cat === k.id ? 'aria-current="true"' : ''} href="${qs({ ...f, cat: k.id })}">${esc(L(k, 'name'))}</a>`).join('')}</div>
  <div class="filters"><select data-f="for" aria-label="${t('problem')}"><option value="">${t('problem')}</option>${S.problems.map(q => `<option value="${q.id}" ${q.id === f.for ? 'selected' : ''}>${esc(L(q, 'name'))}</option>`).join('')}</select>
  <select data-f="sort" aria-label="${t('sort')}">${[['', 'sRel'], ['low', 'sLow'], ['high', 'sHigh'], ['name', 'sName']].map(([v, k]) => `<option value="${v}" ${v === f.sort ? 'selected' : ''}>${t(k)}</option>`).join('')}</select>${f.for || f.q ? `<a class="link" href="${qs({ cat: f.cat })}">${t('clear')}</a>` : ''}<span class="n" role="status">${r.length} ${t('results')}</span></div>
  ${r.length ? `<div class="goods">${r.map(card).join('')}</div>` : `<div class="empty"><h2>${t('none')}</h2><p>${t('noneP')}</p><a class="btn" target="_blank" rel="noopener" href="${wa('Do you have ' + (f.q || 'this') + '?')}">${t('ask')}</a><a class="link" href="#/shop">${t('shopAll')}</a></div>`}</div>`
}
let pd = null;
function product(id) {
  const p = byId(id); if (!p || p.hidden) return `<div class="wrap sec"><div class="empty"><h1>${t('none')}</h1><a class="btn" href="#/shop">${t('shopAll')}</a></div></div>`;
  const c = cat(p.category), v = priced(p)[0] || p.variants[0]; pd = { p, v, q: v.start || v.min || 1, mode: null, n: null };
  const rel = P.filter(o => o !== p && !o.hidden && o.category === p.category).map(o => [o, o.helps.filter(h => p.helps.includes(h)).length]).sort((a, b) => b[1] - a[1]).slice(0, 4).map(a => a[0]);
  return `<div class="wrap" style="--c:${c.color};padding-bottom:72px"><p class="crumb"><a href="#/shop">${t('crumb')}</a> / <a href="#/shop?cat=${c.id}">${esc(L(c, 'name'))}</a></p>
  <div class="pd"><div class="stage" id="stage"></div><div class="info"><div><h1>${esc(p.name)}</h1>${p.formula ? `<p class="f">${esc(p.formula)}</p>` : ''}</div>${p.about ? `<p>${esc(p.about)}</p>` : ''}
  ${p.askOnly ? `<p class="warn">${t('restricted')}</p>` : ''}
  ${p.contents ? '' : p.variants.length > 1 || p.variants[0].size ? `<fieldset class="sizes"><legend>${t('size')}</legend>${p.variants.map(x => `<label class="size"><input type="radio" name="size" value="${x.sku}" ${x === v ? 'checked' : ''}><span>${esc(unit(x))}<small>${x.price != null && !p.askOnly ? rs(x.price) : t('askPrice')}</small></span></label>`).join('')}</fieldset>` : ''}
  <div id="buy" style="display:grid;gap:18px"></div>
  ${p.contents ? `<div><h2 style="font-size:27px;margin-bottom:12px">${t('kitIn')}</h2><ul class="list">${p.contents.map(i => `<li><a href="#/p/${i.id}">${esc(i.name)}</a><b>${esc(i.qty)}</b></li>`).join('')}</ul></div>` : ''}
  <div id="dose"></div>
  ${p.helps.length ? `<div><p class="lab">${t('helps')}</p><div class="tags">${p.helps.map(h => S.problems.find(q => q.id === h)).filter(Boolean).map(q => `<a href="#/shop?for=${q.id}">${esc(L(q, 'name'))}</a>`).join('')}</div></div>` : ''}
  ${p.video ? `<div><p class="lab">${t('video')}</p><video class="pvid" controls muted loop playsinline preload="none" poster="${p.video.replace('.mp4', '.jpg')}" src="${p.video}"></video></div>` : ''}</div></div>
  ${rel.length ? `<section class="sec" style="padding-bottom:0"><div class="head"><h2>${t('related')}</h2></div><div class="goods">${rel.map(card).join('')}</div></section>` : ''}</div>`
}
function drawBuy() {
  const { p, v, q } = pd, ok = canBuy(p, v);
  $('#stage').innerHTML = p.contents ? fan(p, 12) : `<img src="${v.image || img(p)}" alt="${esc(p.name)}" width="900" height="900"><small>${v.drawn ? t('drawn') : t('photo')}</small>`;
  $('#buy').innerHTML = ok ? `<div class="row"><span class="price" id="amt"></span>${qtyBox(v, q, 'pd')}</div><div class="buy-row"><button class="btn line" id="addpd">${t('add')}</button><button class="btn buy" id="buypd">${t('buy')}</button></div>` : `<a class="btn" target="_blank" rel="noopener" href="${wa('Price and stock for ' + p.name + ' ' + v.size + '?')}">${ic('chat')}${t('ask')}</a>`;
  if (ok) amount(); drawDose()
}
const amount = () => { const { v, q } = pd; $('#amt').innerHTML = `${rs(v.price * q)}<small> ${v.min ? `${num(q)} g × ${rs(v.price)}` : esc(unit(v)) + (q > 1 ? ' × ' + q : '')}</small>` };
function drawDose() {
  const { p, v } = pd, el = $('#dose'); if (p.askOnly || (!v.spray && !v.soil)) { el.innerHTML = ''; return }
  if (!pd.mode || !v[pd.mode]) pd.mode = v.spray ? 'spray' : 'soil'; const sp = pd.mode === 'spray'; if (pd.n == null) pd.n = sp ? 100 : 1;
  const [a, b, u] = v[pd.mode], n = pd.n, lo = a * n, hi = b * n;
  const show = (x, y, w) => { const big = (w === 'g' || w === 'ml') && y >= 1000, k = big ? 1000 : 1, U = big ? (w === 'g' ? 'kg' : 'L') : w; return (x === y ? num(x / k) : `${num(x / k)} – ${num(y / k)}`) + ' ' + U };
  const m = /^([\d.]+) (kg|g|L|ml)/.exec(v.size); let packs = ''; if (m) { const base = +m[1] * ({ kg: 1000, L: 1000 }[m[2]] || 1), need = hi * ({ kg: 1000, L: 1000 }[u] || 1), solid = x => x === 'kg' || x === 'g'; if (solid(m[2]) === solid(u)) { const k = Math.max(1, Math.ceil(need / base - 1e-9)); packs = ` = ${k} ${k > 1 ? t('packsN') : t('packs')} (${v.size})` } }
  el.innerHTML = `<div class="dose"><h2>${t('dose')}</h2>${v.spray && v.soil ? `<div class="seg"><button data-m="spray" aria-pressed="${sp}">${t('spray')}</button><button data-m="soil" aria-pressed="${!sp}">${t('soil')}</button></div>` : ''}<div class="row"><span>${sp ? t('litres') : t('acres')}</span><span class="qty" data-dose><button data-d="-1" aria-label="${t('less')}">−</button><input type="number" inputmode="decimal" value="${n}" min="${sp ? 1 : .5}" step="any" aria-label="${sp ? t('litres') : t('acres')}"><button data-d="1" aria-label="${t('more')}">+</button></span></div><div class="out" role="status">${show(lo, hi, u)}</div><p>${packs ? packs.slice(3) + '. ' : ''}${t('rate')}: ${show(a, b, u)} / ${sp ? 'L' : t('acre')}</p><p class="small">${t('doseN')}</p></div>`
}
const STATES = ['Telangana', 'Andhra Pradesh', 'Karnataka', 'Maharashtra', 'Tamil Nadu', 'Odisha', 'Chhattisgarh', 'Kerala', 'Gujarat', 'Madhya Pradesh', 'Other'];
function order() {
  const ls = lines(); if (!ls.length) return `<div class="wrap sec"><div class="empty"><h1>${t('empty')}</h1><p>${t('emptyP')}</p><a class="btn" href="#/shop">${t('shopAll')}</a></div></div>`;
  const u = store.get('who', {}), f = (k, lab, o = '') => `<div class="fld ${/ w /.test(o) ? 'w' : ''}"><label for="f-${k}">${t(lab)}</label><input id="f-${k}" name="${k}" value="${esc(u[k] || '')}" ${o}><span class="err" id="e-${k}"></span></div>`;
  return `<div class="wrap"><div class="shoph" style="padding-bottom:24px"><h1>${t('where')}</h1></div><div class="co"><form id="of" class="form" novalidate>
  ${f('name', 'name', ' w autocomplete="name" maxlength="80" required')}${f('phone', 'phone', 'type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="16" required')}${f('village', 'village', 'autocomplete="address-level3" maxlength="80" required')}${f('mandal', 'mandal', 'maxlength="60"')}${f('district', 'district', 'autocomplete="address-level2" maxlength="60" required')}
  <div class="fld"><label for="f-state">${t('state')}</label><select id="f-state" name="state">${STATES.map(s => `<option ${s === u.state ? 'selected' : ''}>${s}</option>`).join('')}</select></div>${f('pin', 'pin', 'inputmode="numeric" autocomplete="postal-code" maxlength="7"')}
  <div class="fld w"><label for="f-notes">${t('notes')}</label><textarea id="f-notes" name="notes" rows="2" maxlength="400"></textarea></div>
  <div class="w"><fieldset class="sizes"><legend>${t('pay')}</legend>${S.orders.payments.map((p, i) => `<label class="size"><input type="radio" name="pay" value="${esc(p.label)}" ${i ? '' : 'checked'}><span>${esc(L(p, 'label'))}</span></label>`).join('')}</fieldset><p style="margin-top:10px;color:var(--soft)">${t('payN')}</p></div>
  <div class="hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>
  <div class="w" style="display:grid;gap:12px"><p class="warn" id="ofail" role="alert" hidden></p><button class="btn buy" id="osend">${S.orders.sheetUrl ? t('send') : t('sendW')}</button><p style="color:var(--soft);font-size:15.5px">${t('privacy')}</p></div></form>
  <aside class="sum"><div class="row"><h2 style="font-size:27px">${t('yours')}</h2><button class="link" data-cart>${t('edit')}</button></div><ul>${ls.map(({ c, p, v, total }) => `<li><span>${esc(p.name)}, ${v.min ? num(c.qty) + ' g' : esc(unit(v)) + ' × ' + c.qty}</span><b>${rs(total)}</b></li>`).join('')}</ul><div class="row big"><span>${t('total')}</span><b>${rs(totalOf(ls))}</b></div><p style="color:var(--soft)">${t('noDel')}</p></aside></div></div>`
}
function makeOrder(d) {
  const x = new Date(), z = n => String(n).padStart(2, '0'), r = crypto.getRandomValues(new Uint32Array(1))[0].toString(36).toUpperCase().padStart(4, '0').slice(-4);
  return { id: `GV${String(x.getFullYear()).slice(2)}${z(x.getMonth() + 1)}${z(x.getDate())}-${r}`, lang, customer: { name: d.name, phone: d.phone, village: d.village, mandal: d.mandal, district: d.district, state: d.state, pin: d.pin }, notes: d.notes, pay: d.pay, website: d.website, items: lines().map(({ c, p, v, total }) => ({ sku: v.sku, name: p.name, size: v.size, qty: c.qty, price: v.price, total })), total: total() }
}
const orderText = o => [`*New order ${o.id}*`, '', ...o.items.map((i, n) => `${n + 1}. ${i.name}${i.size === 'per gram' ? ` ${i.qty} g` : ` (${i.size}) × ${i.qty}`} = ${rs(i.total)}`), '', `*Total: ${rs(o.total)}* (delivery extra)`, `Pay by: ${o.pay}`, '', o.customer.name, o.customer.phone, [o.customer.village, o.customer.mandal, o.customer.district, o.customer.state, o.customer.pin].filter(Boolean).join(', '), o.notes ? `Note: ${o.notes}` : ''].filter((l, i, a) => l || a[i - 1]).join('\n');
function check(d) { const e = {}; if (d.name.length < 2) e.name = 'eName'; if (!/^[6-9]\d{9}$/.test(d.phone)) e.phone = 'ePhone'; if (d.village.length < 2) e.village = 'eVill'; if (d.district.length < 2) e.district = 'eDist'; if (d.pin && !/^[1-9]\d{5}$/.test(d.pin)) e.pin = 'ePin'; return e }
let last = null;
async function submit(form) {
  const d = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()])); d.phone = d.phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, ''); d.pin = d.pin.replace(/\s/g, '');
  const e = check(d); ['name', 'phone', 'village', 'district', 'pin'].forEach(k => { const i = $('#f-' + k); $('#e-' + k).textContent = e[k] ? t(e[k]) : ''; e[k] ? i.setAttribute('aria-invalid', 'true') : i.removeAttribute('aria-invalid'); i.setAttribute('aria-describedby', 'e-' + k) });
  const bad = Object.keys(e)[0]; if (bad) return $('#f-' + bad).focus();
  store.set('who', { name: d.name, phone: d.phone, village: d.village, mandal: d.mandal, district: d.district, state: d.state, pin: d.pin });
  const o = form._o && form._k === JSON.stringify([d, cart]) ? form._o : makeOrder(d); form._o = o; form._k = JSON.stringify([d, cart]);
  if (!S.orders.sheetUrl) { last = { o, wa: true }; window.open(wa(orderText(o)), '_blank', 'noopener'); location.hash = '#/done'; return }
  const b = $('#osend'), f = $('#ofail'); b.disabled = true; b.textContent = t('sending'); f.hidden = true;
  try {
    const c = new AbortController(), k = setTimeout(() => c.abort(), 30000);
    const r = await fetch(S.orders.sheetUrl, { method: 'POST', body: JSON.stringify(o), signal: c.signal }); clearTimeout(k); const j = await r.json(); if (!j.ok) throw Error(j.error);
    last = { o }; cart = []; save(); location.hash = '#/done'
  } catch (x) { f.innerHTML = `${t('fail')} <a class="link" target="_blank" rel="noopener" href="${wa(orderText(o))}">${t('openW')}</a>`; f.hidden = false; b.disabled = false; b.textContent = t('send') }
}
function done() {
  if (!last) return home(); const { o, wa: w } = last;
  return `<div class="wrap done"><h1>${w ? t('doneW') : t('doneT')}</h1><p>${w ? t('doneWP') : t('doneP').replace('{p}', esc(o.customer.phone))}</p><div><p class="lab">${t('orderNo')}</p><p class="oid">${o.id}</p></div><ul class="list">${o.items.map(i => `<li><span>${esc(i.name)}, ${i.size === 'per gram' ? num(i.qty) + ' g' : esc(i.size) + ' × ' + i.qty}</span><b>${rs(i.total)}</b></li>`).join('')}<li><b>${t('total')}</b><b>${rs(o.total)}</b></li></ul><div class="buy-row">${w ? `<a class="btn" target="_blank" rel="noopener" href="${wa(orderText(o))}">${ic('chat')}${t('openW')}</a>` : ''}<a class="btn line" href="#/shop">${t('keep')}</a></div></div>`
}

/* frame */
function frame() {
  document.documentElement.lang = lang;
  $('#top').innerHTML = `<div class="wrap bar"><a class="logo" href="#/"><img src="assets/img/icon-192.png" alt="" width="38" height="38">GreenVita Agro Tech</a><form class="search" role="search">${ic('search')}<input type="search" name="q" aria-label="${t('search')}" placeholder="${t('search')}" autocomplete="off" enterkeyhint="search"></form><div class="tools"><div class="lang" role="group" aria-label="Language"><button data-lang="te" lang="te" aria-pressed="${lang === 'te'}">తెలుగు</button><button data-lang="en" lang="en" aria-pressed="${lang === 'en'}">English</button></div><button class="cartb" data-cart>${ic('cart')}${t('cart')}<span class="count"></span></button></div></div>`;
  $('#dock').innerHTML = `<a href="#/" data-n="">${ic('home')}${t('home')}</a><a href="#/shop" data-n="shop">${ic('grid')}${t('shop')}</a><a href="#/videos" data-n="videos">${ic('play')}${t('videos')}</a><button data-cart>${ic('cart')}${t('cart')}<span class="count"></span></button>`;
  $('#foot').innerHTML = `<div class="in"><div class="wrap"><div class="fg"><div><h2>${t('footH')}</h2><a class="btn light" target="_blank" rel="noopener" href="${wa('Hello GreenVita, I need help with my crop.')}">${ic('chat')}${t('ask')}</a></div><div><p class="lab">${t('contact')}</p><ul><li><a href="tel:+${S.shop.whatsapp}">${esc(S.shop.phoneDisplay)}</a></li><li><a href="#/shop">${t('shopAll')}</a></li><li><a href="#/videos">${t('videos')}</a></li></ul></div><div><p class="lab">${t('follow')}</p><ul><li><a target="_blank" rel="noopener" href="${esc(S.shop.instagram)}">Instagram</a></li><li><a target="_blank" rel="noopener" href="${esc(S.shop.youtube)}">YouTube</a></li></ul></div></div><div class="fine"><p>${t('safe')}</p><p>${t('art')}</p><p>© ${new Date().getFullYear()} ${esc(S.shop.name)}</p></div></div></div>`; save()
}
const place = () => { const m = innerWidth <= 760 ? 'tall' : 'wide'; $$('.spot').forEach(s => { const [x, y] = s.dataset[m].split(','); s.style.left = x + '%'; s.style.top = y + '%'; s.style.marginLeft = ''; const r = s.getBoundingClientRect(); s.style.marginLeft = r.left < 6 ? 6 - r.left + 'px' : r.right > innerWidth - 6 ? innerWidth - 6 - r.right + 'px' : '' }) };
let io, vo; const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
function live() {
  io && io.disconnect(); vo && vo.disconnect(); if (!('IntersectionObserver' in window)) return;
  if (!still) { io = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target) } }), { rootMargin: '0px 0px -6% 0px' }); $$('#main .cat,#main .kit,#main .steps li').forEach(e => { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('up'); io.observe(e) } }) }
  const save = navigator.connection && navigator.connection.saveData;
  vo = new IntersectionObserver(e => e.forEach(x => { const v = x.target; if (x.isIntersecting && !still && !save && v.dataset.off !== '1') v.play().catch(() => { }); else if (!x.isIntersecting) v.pause() }), { threshold: .75 });
  $$('.vid video').forEach(v => { v.onplay = v.onpause = () => { const b = v.nextElementSibling; b.innerHTML = ic(v.paused ? 'play' : 'pause'); b.setAttribute('aria-label', t(v.paused ? 'playv' : 'stop')) }; vo.observe(v) })
}
let route0;
function route(keep) { if (!keep) $('#toast').classList.remove('on');
  const h = location.hash.replace(/^#\/?/, ''), [path, q] = h.split('?'), [a, b] = path.split('/'), m = $('#main'); pd = null; let f = {}, title = '';
  if (a === 'shop') { f = query(q); m.innerHTML = shop(f); title = f.q || (f.cat ? L(cat(f.cat), 'name') : t('shop')) } else if (a === 'p') { m.innerHTML = product(decodeURIComponent(b || '')); if (pd) { drawBuy(); title = pd.p.name } } else if (a === 'order') { m.innerHTML = order(); title = t('checkout') } else if (a === 'done') { m.innerHTML = done(); title = t('yours') } else if (a === 'videos') { m.innerHTML = `<div class="wrap sec" style="overflow:hidden">${videoRail()}</div>` ; title = t('videos') } else m.innerHTML = home();
  document.title = (title ? title + ' | ' : '') + 'GreenVita Agro Tech'; place(); live();
  const s = $('.search input'); if (s && document.activeElement !== s) s.value = f.q || ''; $$('#dock a').forEach(x => x.dataset.n === (a === 'p' ? 'shop' : a || '') ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
  const cur = $('.tab[aria-current=true]'); if (cur) cur.parentElement.scrollLeft = cur.offsetLeft - 20;
  if (!keep) { scrollTo({ top: 0, behavior: 'instant' }); if (route0 && document.activeElement !== s) m.focus({ preventScroll: true }) } route0 = true
}
function setQ(box, val) {
  const inp = $('input', box);
  if (box.hasAttribute('data-dose')) { const n = Math.max(pd.mode === 'spray' ? 1 : .25, Math.min(100000, +val || 1)); pd.n = n; drawDose(); return }
  const k = box.dataset.qty; if (k === 'pd') { pd.q = clampQ(pd.v, val); inp.value = pd.q; amount(); return }
  const c = cart.find(c => c.sku === k), l = c && line(c); if (l) { c.qty = clampQ(l.v, val); save(); drawCart(); if (location.hash === '#/order') redrawOrder() }
}
function redrawOrder() { const d = $('#of') && Object.fromEntries(new FormData($('#of'))); $('#main').innerHTML = order(); const f = $('#of'); if (f && d) Object.entries(d).forEach(([k, v]) => { const e = f.elements[k]; if (e) e.value = v }) }

document.addEventListener('click', e => {
  const q = s => e.target.closest(s); let b;
  if (b = q('[data-lang]')) { lang = b.dataset.lang; store.set('lang', lang); P.forEach(p => delete p._h); const y = scrollY; frame(); route(true); scrollTo(0, y); $(`[data-lang=${lang}]`).focus() }
  else if (q('[data-cart]')) openCart();
  else if (b = q('[data-close]')) $('#cart').close();
  else if (e.target.id === 'cart') $('#cart').close();
  else if (b = q('[data-rm]')) { cart = cart.filter(c => c.sku !== b.dataset.rm); save(); drawCart(); if (location.hash === '#/order') redrawOrder(); $('#cart [data-close]').focus() }
  else if (b = q('[data-add]')) { const p = byId(b.dataset.add); add(p, priced(p)[0]) }
  else if (q('#addpd')) add(pd.p, pd.v, pd.q);
  else if (q('#buypd')) { add(pd.p, pd.v, pd.q); location.hash = '#/order' }
  else if (b = q('.qty [data-d]')) { const box = b.closest('.qty'), i = $('input', box), d = +b.dataset.d; let st = +i.step || 1; if (box.hasAttribute('data-dose')) st = pd.mode === 'soil' ? .5 : pd.n >= 100 ? 50 : 15; const lab = b.dataset.d; setQ(box, +i.value + d * st); const nb = box.isConnected ? null : box.hasAttribute('data-dose') ? $(`[data-dose] [data-d="${lab}"]`) : $(`#cart [data-qty="${box.dataset.qty}"] [data-d="${lab}"]`); nb && nb.focus() }
  else if (b = q('[data-m]')) { pd.mode = b.dataset.m; pd.n = null; drawDose(); $(`[data-m=${pd.mode}]`).focus() }
  else if (b = q('[data-vt]')) { $$('[data-vt]').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.vid').forEach(v => v.hidden = !!b.dataset.vt && v.dataset.cat !== b.dataset.vt); $('.rail').scrollLeft = 0 }
  else if (b = q('.vid video, .vid .play')) { const v = $('video', b.closest('.vid')); if (v.paused) { v.dataset.off = ''; v.play() } else { v.dataset.off = '1'; v.pause() } }
});
document.addEventListener('change', e => { const x = e.target; if (x.dataset.f) location.hash = qs({ ...query(location.hash.split('?')[1]), [x.dataset.f]: x.value }); else if (x.closest('.qty')) setQ(x.closest('.qty'), x.value); else if (x.name === 'size' && pd) { const v = pd.p.variants.find(v => v.sku === x.value); pd.v = v; pd.q = v.start || v.min || 1; drawBuy() } });
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'of') submit(e.target); else { const q = $('input', e.target).value.trim(); $('input', e.target).blur(); location.hash = qs({ q }) } });
let st; document.addEventListener('input', e => { if (e.target.closest('.search')) { clearTimeout(st); const v = e.target.value.trim(); st = setTimeout(() => { if (v.length > 1 || (!v && location.hash.startsWith('#/shop?q'))) { const h = qs({ q: v }); if (location.hash !== h) { const inShop = location.hash.startsWith('#/shop?q'); if (inShop) { history.replaceState(null, '', h); route(true) } else location.hash = h } } }, 260) } });
addEventListener('hashchange', () => { const d = $('#cart'); if (d.open) d.close(); route() }); addEventListener('resize', place);
$('#cart').addEventListener('close', () => { if (lastFocus && lastFocus.isConnected) lastFocus.focus() });

Promise.all(['data/site.json', 'data/products.json'].map(u => fetch(u, { cache: 'no-cache' }).then(r => { if (!r.ok) throw Error(u); return r.json() }))).then(([s, p]) => {
  S = s; P = p; lang = lang || S.defaultLanguage || 'en'; const r = document.documentElement.style; Object.entries({ green: '--green', accent: '--accent', background: '--bg', ink: '--ink' }).forEach(([k, v]) => S.theme && S.theme[k] && r.setProperty(v, S.theme[k]));
  if (!Array.isArray(cart)) cart = []; cart = cart.filter(line); frame(); route()
}).catch(e => { console.error(e); lang = lang || 'en'; $('#main').innerHTML = `<p class="loading">${t('loadErr')} WhatsApp: <a href="https://wa.me/919030805767">+91 90308 05767</a></p>` })
})();
