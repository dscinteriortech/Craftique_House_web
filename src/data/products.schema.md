# Product data — how to edit it

Every product on the site comes from **`src/data/products.json`**. Edit that file
and the whole site updates: portfolio grid, filters, search, product page, sitemap.

There are two ways to manage it.

## Option A — edit the JSON directly (works today, no setup)

Open `src/data/products.json`. Each product looks like this:

```json
{
  "code": "S101",
  "slug": "bellano-s101",
  "name": "Bellano Sofa",
  "category": "sofas",
  "collection": "Soren",
  "config": "3 seater + chaise",
  "seats": 3,
  "width": 313,
  "depth": 166,
  "height": 70,
  "images": ["/products/S101-1.jpg", "/products/S101-2.jpg"],
  "blurb": "Bellano is a 3 seater + chaise built on…",
  "features": ["Kiln-dried solid hardwood frame", "…"],
  "rank": 0,
  "bestseller": false
}
```

| Field | What it does | Notes |
|---|---|---|
| `code` | Your catalogue code | Must be unique |
| `slug` | The web address | `/piece/<slug>` — don't change it after launch, it breaks links and SEO |
| `name` | Shown everywhere | |
| `category` | Which portfolio page it appears on | `sofas`, `beds`, `chairs`, `tables` |
| `collection` | Groups it under /collections | Any name |
| `config` | e.g. "3 seater + chaise" | Shown on the card and PDP |
| `seats` | Number, or `null` | Drives the seat filter |
| `width` / `depth` / `height` | Centimetres, or `null` | `width` drives the "fits my wall" filter |
| `images` | Paths under `public/` | First image is the main one; the rest become thumbnails |
| `blurb` | The description paragraph | |
| `features` | Bullet list on the PDP | |
| `hidden` | `true` removes the piece from the site without deleting it (used for the four table entries whose photos were wrong) | |
| `bestseller` | `true` shows a "Featured" badge and features it on the homepage | |

**To add a product:** drop the photos into `assets/products-src/`, run `node scripts/optimize-images.mjs`, then copy an
existing block in `products.json`, change the values, and save.

**To reorder the portfolio:** change `rank` (lower shows first) or set `bestseller`
(shown as "Featured" on the site).

## Option B — connect a CMS (recommended once you're live)

The site reads products through `src/lib/catalogue.ts`. It currently imports the
JSON file. To move to a CMS, change only that import — every page, filter and
the configurator keep working unchanged.

Recommended: **Sanity** (free tier covers your catalogue size, good image
handling, non-technical editing UI). The schema in `src/lib/types.ts` maps
one-to-one onto a Sanity document type.

## Fabrics and configurator options

These live in `src/lib/options.ts`, not in the product file, because they apply
across the whole range:

- `FABRICS` — the upholstery library. Add an entry to add a swatch everywhere.
- `OPTION_GROUPS` — configuration, size, comfort, legs, features, protection.
  Each group says which categories it applies to.

Change an option there and it updates on every product page, the customisation
page, and the pre-filled WhatsApp / email enquiry — they all read from the same
source. The site shows no prices anywhere.

## Business details

`src/lib/site.ts` holds your phone number, WhatsApp number, email, address and
social links. The WhatsApp number there is a placeholder — change
`whatsapp: "919876543210"` to your real number (country code, digits only) and
every WhatsApp button on the site updates.

## Rebuilding from the catalogue PDF

`scripts/build-catalogue.mjs` regenerates `products.json` from the raw
extraction in `src/data/catalogue.json`. Run `node scripts/build-catalogue.mjs`.
Only needed if you re-extract from a new PDF — for day-to-day edits, edit
`products.json` directly.
