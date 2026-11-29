# Fahari Flowers — Marketplace frontend MVP

A frontend-only demo of the proposed Fahari Flowers marketplace. International buyers can discover Kenyan flowers, compare specifications, build a mixed-variety wholesale quotation, sign in to a demo buyer portal and follow the export journey.

There is **no backend**: no database, authentication, payments, order submission or live tracking. Everything runs on local mock data. The quote basket, saved flowers, currency and demo sign-in persist in `localStorage`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build to dist/
npm run preview    # serve the production build
```

Deploy `dist/` to any static host. Configure the host to rewrite unknown paths to `index.html` so client-side routes work on refresh.

## Stack

React 19 · Vite · TypeScript · Tailwind CSS v4 · React Router · Lucide icons · React Hook Form + Zod. Fonts are self-hosted with Fontsource (Inter, Manrope, Cormorant Garamond, IBM Plex Mono), so there are no external requests.

## What's in it

| Route | Page |
|---|---|
| `/` | Home: hero, value propositions, categories, featured flowers, how it works, global reach, call to action |
| `/flowers` | Marketplace: search, filters (category, colour, length, grade, variety, availability, max price), sorting, grid/list toggle. Filters live in the URL |
| `/flowers/:slug` | Product details: gallery, colour/length/grade/quantity configuration with live price, request availability, contact sales |
| `/categories` | All nine categories |
| `/quote` | Quote builder: edit lines, currency (USD/EUR/GBP/KES), destination, date, packaging, validated request form, printable summary |
| `/how-it-works`, `/growers`, `/logistics`, `/about`, `/contact` | Content pages; grower and contact forms validate and simulate submission |
| `/experiences` | Events & Experiences overview: feature cards, featured journal entries, gallery preview |
| `/experiences/farm-visits` (+ `/:slug`) | Sample farm visits with photo galleries, "what a visit covers", and a validated **Arrange a Farm Visit** enquiry |
| `/experiences/customer-visits` | Editorial timeline of demonstration engagements with category filter, photo lightbox and meeting enquiry |
| `/experiences/gallery` | Masonry gallery with 10 category filters (in the URL), full-screen lightbox (buttons, arrow keys, swipe), captions |
| `/portal/*` | Demo buyer portal: overview, quotations, saved flowers, orders, shipment tracking, profile, preferences |
| `/credits` | Image attributions |

## Project structure

```
src/
  components/  layout · navigation · footer · ui · products · marketplace · quote · forms · dashboard · logistics · marketing
  context/     AppContext (quote basket, currency, saved, demo buyer, toasts)
  data/        products · categories · demoOrders · demoShipments · demoBuyer · site · imageCredits
  hooks/       useLocalStorage · useDocumentTitle
  pages/       one folder per page
  types/       shared TypeScript types
  utils/       pricing (demo rates, unit prices, formatting) · cn
```

## Editing the demo

- **Company details** are placeholders in `src/data/site.ts`.
- **Products** live in `src/data/products.ts`. Prices are indicative USD per stem at the shortest length, grade A. Each longer length adds 12%; Premium is +15% and grade B is −15% (`src/utils/pricing.ts`).
- **Exchange rates** are fixed demo values in `DEMO_RATES`.
- **Events & Experiences** content (farm visits, customer visits, gallery images, categories, captions, dates, locations) is in `src/data/experiences.ts`. Pages read it only through `src/services/content.ts`, so an admin system or API can replace the mock data there without UI changes. Each image has a `source` of `illustrative`, `placeholder` (photo still to be taken, rendered as a branded tile) or `authentic` (a genuine Fahari photo, labelled as such). All current entries are samples with `[bracketed]` placeholder names and dates.

## Images

Product and site photos are in `public/images/`. Some come from the Pamoja Flowers farm library (sister company); others are openly licensed Wikimedia Commons images. Their CC BY / CC BY-SA attributions are listed on `/credits` and in `src/data/imageCredits.ts`. Replace all of them with commissioned Fahari photography before launch.

## Demo transparency

Prices, availability, quotations, orders, shipments and buyer accounts are illustrative sample data, labelled throughout the UI. Forms never transmit anything. The site makes no claims about farms, certifications, routes or partnerships.
