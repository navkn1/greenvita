# GreenVita Agro Tech shop

Live site: https://navkn1.github.io/greenvita/

| To change | Do this |
|---|---|
| Prices, names, show or hide a product | Open `/admin.html` on the site, edit, press Save, upload the file to the `data` folder here |
| Colours, headings, phone number, order sheet link | Same page, under "Shop details" |
| A product photo | Upload the photo to `assets/img/p`, then set its path in `/admin.html` > More. Upload a small copy too, with `-s` before `.webp` |
| Where orders go | `orders.sheetUrl` in `data/site.json`. Empty means orders go by WhatsApp |

The order script for Google Sheets is in `setup/orders-apps-script.gs`, with the steps at the top of the file.
