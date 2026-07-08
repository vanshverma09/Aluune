# Shiprocket Checkout (SRC) — Catalog API Integration (FREE / PHP)

These are the **3 Catalog endpoints** Shiprocket needs to sync your product
catalog. Shiprocket **calls these URLs** — they live on **your own Hostinger
hosting** as small PHP files that read the public `products` collection from
Firestore and return JSON in Shiprocket's exact format.

**100% free** — uses the hosting + domain you already pay for. No Firebase Blaze
plan, no credit card, no extra accounts.

| Shiprocket request           | File                                      |
| ---------------------------- | ----------------------------------------- |
| Fetch Products               | `/api/fetch-products.php`                  |
| Fetch Collections            | `/api/fetch-collections.php`              |
| Fetch Products by Collection | `/api/fetch-products-by-collection.php`   |

Files live in the root `api/` directory to work as Vercel Serverless Functions.

---

## About "API keys"

The **3 Catalog APIs use NO API key** — Shiprocket just hits the URLs (the docs
say "Headers: None" for these). So there is no key to "get" for this part.

Shiprocket's **API Key + Secret (HMAC)** are only for the *other* direction
(creating a checkout + webhooks) — a separate, later step. Not needed now.

---

## Deploy steps (free)

The PHP files are in `public/api/`. They reach Hostinger the same way the rest of
your site does:

### Option A — you already deploy the `dist` build to Hostinger
1. Build: `npm run build`  (Vite copies everything in `public/` into `dist/`)
2. Upload the `dist` contents to Hostinger `public_html` as usual.
3. The folder `public_html/api/` with the 3 `.php` files will now be live.

### Option B — quick manual upload (no rebuild needed)
1. Open Hostinger **hPanel → File Manager → `public_html`**.
2. Create a folder `api` (if it doesn't exist).
3. Upload these 4 files into `public_html/api/`:
   - `_shiprocket_lib.php`
   - `fetch-products.php`
   - `fetch-collections.php`
   - `fetch-products-by-collection.php`

> Your `.htaccess` already allows PHP only inside `/api/` and excludes `/api/`
> from the React-router rewrite, so these endpoints work out of the box.

---

## Test in the browser (do this before giving URLs to Shiprocket)

Open each URL (replace the domain with your live domain):

```
https://aluune.com/api/fetch-products.php?page=1&limit=100
https://aluune.com/api/fetch-collections.php?page=1&limit=100
```

For products-by-collection: first open `fetch-collections.php`, copy any `id`
from the response, then:

```
https://aluune.com/api/fetch-products-by-collection.php?collection_id=PASTE_ID_HERE&page=1&limit=100
```

You should see JSON like the samples at the bottom. If you see the React site /
404 instead, the `api` folder or `.htaccess` isn't in place.

---

## Give the URLs to Shiprocket

In the Shiprocket custom-integration catalog config, paste:

- Fetch Products              → `https://aluune.com/api/fetch-products.php`
- Fetch Collections           → `https://aluune.com/api/fetch-collections.php`
- Fetch Products by Collection→ `https://aluune.com/api/fetch-products-by-collection.php`

(Shiprocket appends `?page=`, `?limit=`, `?collection_id=` itself.)

---

## How your data maps to Shiprocket

- **Products** come live from Firestore `products` (same products as the site /
  admin panel). Edit a product → next Shiprocket sync picks it up. No code change.
- **Only sellable products are sent**: a product must have `price > 0`. ₹0 /
  unpriced "coming soon" drafts are skipped so they can't break checkout. A
  priced coming-soon item is included but shown out of stock (quantity 0).
- **Collections** = the distinct product **categories** (Sunscreen, Moisturizer,
  Serum, Bulk Order, ...). One collection per category.
- **IDs**: Shiprocket needs unique *long integers* but our ids are text slugs, so
  each slug is hashed (sha1 → 52-bit int) into a stable number.
- **Variants**: one per product (`sku` = product slug, `price` = selling price,
  `quantity` = 9999, or 0 if coming soon).
- **Vendor**: always `"Aluune"`.

### Response shapes

`fetch-products.php` / `fetch-products-by-collection.php` (full Shopify-style shape):

```json
{
  "data": {
    "total": 2,
    "products": [
      {
        "id": 1676842881971037,
        "title": "Aluune Ritual Strips",
        "body_html": "<p>Aluune Ritual Strips is a bulk-order skincare format...</p>",
        "vendor": "Aluune",
        "product_type": "Bulk Order",
        "handle": "aluune-ritual-strips",
        "created_at": "2026-05-22T17:54:16.597103Z",
        "updated_at": "2026-05-23T05:17:07.188116Z",
        "tags": "bulk order, whatsapp order, ritual essentials, travel-friendly",
        "status": "active",
        "options": [
          { "id": 3305284275286792, "product_id": 1676842881971037, "name": "Size", "position": 1, "values": ["15 pcs pack"] }
        ],
        "variants": [
          {
            "id": 3700854810463518,
            "product_id": 1676842881971037,
            "title": "15 pcs pack",
            "price": "70.00",
            "compare_at_price": "100.00",
            "sku": "aluune-ritual-strips",
            "taxable": true,
            "quantity": 9999,
            "inventory_quantity": 9999,
            "option_values": [ { "name": "Size", "value": "15 pcs pack" } ],
            "created_at": "2026-05-22T17:54:16.597103Z",
            "updated_at": "2026-05-23T05:17:07.188116Z"
          }
        ],
        "image":  { "id": 3557549019712045, "product_id": 1676842881971037, "position": 1, "src": "https://aluune.com/products/Strips.png", "created_at": "...", "updated_at": "..." },
        "images": [ { "id": 3557549019712045, "product_id": 1676842881971037, "position": 1, "src": "https://aluune.com/products/Strips.png", "created_at": "...", "updated_at": "..." } ]
      }
    ]
  }
}
```

> `status` is `"active"` for live products and `"draft"` for priced coming-soon items.
> `compare_at_price` is the MRP (only set when higher than `price`, else `null`).
> `tags` is a single comma-separated string (Shopify format). `taxable` is always `true`.

`fetch-collections.php`:

```json
{
  "data": {
    "total": 2,
    "collections": [
      {
        "id": 874514807742751,
        "title": "Sunscreen",
        "handle": "sunscreen",
        "created_at": "2026-02-03T17:40:26.708320Z",
        "image": { "src": "https://aluune.com/products/sunscreenhero.png", "created_at": "2026-02-03T17:40:26.708320Z" }
      }
    ]
  }
}
```

---

## Note

Right now only **2 products are live & priced** (Aluune Sun Shield SPF 50+, Aluune
Ritual Strips). "Heritage Hydrating Moisturizer" and "Radiance Boosting Serum"
are ₹0 / coming-soon in Firestore, so they are intentionally not sent to
Shiprocket yet. Set their price (and uncheck coming-soon) in the admin panel and
they appear automatically — no code change needed.
