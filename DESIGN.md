# IRCTC Redesign — UI & Design System Specification (`DESIGN.md`)

> Single source of truth for maintaining visual consistency across all customer booking routes, quick services, account flows, and operations admin views.

---

## 1. Core Principles

- **Light-Mode Only:** The application enforces `color-scheme: light` in `:root` ([globals.css](file:///Users/rathodram/Desktop/Projects/Railway/src/app/globals.css)). Do not introduce dark mode themes or alternate color palettes.
- **Stable Layout & Switch Geometry:** Interactive tabs and pills always keep identical font weight (`font-medium`) and padding across active/inactive states so labels never wrap, shift width, or resize parent containers during interactions.
- **Pill-First Interactive Language:** Primary CTAs, segmented switches, mode selectors, date chips, and status badges share crisp capsule radii (`rounded-[43px]`, `rounded-[44px]`, `rounded-full`) paired with soft gloss inner highlights.
- **Zero-Redesign Rule for Existing Hero Pages:** `/`, `/trains/search`, `/flights`, `/bus`, and `/hotels` match the Figma specification pixel-for-pixel; new pages extend them via [PortalPageShell.tsx](file:///Users/rathodram/Desktop/Projects/Railway/src/components/PortalPageShell.tsx), [SiteHeader.tsx](file:///Users/rathodram/Desktop/Projects/Railway/src/components/SiteHeader.tsx), and [SiteFooter.tsx](file:///Users/rathodram/Desktop/Projects/Railway/src/components/SiteFooter.tsx).

---

## 2. Typography System

Fonts are loaded in [layout.tsx](file:///Users/rathodram/Desktop/Projects/Railway/src/app/layout.tsx) via `next/font/google` (`display: "swap"`):

| Role | Font Family | CSS Variable / Utility | Loaded Weights | Usage |
| :--- | :--- | :--- | :--- | :--- |
| Primary Sans | `DM Sans` | `--font-dm-sans` -> `--font-sans` (`font-sans` on `html, body`) | `400`, `500`, `700` | All UI copy, headings, pills, inputs, prices, tables, admin dashboard |
| Display Serif | `Playfair Display` | `--font-playfair` -> `--font-serif-display` | `700` | Editorial city titles on Destination cards (`DestinationsSection`, `/recommended-destinations`) |

### Responsive Type Scale & Tracking

| Element | Sizes Across Breakpoints | Weight | Line Height & Tracking |
| :--- | :--- | :--- | :--- |
| Hero H1 (`HeroSearchSection`, `AppDownloadBanner`) | `text-[40px] sm:text-[64px] lg:text-[80px] xl:text-[100px]` | `font-medium` (`500`) | `leading-[1.04] tracking-[-0.04em]` |
| Promo Banner H2 | `text-[32px] sm:text-[48px] lg:text-[64px]` | `font-medium` (`500`) | `leading-[1.06] tracking-[-0.04em]` |
| Section Headings (`Destinations`, `Top Hotels`, `Offers`) | `text-[28px] sm:text-[38px] lg:text-[48px]` | `font-medium` (`500`) | `leading-[1.1] tracking-[-0.02em]` |
| Portal Subpage H1 (`PortalPageShell`) | `text-[28px] sm:text-[38px] lg:text-[44px]` | `font-medium` (`500`) | `leading-[1.1] tracking-[-0.03em]` |
| Destination Photo City Name (`--font-serif-display`) | `text-[36px] sm:text-[42px] lg:text-[44px]` | `font-bold` (`700`) | `leading-none` |
| Destination Region Micro-Label | `text-[14px] sm:text-[16px]` | `font-medium` (`500`) | `tracking-[4px] uppercase` |
| Primary CTA Button Text | `text-[16px] sm:text-[18px] lg:text-[20px]` | `font-medium` (`500`) | `tracking-[-0.02em]` |
| Search Field Value (`From`, `To`, `Date`) | `text-[16px] sm:text-[18px]` | `font-medium` (`500`) | `tracking-[-0.02em]` |
| Search Field / Input Label | `text-[13px]` | `font-medium` (`500`) | `tracking-[-0.02em] text-[#8b8b8b]` |
| Header Desktop Nav Links | `text-[13px] xl:text-[14px]` | `font-normal` (`400`) | `uppercase tracking-normal` |
| Quick Service Tile Labels | `text-[15px] sm:text-[18px] lg:text-[20px]` | `font-medium` (`500`) | `leading-[1.2] tracking-[-0.02em]` |

---

## 3. Color Palette & CSS Custom Properties

Defined in `:root` inside [globals.css](file:///Users/rathodram/Desktop/Projects/Railway/src/app/globals.css):

| Token / Hex | CSS Variable | Role & Usage |
| :--- | :--- | :--- |
| `#f6f6f6` | `--page-bg` | Global `html, body` and page canvas background |
| `#ffffff` | `--surface` | Cards, search form bar, quick services bar, modals, filter panels, tables |
| `#f4f4f7` | `--surface-muted` | Pill search fields (`From`, `To`, `Date`), inactive date chips, sliding pill tracks, modal inputs |
| `#ececec` | `--footer-bg` | Footer container background and subtle vertical/horizontal dividers |
| `#171717` | `--text-primary` | Primary headings, prices, active values, footer text |
| `#2b2b2b` | `--text-body` | Body text, inactive pill labels, hotel/service copy, table cells |
| `#555555` | — | Secondary descriptive copy on portal subpages |
| `#8b8b8b` | `--text-muted` | Input labels (`From`, `To`, `Departure date`), metadata, timestamps, placeholders |
| `#0072ed` | `--brand-blue` | Primary CTAs (`Search`, `Pay`, `Save`, `Subscribe`), active links, selected borders |
| `#0062cc` | — | Primary blue button hover state |
| `#deefff` | — | Selected filter chip background, active date strip tile fill, swap button ring fill |
| `#f0f7fe` | — | Quick service icon circle background, notification/info tint |
| `#000000` | — | Active `ModeTabs` pill, active dark `SlidingPillTabs`, hotel rating badge, `"View All"` hover fill |
| `#d5ffcf` | `--mint-bg` | Search bar bottom benefits strip, confirmed status pills, verified badges |
| `#125e07` | `--mint-text` | Confirmed text (`CNF`, ₹0 cancellation text, benefits strip text, refund alerts) |
| `#f0ffee` | `--card-green-bg` | Train class availability cards (`SL`, `3E`, `3A`, `2A`, `1A`), PNR/success callouts |
| `#2fc21a` | `--card-green-border` | `1px` border on confirmed train class cards, mint badges, and success banners |
| `#fd962f` | `--brand-orange` | Mobile App Download banner surface (`AppDownloadBanner`) |
| `#ffd88e` | — | Image fallback placeholder & warm Offer card backgrounds |
| `#efedf2` | — | Neutral Offer card background (`offer-hdfc-700`) |
| `#e16d5e` | — | Offer promo code pill CTA background (`OffersSection`, `/offers`) |
| `#dadada` / `#e5e5e5` | — | Vertical field dividers (`h-[28px] w-px bg-[#dadada]`) and subtle outlined borders |
| `#1a222b` | — | Dark fallback behind hero photographs during load |

---

## 4. Layout, Containers, Margins & Z-Index Scale

### Horizontal Margins & Max-Widths
Maintain aligned gutters across breakpoints:

- **Landing / Portal Sections (`HeroSearchSection`, `TrainQuickServices`, `DestinationsSection`, `TopHotelsSection`, `PromoCarouselBanner`, `OffersSection`, `AppDownloadBanner`, `PortalPageShell`):**
  - Hero wrapper, Footer, `AppDownloadBanner`: `mx-auto w-full max-w-[1728px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12`
  - Content card sections & `PortalPageShell` `<main>`: `mx-auto w-full max-w-[1728px] px-4 sm:px-8 md:px-12 lg:px-14 xl:px-[58px]`
  - Vertical stack rhythm: `flex flex-col gap-10 sm:gap-14 lg:gap-[80px] pb-10 sm:pb-16`
- **Compact Results Header & Search Results Grid (`SiteHeader variant="results"`, `TrainSearchResultsClient`):**
  - `mx-auto w-full max-w-[1680px] px-4 sm:px-6 md:px-10 lg:px-14 xl:px-[72px]`
  - Filter sidebar fixed desktop width: `lg:w-[340px] xl:w-[367px] shrink-0`

### Z-Index Stacking Discipline (Critical for Search Dropdowns)
Suggestion dropdowns inside `HeroSearchSection` and `TrainSearchResultsClient` MUST never clip under sibling fields, quick services, or date strips:
- Hero wrapper `<section>`: `relative z-40`
- Hero `<form>` card & results search `<form>` card: `relative z-40` / `z-30` (`overflow-visible`, never `overflow-hidden` on input rows)
- Active input container (`activeDropdown === "from"` or `"to"`): `z-50`; inactive sibling input: `z-10`; centered swap button: `z-20`
- Autocomplete suggestion `<ul role="listbox">`: `z-[999]` (`rounded-2xl border border-[#ececec] bg-white p-1.5 shadow-2xl ring-1 ring-black/10`)
- Header sticky/top layer: `z-40` (Hero header sits cleanly above background `bg-gradient-to-b` while hero dropdowns clear everything cleanly)

---

## 5. Border Radius Scale

| Radius | Where Used |
| :--- | :--- |
| `rounded-[24px] md:rounded-[32px]` | Hero frame, promo banners, destinations cards, top hotel cards, offer cards, quick service strip, app banner, portal cards |
| `rounded-[24px] md:rounded-[30px]` | Footer outer container (`#ececec`) |
| `rounded-[24px] lg:rounded-[34px]` | Hero search form card (bottom mint strip uses `rounded-b-[24px] lg:rounded-b-[34px]`) |
| `rounded-[52px]` | Outer track container of `ModeTabs` (`bg-white p-1.5 shadow-sm`) |
| `rounded-[43px]` / `rounded-[44px]` | Search inputs (`From`, `To`, `Date`), primary CTAs, date strip chips, filter chips, newsletter input, `ModeTabs` active pill |
| `rounded-[22px]` | `SlidingPillTabs` buttons and sliding highlight indicator |
| `rounded-[20px]` / `rounded-[18px]` / `rounded-[16px]` | Modal form inputs, sub-cards, alert callouts, Admin sidebar tabs (`rounded-[16px]`) |
| `rounded-[13px]` / `rounded-[14px]` | Train availability class fare cards (`SL`, `3E`, `3A`, `2A`, `1A`) and Bus deck seat tiles |

---

## 6. Shadows, Scrims & Feathered Progressive Blur

### Box Shadows (`globals.css`)
- **Primary / Active Gloss Highlight (`.pill-gloss-shadow`):**
  ```css
  box-shadow: inset 4px 6px 10.8px 0px rgba(255, 255, 255, 0.4);
  ```
  Applied to `#0072ed` primary CTA pills, active `ModeTabs` pill, and `"track"` `SlidingPillTabs`.
- **Strong Outlined Pill Gloss (`.pill-gloss-shadow-strong`):**
  ```css
  box-shadow: inset 4px 4px 9.4px 0px rgba(255, 255, 255, 0.5);
  ```
  Applied to `"outlined"` `SlidingPillTabs` (`One Way` / `Round Trip`, `Tomorrow` / `Day After`).
- **Quick Services Strip Elevation (`.service-bar-shadow`):**
  ```css
  box-shadow:
    1px 2px 3px 0px rgba(0, 0, 0, 0.02),
    6px 9px 5.5px 0px rgba(0, 0, 0, 0.02),
    13px 20px 7px 0px rgba(0, 0, 0, 0.01);
  ```

### Feathered Progressive Blur (Never Use Flat Cutoff Blur)
To match Figma without hard horizontal/vertical blur seams:
- **Destination Card Image Wrapper (`DestinationsSection.tsx`, `/recommended-destinations`):**
  - Outer image container MUST use `relative isolate ... overflow-hidden rounded-[28px] sm:rounded-[32px] transform-gpu`.
  - Lower progressive overlay (`pointer-events-none absolute inset-x-0 bottom-0 h-[42%]`) stacks:
    1. Layer 1: `backdrop-blur-[2px]` masked `linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 45%, black 100%)` (set both `maskImage` & `WebkitMaskImage`)
    2. Layer 2: `backdrop-blur-[5px]` masked `linear-gradient(to bottom, transparent 32%, black 88%, black 100%)`
    3. Tinted gradient scrim: `bg-gradient-to-b from-transparent via-black/10 to-black/25`
- **Vande Bharat Promo Banner (`PromoCarouselBanner.tsx`):**
  - Left progressive overlay (`pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[64%]`) stacks:
    1. Layer 1: `backdrop-blur-[4px]` masked `linear-gradient(to right, black 0%, black 42%, transparent 98%)`
    2. Layer 2: `w-[85%] backdrop-blur-[8px]` masked `linear-gradient(to right, black 0%, black 35%, transparent 95%)`
    3. Scrim: `bg-gradient-to-r from-black/45 via-black/20 to-transparent`
- **Hero Scrim:** `bg-gradient-to-b from-black/35 via-black/15 to-black/30` (never dark enough to obscure background photography).
- **Modal Backdrop:** `background: rgba(0, 0, 0, 0.45); backdrop-filter: blur(4px); overscroll-behavior: contain;`

---

## 7. Animation & Motion Specifications

1. **Universal Sliding Pill Curve (`ModeTabs.tsx`, `SlidingPillTabs.tsx`):**
   - **Rule:** *Wherever a single-select pill switcher exists (horizontal tracks, outlined pills, date strips, promo chips, quick PNR pills, or Admin vertical sidebar navigation), render a sliding highlight indicator instead of snapping solid backgrounds.*
   - **Timing & Easing:** `transition-[transform,width,height,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]` paired with `transition-colors duration-200` on button labels.
   - **Transform Formula:** Position pill strictly via GPU `transform: translate3d(offsetLeft, offsetTop, 0)` + `width` + `height` (`top: 0; left: 0`) inside `useLayoutEffect`.
   - **Cross-Route Persistence (`ModeTabs`):** Persist `{ left, width }` in `sessionStorage` keyed by `"hero"` / `"compact"` so route navigation between `/`, `/flights`, `/bus`, and `/hotels` smoothly glides the black pill from the previous tab's position.
   - **Hidden Container Safety:** Skip measurement and keep `data-ready` unset whenever `btn.offsetWidth === 0 || btn.offsetHeight === 0` (e.g. responsive `hidden lg:block` drawers); `ResizeObserver` snaps cleanly as soon as the container becomes visible.
   - **Unselected State Support:** When `value` does not match an option, hide `pillRef` (`opacity: 0`) cleanly until an option is chosen.
2. **Card & Photo Micro-Interactions:**
   - Destination & Hotel images: `transition-transform duration-500 group-hover:scale-105`.
   - Card lift: `transition-transform hover:-translate-y-1`.
   - Interactive Fare / Seat tiles: `transition-transform hover:scale-[1.02] active:scale-[0.98]`.
   - Destination arrow nudge: `transition-transform group-hover:translate-x-1`.
3. **Promo Carousel Dots (`PromoCarouselBanner`):**
   - `transition-all` between active (`w-[36px] sm:w-[43px] opacity-100`) and inactive (`w-[12px] sm:w-[14px] opacity-50 hover:opacity-80`).
4. **Accordion Disclosure (`details.filter-accordion::details-content`):**
   - Uses `@supports (interpolate-size: allow-keywords)` with `transition: block-size 0.24s ease, content-visibility 0.24s ease; transition-behavior: allow-discrete;` in `globals.css`.
5. **Reduced Motion Compliance:**
   - Global `@media (prefers-reduced-motion: reduce)` clamps all animations/transitions to `0.01ms` inside `globals.css`.

---

## 8. Component Architecture & File Conventions

- **Header (`SiteHeader.tsx`):** `variant="hero"` (white transparent overlay nav for landing heroes) and `variant="results"` (compact `ModeTabs` + dark text links on `#f6f6f6` subpages). Reads `usePlatformStore()` for synced login state, unread alert dot, and mobile `<dialog className="nav-drawer">` drawer.
- **Footer (`SiteFooter.tsx`):** `#ececec` rounded card with IRCTC logo lockup, pill newsletter signup, store badges, and 4 balanced link columns.
- **Page Shell (`PortalPageShell.tsx`):** Standard wrapper for booking steps, quick services, user account, and info routes with breadcrumbs, `title`/`eyebrow`, header action slot, and print-hidden chrome (`print:hidden`) for ticket PDF/printing.
- **Booking Flows (`BookingFlowComponents.tsx`):** Unified `BookingStepper`, `PassengersStepClient` (Master List prefill + validation), `PaymentStepClient` (UPI/Card/E-Wallet/NetBanking + Promo codes), and `ConfirmationViewClient` (PNR ticket + PDF download).
- **Dialogs (`ServiceDialogs.tsx`):** Native `<dialog>` wrapper `useDialogModal` with backdrop click-outside safety and scroll-chaining protection.
- **Public Assets Layout:**
  - `public/images/{hero,places,hotels,offers,banners,brand}/` — Organized raster images (`.png`).
  - `public/icons/{modes,services,benefits,search,filters,ui}/` — Categorized icons (`.svg`).
  - Never place uncategorized hash filenames in `public/`.

---

## 9. Accessibility & Quality Checklist for Any New UI

1. **Keyboard & Focus:** Every focusable control inherits `outline: 2px solid #0072ed; outline-offset: 2px` via `:focus-visible`, and every page has the `#main-content` target for `.skip-link`.
2. **Touch Targets:** Interactive mobile buttons and icon triggers maintain minimum `40px–44px` height/width (`h-11 w-11` on menu/swap triggers).
3. **SSR & Hydration Safety (Next.js 16 `cacheComponents: true`):**
   - Wrap `useSearchParams()` consumers in `<Suspense>`.
   - Dynamic routes (`[id]`, `[bookingId]`, `[trainId]`, `[flightId]`, `[busId]`, `[hotelId]`) wrap `await params` inside `<Suspense>` and export `generateStaticParams()` for seeded IDs.
   - Never call `localStorage`, `Math.random()`, or `Date.now()` directly during React render; hydrate client store inside `useEffect` via `usePlatformStore()`.
   - Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` cleanly after edits.
