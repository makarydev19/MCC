# MCC — Modern Construction Company · Redesign v2

Audit of the live site (`master`, deployed at https://mcc-egy.com) and the design and motion spec for branch `redesign-v2`.

---

## 1. Audit of the current site

### Stack
- Next.js 14.2 (App Router), React 18, Tailwind 3.4, TypeScript.
- Animation: AOS, framer-motion 11, @react-spring (unused), Swiper (5 sliders), react-countup, and 11 "ui" effect components (aurora, spotlight, blur-fade, box-reveal, word-rotate, flip-words, text-generate, container-scroll, scroll-velocity…).
- Data: Sanity (`next-sanity` 9, `sanity` 3). The Studio is mounted at `/studio`. Schema: one `projects` document type.
- Contact form: EmailJS (`@emailjs/browser`) `sendForm` with fields `name, email, phone, reason, message`.
- Theme: a custom React context with a dark/light toggle stored in `localStorage["mcc-theme"]`.

### Content inventory (all of it is kept)
- **Home:** hero slideshow (15 real photos) with "We build your dreams" and "From concept to completion, We craft your dreams into existence...". Counts: 15+ Clients, 10+ Cities, 200+ Employees. Who We Are ("For over 20 years, MCC has transformed visions and concepts into steel, masonry, and concrete realities." + 2 paragraphs). Services teaser (5 services). Chairman Of Boards ("Key to our success…", "Our long term vision…"). Clients (22 logos, "Trusted by world class companies", "and many more..."). Contact ("How may we assist you...", form, info).
- **About:** "We specialize in turning your vision into reality...". Chairman text with portrait (Magdy Shaker Gabra, General Director). Vision ("To be "the" contractor of your choice."). Mission. Clients.
- **Services:** "Building the future with / Comprehensive Construction Solutions". 5 services with illustrations, long descriptions and photos.
- **Projects:** featured slider (11 photos), "What we have accomplished...", sector and location filters, a unique-location-first ordering, 6 per page with pagination, and a "Partner with us for success" CTA.
- **Project detail `/projects/[slug]`:** cover, name, content details, construction/finishing/complementary/restaurant finishing works, location, sector, end date or "Still In Progress", client, image gallery with lightbox.
- **Contact:** email `webmail@mcc-egy.com`, address "52 El-Ansar, Ad Doqi, Dokki, Giza Governorate 3751060" with a Google Maps link, embedded map, form, Facebook page.
- Footer: nav, Facebook, copyright, "Site by" credit (light/dark logo variants).

### Problems found
1. **The site renders nothing on the server.** `ThemeProvider` returns `<></>` until mounted, so the SSR HTML has no content (bad for SEO, blank page without JS, slow LCP).
2. Projects and project pages fetch Sanity **in the browser** with SWR. There is no SSR content for crawlers, a spinner on every visit, and a missing project shows a spinner forever (no 404).
3. `sitemap.ts` emits `/projects/[object Object]` (it uses `project.slug` instead of `slug.current`).
4. The JSON-LD has placeholder values ("Your Street Address", "+123456789"). The project JSON-LD uses an invalid `@type: Project` and fixed fake dates.
5. `template.tsx` animates every page from `opacity: 0` (invisible without JS).
6. Images: 255 MB in `public/`. 62 files over 1 MB (largest 11 MB). Every `next/image` uses `loading="eager"` with no `sizes`. The hero loads 15 full-size photos at once.
7. Three remote images (rareblocks dots SVG) depend on a third-party CDN.
8. AOS + Swiper + framer-motion + react-spring all ship together, and the mobile menu uses `h-screen` with a custom `--vh` hack.
9. `.env` is **tracked in git**, including `SANITY_STUDIO_TOKEN` (a secret). See "Owner decisions" in the README.
10. Lorem-ipsum `features` data and an unused `FeaturesSection`/`LatestProjectSection` (never rendered).
11. No Arabic content and no RTL anywhere (only the Google Maps place name in the embed URL is Arabic). There is nothing RTL to preserve. Fonts include Latin only.

---

## 2. Concept

**"Built in layers."** Construction is the act of stacking: foundation, frame, envelope, finish. The site reads like a set of drawings becoming a building. Bold, tight grotesk headlines are set in big blocks on a thin blueprint grid. Real site photography opens through the **MCC triangle** (the logo's A-frame) as you approach it. Motion is heavy and confident (expo/power3 eases, no bounce), like a crane lift: slow start, precise stop.

Reference fit: Lumen Atelier (architecture). Its arched windows become the **triangle reveal**. The pinned horizontal gallery, scrubbed statement and count-up stats carry over.

## 3. Tokens

### Colour (derived from the logo and the existing theme)
| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#FAF9F6` (existing LightModeBG) | `#0D1215` (existing DarkModeBG) | page |
| `--bg-2` | `#EFECE6` | `#151B1F` | raised bands, inputs |
| `--fg` | `#121518` | `#EDEAE4` | text |
| `--fg-2` | `#4E545A` | `#A3A9AE` | secondary text |
| `--line` | `rgb(18 21 24 / .14)` | `rgb(237 234 228 / .14)` | hairlines, blueprint grid |
| `--red` | `#C72124` (brand "secondary") | `#F0484A` | accent: one word per headline, CTAs, active states |
| `--ink` | `#0D1215` | `#0D1215` | always-dark sections (hero, gallery, footer) |
| `--paper` | `#FAF9F6` | `#FAF9F6` | text on ink |

Logo triangle colours (`#2B8FD6` blue, `#F2A33A` orange, `#6DBE45` green) appear **only** in the preloader triangle and a 3-stop rule in the footer. Red stays the single loud accent. Contrast: red on `--bg` is 5.5:1; dark-mode red `#F0484A` on `#0D1215` is 5.2:1.

### Type
- **Display:** Archivo (variable, `wdth` axis), 800, `font-stretch: 112%`, uppercase for H1/H2, tracking -0.03em.
- **Body/UI:** Inter 400/500/600. Labels are 12px, uppercase, tracking 0.16em.
- Fluid scale: hero `clamp(2.75rem, 1rem + 7.4vw, 9rem)`, statement `clamp(1.9rem, 1rem + 3.9vw, 5rem)`, h2 `clamp(2.25rem, 1.2rem + 4.4vw, 6rem)`, h3 `clamp(1.375rem, 1.1rem + 1.1vw, 2.25rem)`, numeral `clamp(3.5rem, 1.6rem + 8vw, 9rem)`, lead `clamp(1.0625rem, .95rem + .45vw, 1.375rem)`.
- Accent rule: one word per headline in `--red`.

### Space and grid
8pt scale. Container `max-width: 1440px`, gutters 16px (mobile), 32px (md), 56px (lg). 12-column grid at ≥1024px, 4 columns below. The blueprint grid is 4/12 hairline columns drawn with a static `background-image` gradient on light sections (absolute, never fixed).

### Shape
Square corners on media (construction is orthogonal). Only pills (buttons, filter chips) are rounded. No drop shadows, except the lightbox and mobile menu.

## 4. Layout per page

**Global header:** logo, 4 nav links, theme toggle and a magnetic "Contact" pill at ≥1024px. Below 1024px: logo, theme toggle and a "Menu" button. Hides on scroll down and shows on scroll up (transform on the header). The **mobile menu is portalled to `<body>`** so the header transform never traps it.

**Home**
1. Hero (ink): a crossfading Ken Burns stack of the 15 home photos (only the current and next image are mounted). The eyebrow "We build your dreams" sits above the headline "From concept to completion, we craft your dreams into *existence*". The headline uses a masked line reveal after the preloader. A scroll cue and the 3 counts sit on a bottom bar. Scroll: the image scales/parallaxes with a numeric scrub.
2. Who we are: label, then a **scrubbed statement** (word-opacity scrub at ≥1024px, a single line reveal on mobile) of the 20-years sentence. Two paragraphs and two triangle-reveal photos follow, with a "More about MCC" link.
3. Stats band: 20+ years (from "For over 20 years"), 15+ clients, 10+ cities, 200+ employees. Count-up on enter. The SSR markup holds the final numbers.
4. Services index: 5 numbered rows (01–05). On desktop a preview photo follows the cursor (gsap.quickTo). On mobile each row shows its thumbnail. Link to /services.
5. Projects gallery (ink): **pinned horizontal scroll at ≥1024px**. It shows the first visible Sanity projects (name, location, sector, linking to the detail page) or, if Sanity is unreachable, the 11 featured photos linking to /projects. Below 1024px it is a native scroll-snap carousel.
6. Chairman of Boards: two editorial blocks ("Key to our success…", "Our long term vision…") with triangle-reveal photos and big pull-quote type.
7. Clients: two logo marquee rows moving in opposite directions (CSS transform animation, paused on hover, static wrapped grid for reduced motion). "and many more..."
8. Contact: "How may we assist you..." + form + info cards.

**About:** a hero with a split headline. Chairman block with the portrait and caption "General Director, Magdy Shaker Gabra". Vision statement (scrub). Mission with image. Stats, clients and CTA.

**Services:** hero "Building the future with / Comprehensive *Construction* Solutions". Below it, a photo scales from an inset frame to full-bleed (numeric scrub). Then a 5-item index (anchors) and 5 detail sections with sticky photos at ≥1024px (CSS sticky, not GSAP pin): huge outline numeral, title, description. CTA at the end.

**Projects:** hero title + drifting featured-photo strip. "What we have accomplished..." Filter bar: sector chips, location select, name search, with result count and a reset. Grid 1/2/3 columns of cards (triangle reveal, hover zoom, cursor "View"). Pagination (6 per page, scrolls to the grid top, keeps the original unique-location-first ordering). CTA.

**Project detail:** full-bleed cover with the name (line reveal) and a meta bar (Location, Sector, Completed/Still In Progress, Client). Content blocks. Image grid → lightbox (motion, arrows/Esc/swipe, focus trap). Back link and CTA. A missing slug returns a real 404.

**Contact:** hero, info cards (mailto, maps link, Facebook), lazy map iframe, form.

**Footer (ink):** a large "Let's build *together*" CTA, contact details, nav, Facebook, a 3-colour logo rule, a giant "MCC" wordmark, copyright and the site credit.

## 5. Motion storyboard

Libraries: GSAP 3 (ScrollTrigger, SplitText) via `@gsap/react` `useGSAP`; Motion (`motion/react`) for component state (menu, lightbox, toasts, page curtain); Lenis for smooth wheel scroll.

| Moment | Desktop (≥1024, fine pointer) | Mobile / touch | Reduced motion |
|---|---|---|---|
| Preloader (first visit per session) | Triangle strokes draw in 3 logo colours, counter 0→100, panel wipes up (≈1.6s). | Same, shorter (≈1.2s) | skipped |
| Page transition | Ink curtain with the MCC mark sweeps off (0.7s, expo) on client navigation | same | none |
| Headlines | SplitText masked lines slide up (yPercent 110→0), stagger 0.08 | same (lines, not chars) | static |
| Statement | per-word opacity scrub 0.15→1, scrub 0.6 | one line reveal, no scrub | static |
| Images | triangle clip-path opens to a rectangle (1.2s) + inner scale 1.2→1 | overlay panel translates away + scale (transform only) | static |
| Parallax | inner image yPercent ±8, scrub 0.5 | yPercent ±5, scrub 0.5 | none |
| Gallery | pinned horizontal track, scrub 0.8, progress bar | native scroll-snap | native scroll |
| Stats | count-up 2s power2 on enter | same | final values |
| Marquee | CSS transform loop, paused on hover | same | static grid |
| Cursor | dot + ring, "View" disc on project cards, magnetic CTAs | none | none |
| Smooth scroll | Lenis (lerp 0.1) | native | native |

### Engineering rules (lessons from Lumen/Kōdo QA)
- `ScrollTrigger.config({ ignoreMobileResize: true })`. No pins below 1024px (`gsap.matchMedia`).
- No per-word or per-char scrub on mobile. All scrubs are numeric. Mobile scrub ranges are at least ~70% of the viewport.
- Animate transform/opacity only (one exception: the one-shot desktop clip-path reveal). No permanent `will-change` on split spans.
- **Never tween inherited CSS variables.** The theme toggle switches a class once and nothing tweens colours.
- No fixed blend/blur/grain overlays at all (the blueprint grid is static and absolute).
- Lenis only for `(hover: hover) and (pointer: fine)` without reduced motion. Touch devices scroll natively. Scroll lock falls back to `html.scroll-locked`.
- The mobile menu is portalled to `<body>`, with a focus trap, Esc, close on route change and `data-lenis-prevent`.
- GSAP only touches DOM owned by the component that runs `useGSAP` (scoped), after fonts are ready. Splits are reverted after they play. No splitting before hydration.
- Gating: an inline head script adds `html.js` (and the stored theme class) before paint. Only the hero's first-frame state is pre-hidden in CSS (`html.js-intro`). A failsafe timer removes it after 4.5s, so content never stays hidden. Every other reveal uses `gsap.from` at trigger creation with `clamp()` starts, so the last elements on a page always resolve.
- JS disabled: everything is visible, the preloader never shows, and nav is available through the footer.
- `prefers-reduced-motion`: no GSAP timelines, no Lenis, no preloader, no curtain, static marquee.

## 6. Data flow
- `src/libs/sanity.ts` creates the client lazily (`null` when env is missing). `src/libs/apis.ts` runs on the server only, with `next: { revalidate: 60 }`.
- Pages are server components. `/projects` passes projects to a client filter/pagination component. `/projects/[slug]` uses `generateMetadata` + a page fetch, deduped by the fetch cache.
- Fetch failure: at build time the page renders a graceful "unavailable" state, so the build succeeds without network or env. At runtime it throws, so ISR keeps serving the last good page.
- `MCC_SANITY_MOCK=1` serves local fixtures (`src/libs/sanityMock.ts`). It is meant **only** for local QA when Sanity is unreachable and is never set in deployment.
