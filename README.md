# Joffrey Anthony Getalada, portfolio

Interactive portfolio of Joffrey Anthony Getalada, Senior Shopify Plus Developer (also WordPress, React/Next.js and
Salesforce Commerce Cloud (Demandware)).

The landing view is a 3D book on a desk. Click the book to open it, click or swipe to turn pages, and
hover a page to see it move. Below the book is a regular scrollable version of the same content for
recruiters, search engines, and browsers without WebGL.

Stack: Next.js 16, React Three Fiber, drei, Three.js, zustand, Tailwind CSS v4.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

In development, http://localhost:3000/dev/faces renders every book page side by side (404 in production).

## Content

| What | Where |
| --- | --- |
| Name, pitch, services ("How I help"), summary, stats, process, skills, experience, contact links | `src/content/profile.ts` |
| Project cards on the classic page, by category | `src/content/projects.ts` |
| Case studies in the book and its dialog | `works` in `src/content/profile.ts` |
| Case studies (problem, what I did, result) | `src/content/case-studies.ts`, open questions in `CASE-STUDY-QUESTIONS.md` |
| Offers and prices | `src/content/offers.ts`. An empty price shows "Ask for a quote" |
| Agency partner page (`/agencies`) | `src/content/agencies.ts` |
| Client quotes (hidden while empty) | `src/content/testimonials.json` |
| Agency sheet PDF | `public/Joffrey-Getalada-Agency-Partner.pdf`, printed by `npm run agencies-pdf` |
| A to Z store list (off, see `showStoreList`) | `src/content/shopify-stores.json` |
| Store screenshots in the mosaic tile | `src/content/stores.ts`, images in `public/works/stores/` |
| Still of the desk shown before the 3D scene loads | `public/poster/` |
| Brand name (logo, cover, page titles) | `src/content/site.ts` |
| CV download | `public/Joffrey-Getalada-CV.pdf`, printed from `cv/Joffrey-Getalada-CV.html` |
| Book page artwork | `src/components/scene/textures/` |
| Desk props (cup, plant, pen, business cards) | `src/components/scene/props/` |
| Share images (Open Graph) | `src/lib/share-image.tsx`, fonts in `assets/fonts/` |

Options in `profile.ts`:

- `links.upwork`: Upwork profile URL. Shown in the contact panel and on the classic page only when `showUpwork` is true.
- `showStoreList`: shows the A to Z store list under the store wall. Off by default.
- `showPhone`: shows the phone number publicly. Off by default.
- `works[].image`: screenshot path, e.g. `"/works/gameology.webp"` in `public/works/`. Replaces the
  illustration on the book page.

`projects.ts` drives the category tabs (Shopify, WordPress, React in that order). Fields left as
`null` are hidden on the card; fill them only with confirmed facts. In `shopify-stores.json`, setting
`industry` on any entry switches the list from A to Z to grouping by industry, and `logo` (a URL or a
path in `public/`) shows a logo next to the name.

The posters in `public/poster/` are captures of the closed-book desk view at 390x844, 768x1024,
1024x768 and 1440x900 (all 2x). If the desk, lighting or camera changes, capture them again, or the
fade from poster to live scene will jump. They are WebP from sharp at effort 6: quality 88 for the
390x844 and 1440x900 files, 80 for the other two.

Any sentence in `agencies.ts` that contains `[JOFFREY: ...]` is an open question and stays off the page.

## Speed data

`scripts/README.md` covers the speed history and PageSpeed scripts.

## Settings

All optional, set as environment variables in Vercel, then redeploy:

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The site address in share previews, the sitemap and structured data |
| `NEXT_PUBLIC_BOOKING_URL` | Shows a "Book a call" button on `/agencies` |
| `NEXT_PUBLIC_GTM_ID` | Loads Google Tag Manager and sends `email_click`, `booking_click`, `cv_download` and `agency_pdf_download` |

## Deployment

Hosted on Vercel.

1. Import the GitHub repository in Vercel and keep the defaults (Framework: Next.js, build command `next build`).
2. Set `NEXT_PUBLIC_SITE_URL` to the production URL (e.g. `https://your-project.vercel.app` or a custom domain)
   and redeploy, so share previews and the sitemap use the right address.

Or from the command line:

```bash
npx vercel
```
