# Maison Solène — restaurant website

A single-page, production-ready website for **Maison Solène**, an intimate wood-fired European
restaurant in Marylebone, London. Built with Next.js (App Router), TypeScript and Tailwind CSS v4,
and statically prerendered — no backend required.

> **Note on the content:** Maison Solène is a fictional brand created for this project. The address,
> phone number, email, menu and prices are illustrative. The reservation form is a demo — it
> validates and confirms entirely in the browser and never sends or stores data.

- **Live site:** https://restaurant-site-rouge.vercel.app
- **Repository:** https://github.com/aresdev09/restaurant-site

![Maison Solène hero](screenshots/desktop-hero.png)

## Highlights

- **Hero** — full-viewport photograph, animated headline, primary CTA “Book a table”, opening facts.
- **About** — the story, chef-patronne Élise Marchand, a pull-quote, key numbers and a three-photo collage.
- **Menu** — four accessible tabs (Starters · Mains · Desserts · Drinks) with **21 dishes**, prices,
  chef’s-signature badges, and a large “signature” photo card per category.
- **Gallery** — 10-photo mosaic with hover zoom and a keyboard-accessible lightbox (arrow keys, Esc,
  focus trap, scroll lock).
- **Reservation** — polished booking form (name, phone, email, date, time, party size, notes) with
  inline validation, error messaging, loading and success states, and a clear demo notice.
- **Contacts** — address, phone, email, opening hours, social links and a live Google Maps embed.
- **Footer** — brand lockup, quick links, contact details, hours and copyright.
- Responsive from 360px up, semantic landmarks, skip link, visible focus rings, alt text on every
  photo, reduced-motion support, and `prefers-reduced-motion`-safe scroll reveals.
- SEO: per-page metadata, Open Graph + Twitter cards, generated `og.jpg`, SVG favicon, JSON-LD
  `Restaurant` structured data, sitemap and robots.

## Tech stack

| Layer     | Choice                                                     |
| --------- | ---------------------------------------------------------- |
| Framework | Next.js 16 (App Router, Turbopack, static prerender)       |
| Language  | TypeScript 5                                               |
| Styling   | Tailwind CSS v4 (design tokens in `src/app/globals.css`)   |
| Fonts     | Cormorant Garamond (display) + Jost (sans) via `next/font` |
| Images    | `next/image` with local, optimised assets in `public/`     |
| QA        | Playwright (functional audit + screenshot pipeline)        |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build, prerendered to static HTML
npm start          # serve the production build
npm run lint       # eslint
```

### Quality scripts

```bash
npm run audit      # Playwright audit against a running server (forms, tabs, lightbox, links, mobile)
npm run screenshots -- http://localhost:3000 screenshots
```

`scripts/audit.mjs` writes a JSON report to `_tmp/audit.json`; `scripts/screenshots.mjs` writes
the PNGs in `screenshots/`.

## Project structure

```
src/
  app/
    layout.tsx        fonts, metadata, JSON-LD, skip link
    page.tsx          section composition
    globals.css       Tailwind theme tokens, component classes, motion
    icon.svg          favicon
  components/
    Header.tsx        sticky nav, scroll-spy, mobile drawer
    Hero.tsx          hero + marquee ribbon
    About.tsx         story + collage
    Menu.tsx          tabbed menu (client)
    Gallery.tsx       mosaic + lightbox (client)
    Reservation.tsx   validated booking form (client)
    Contacts.tsx      details + map
    Footer.tsx
    Reveal.tsx        IntersectionObserver scroll reveal
    Icons.tsx         inline SVG icon set
  lib/
    site.ts           brand, contact and hours constants
    menu.ts           menu data
    gallery.ts        gallery data
public/
  images/             18 optimised photographs (Unsplash)
  og.jpg              1200×630 social share image
scripts/              image fetch, OG generator, audit, screenshots
screenshots/          captured desktop + mobile screenshots
```

## Photography

All photos are real, licence-free Unsplash images (Unsplash License), downloaded into
`public/images` — nothing is hotlinked at runtime. `scripts/fetch-images.mjs` records the exact
Unsplash photo IDs used, and `scripts/make-og.mjs` builds the share image from the hero photo.

## Deployment

The site is a standard Next.js app and deploys to Vercel with zero configuration:

```bash
vercel --prod --yes
```

No environment variables are required.

## Known limitations

- **Reservation form is a demo.** It validates and shows a success state client-side; nothing is
  sent. To go live, replace the `setTimeout` in `src/components/Reservation.tsx` with a `fetch` to
  a serverless route handler, Formspree, or similar.
- **Fictional business data.** Address, phone, email, social links, menu and prices are examples.
- **Map** uses Google Maps’ keyless `output=embed` endpoint, which can be rate-limited or blocked
  in some regions; swap in a Maps Embed API key or a static map for guaranteed availability.
- **Single language (en-GB).** No CMS — menu and copy live in typed data files under `src/lib`.
