# Modern Construction Company (MCC) — website

Marketing site for Modern Construction Company, live at https://mcc-egy.com. Project data comes from Sanity, and the Sanity Studio is mounted at `/studio`.

Branch `redesign-v2` is the v2 redesign. It uses bold editorial typography, GSAP/ScrollTrigger/SplitText scroll motion, Lenis smooth scroll (desktop), a preloader and page transitions. The design and motion spec, plus the audit of v1, are in [`DESIGN.md`](./DESIGN.md).

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict) |
| Styling | Tailwind CSS 4 (CSS-first tokens in `src/styles/globals.css`) |
| Motion | `gsap` 3 (ScrollTrigger, SplitText) + `@gsap/react`, `motion` (`motion/react`), `lenis` |
| CMS | Sanity: `next-sanity` 13, `sanity` 6, `@sanity/vision` 6 |
| Contact form | EmailJS (`@emailjs/browser` 4) |
| Fonts | Archivo (display, variable width) + Inter via `next/font` |

v1 used AOS, Swiper, react-spring, react-countup, framer-motion, react-icons, Radix toast, SWR and 11 effect components. Those are removed and replaced by the motion layer below and by inline SVG icons.

## Environment variables

Copy them into `.env.local` (git-ignored) or set them in the hosting dashboard.

| Name | Required | Used for |
|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | yes | Sanity project (site + Studio) |
| `NEXT_PUBLIC_SANITY_PROJECT_DATASET` | yes | Sanity dataset (site + Studio) |
| `SANITY_STUDIO_TOKEN` | optional | Server-side read token (only needed for a private dataset). It is never sent to the browser. |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | yes for the form | EmailJS service |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | yes for the form | EmailJS template (reads the fields `name, email, phone, reason, message`) |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | yes for the form | EmailJS public key |
| `MCC_SANITY_MOCK` | **local QA only** | `1` serves local fixture projects (`src/libs/sanityMock.ts`) when Sanity is unreachable. Never set it in a deployment. |

Without the Sanity variables, or without network access, `npm run build` still succeeds:
- The home page falls back to the static featured photos.
- `/projects` is prerendered with a short "being updated" state and then revalidates every 60s.
- At runtime a Sanity failure throws, so ISR keeps serving the last good page.

Without the EmailJS variables, the form shows an error toast instead of sending.

## Scripts

```bash
npm install
npm run dev              # http://localhost:3000
npm run build && npm start
npm run lint             # ESLint 9 flat config (eslint-config-next)
npm run typecheck        # tsc --noEmit
npm run images:compress  # recompress oversized photos in public/ in place (sharp)
```

Local QA without Sanity access: `MCC_SANITY_MOCK=1 npm run build && MCC_SANITY_MOCK=1 npm start`.

## Data flow

- `src/libs/sanity.ts`: lazy Sanity client (`null` when env is missing).
- `src/libs/sanityQueries.ts`: GROQ queries (unchanged from v1).
- `src/libs/apis.ts`: server-only reads with `next: { revalidate: 60 }`, a 10s timeout and the mock switch.
- Pages are server components. v1 fetched in the browser with SWR, so crawlers saw a spinner.
- `/projects` passes the projects to a client `ProjectsExplorer`. It provides sector chips, a location select, a name/client/city search and 6-per-page pagination. It keeps v1's unique-location-first ordering and hides `isHidden` projects.
- `/projects/[slug]` uses on-demand ISR (`generateStaticParams` returns `[]`), returns a real 404 for unknown slugs and emits project JSON-LD.
- `sitemap.ts` now emits real project URLs. v1 emitted `/projects/[object Object]`.
- Images from Sanity URLs go through `SmartImage`. Allow-listed hosts (`src/libs/imageHosts.ts`, also used by `next.config.ts`) are optimized. Any other host renders unoptimized instead of crashing.

## Structure

```
src/
  app/(web)/          layout (head script, header, footer, preloader, cursor), template (page curtain),
                      page.tsx (home), about/, services/, projects/, projects/[slug]/, contact/,
                      error, not-found (no loading.tsx on purpose: its Suspense boundary
                      hides streamed HTML from no-JS clients; every route is static/ISR anyway)
  app/(cms)/studio/   Sanity Studio
  app/sitemap.ts, robots.ts
  animations/         gsap.ts (plugins + media queries), MotionScope.tsx + recipes.ts (data-attribute
                      scroll recipes), SmoothScroll.tsx (Lenis + scroll lock), Preloader, PageCurtain, Cursor
  components/layout/  Header, MobileMenu (portalled), Footer, ThemeToggle
  components/ui/      SmartImage, RevealImage, LinkButton, SectionLabel, toast, icons
  sections/           home/, about/, services/, projects/, project/, shared/
  content/site.ts     all static copy, images, clients, services, contact data
  libs/               sanity client, queries, apis, mock fixtures, metadata, helpers
schemas/, sanity.config.ts   Sanity schema + Studio config (unchanged)
scripts/compress-images.mjs
```

### Motion conventions

Add a data attribute to static markup inside a page's `<MotionScope>`:

- `data-split`: masked line reveal.
- `data-split="intro"` / `data-intro`: above-the-fold intro, started after the preloader.
- `data-scrub-words`: word-opacity scrub on desktop, a line reveal on mobile.
- `data-fade`, `data-stagger`: fade-ups.
- `data-reveal-img`: triangle image reveal.
- `data-parallax="8"`, `data-grow`: scrubbed transforms.
- `data-count="200"`: count-up (the SSR text already holds the final number).
- `data-hscroll`: pinned horizontal gallery, desktop only.

Rules that keep phones smooth:
- No pins below 1024px.
- No per-word scrub on mobile.
- Numeric scrubs only.
- Transform/opacity only.
- Lenis only on fine pointers.
- No fixed blend or blur overlays.
- The mobile menu is portalled to `<body>`.
- GSAP runs only after the page has hydrated and fonts are ready.

If JS fails, a head-script failsafe un-hides everything after 4.5s. Reduced motion gets a static site with no Lenis, no preloader and no curtain.

### Theme

The dark/light toggle is kept, with the same `localStorage["mcc-theme"]` contract as v1. The class is set before paint, so there is no flash and SSR works. v1 rendered nothing on the server until hydration.

## Screenshots

`screenshots/` holds the QA captures (2x). The **projects list, project detail and home gallery screenshots use the local fixture data** (`MCC_SANITY_MOCK=1`), because the build sandbox cannot reach the Sanity API. Their names and texts are placeholders marked "(fixture)". The photos are real files from `public/`.
