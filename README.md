# The Craftique House — website

Portfolio website for a furniture manufacturer. Built with
Next.js 16 (App Router), React 19, TypeScript and Tailwind v4.

104 pieces extracted from the catalogue PDF, shown as a portfolio of work with
an explorable options panel on each piece, a WhatsApp / email enquiry flow and
full SEO. **The site does not sell anything** — there are no prices, cart or
checkout.

---

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out (137 pages) + prefetch-file fix
npm run lint
npm run deploy     # build + wrangler deploy (normally Cloudflare does this on git push)
```

Node 20+ required. The site is a **static export** hosted on Cloudflare Workers
(static assets). Pushing to `main` on GitHub triggers a build and deploy.
Config: `wrangler.jsonc`, `public/_redirects`.

---

## What's in here

### Pages

| Route | What it is |
|---|---|
| `/` | Home: hero slideshow, what we make, selected projects, factory, how we work, client brands, home furniture, fabrics |
| `/range` | Everything we make: store fixtures, home furniture, office, school and institutional, metalwork, custom |
| `/projects`, `/projects/[slug]` | Seven fixture projects with photo galleries, plus the client-brand wall |
| `/portfolio`, `/portfolio/[category]`, `/piece/[slug]` | The 100-piece home-furniture catalogue (sofas, beds, chairs) with the options explorer |
| `/collections`, `/collections/[name]` | The catalogue's collections |
| `/factory` | Two factories, wood line (10 machines), metal line (8 machines), the six-step process |
| `/about`, `/contact` | Contact page includes the FAQ |
| `/enquire` | 3-step project enquiry, sent by WhatsApp or email |
| `/privacy`, `/terms` | Drafts. **Need legal review before launch** |

Old URLs (`/shop`, `/product/...`, `/workshop`, `/faq`, ...) 301-redirect via `public/_redirects`.

### Where the content lives

| To change | Edit |
|---|---|
| Projects, range categories, machines, process steps, client logos | `src/data/work.ts` |
| Project / factory / stock photos | `assets/work-src/` then `node scripts/optimize-images.mjs` |
| Catalogue pieces (sofas, beds, chairs) | `src/data/products.json` |
| Phone, WhatsApp, email, address | `src/lib/site.ts` |

Stock photos (school and office categories on `/range`, files `stock-*.jpg`, from
Pexels, free licence) are shown with an "Example photo" tag. Replace them with your own
by dropping a photo into `assets/work-src/` under the same name.

### Design

Colours come from the logo: petrol teal and amber on warm ivory. Tokens live in
`src/app/globals.css` (`@theme`). Fonts: Instrument Serif and Manrope.
Motion uses no animation library: IntersectionObserver reveals (`Motion.tsx`),
CSS scroll-driven animations where supported, and `prefers-reduced-motion` is
respected.

### Images

Originals are in `assets/products-src/` and `assets/work-src/` (not deployed). Run
`node scripts/optimize-images.mjs` to regenerate the WebP files in
`public/img/p/` and `public/img/w/` (a full-size and a 480px version of each). `src/lib/image-loader.ts`
maps the `/products/X.jpg` and `/work/X.jpg` paths onto them. After adding a
photo, put the original in `assets/products-src/` and re-run the script.

### The options explorer

On every piece page. Visitors can browse the upholstery (9 colourways across 5
material families), configuration, size, seat comfort, leg finish, features
(storage, motorised recline, USB-C charging, pull-out bed, headrests) and
protection — purely to see what is possible. Nothing is priced.

A **footprint readout** shows how much wall the chosen configuration needs, which
is the seed of the future room planner.

Whatever the visitor picked is sent along in a pre-filled WhatsApp or email
enquiry, so your team knows what caught their eye.

### Lead generation

- Floating WhatsApp button on every page, carrying the current URL
- WhatsApp and email CTAs in header, footer, piece page, contact and 404
- "Start a project enquiry" — captures room type, dimensions, layout,
  priorities, fabric interest, timeline and contact details, then sends the
  whole brief to WhatsApp or email
- Live suggestions: enter a wall width and it names pieces that already fit

---

## Managing content

**See [`src/data/products.schema.md`](src/data/products.schema.md)** for the full
guide. In short:

| To change | Edit |
|---|---|
| Pieces, photos, descriptions | `src/data/products.json` |
| Fabrics and options | `src/lib/options.ts` |
| Phone, WhatsApp number, address, email | `src/lib/site.ts` |
| Colours and typography | `src/app/globals.css` |

Product photos live in `assets/products-src/`, named `<CODE>-1.jpg` (main) through
`-4.jpg` (thumbnails).

### ⚠️ Before launch

1. **`src/lib/site.ts`** — the WhatsApp number, phone, email and address are
   placeholders. Change `whatsapp` to your real number (country code, digits
   only, no `+`) and every WhatsApp button updates.
2. **About page** — the story on `/about` (founded 2009, contract-manufacturing
   background) was written as a placeholder. Replace it with your real history.
3. **Piece names** — "Bellano", "Calder" etc. were generated so each product
   has a memorable name rather than only a code. Rename freely in
   `products.json`; if you change a `slug`, do it before launch, since slugs are
   the page URLs.
4. **Legal pages** — `/privacy` and `/terms` (now Terms of Use) are structured drafts with a
   visible "needs legal review" notice. Have your lawyer review them, then
   delete `<LegalNotice />` from both pages.

---

## Architecture — built for the configurator you want later

The room planner was designed for from the start, even though it isn't built yet:

- **`src/lib/types.ts`** — products carry `width`/`depth`/`height` as real
  numbers, and options carry a `widthFactor`. A planner can consume these
  directly without a data migration.
- **`src/lib/catalogue.ts`** — `describeSelections()` turns a configuration into the text sent with
  every enquiry, so the WhatsApp and email messages always agree with the page.
- **`OPTION_GROUPS`** in `src/lib/options.ts` is data, not markup. Adding a
  module type or a feature is a data change; the UI renders whatever is there.
- **"Tell us about your room"** already captures room dimensions in the exact
  shape a planner needs.

### Adding a CMS

`src/lib/catalogue.ts` imports `products.json`. Point that import at Sanity (or
any headless CMS) and every page keeps working — the `Product` type in
`types.ts` maps one-to-one onto a CMS document.

---

## SEO

- Static generation for all 137 pages
- Per-product `<title>`, description and Open Graph image
- `schema.org` markup: `Organization` + `LocalBusiness`, `Product` (no
  offers), `BreadcrumbList`, `FAQPage`
- Auto-generated sitemap and robots.txt
- Semantic headings, skip link, `aria-label`s and visible focus rings
- `next/image` throughout, with sized `sizes` attributes

## Accessibility & responsiveness

Tested from 400 px to 1440 px. Keyboard-navigable, `prefers-reduced-motion`
respected, gold-on-dark and ink-on-bone contrast checked against WCAG AA.

---

## Where the data came from

`sofa Catalouge.pdf` (66 pages) was parsed to extract 104 products with their
codes, configurations, dimensions and 315 product photographs. The extraction
scripts are not needed for day-to-day work, but
`scripts/build-catalogue.mjs` regenerates `products.json` from
`src/data/catalogue.json` if you ever re-extract from an updated PDF.

Note: catalogue codes S206–S209 (four coffee tables) were dropped because the
PDF contains only empty placeholder boxes for them — there is no photography to
extract. Add those four once you have images.
