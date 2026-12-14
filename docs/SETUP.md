# Project Setup & Architecture Guide

Complete setup, project layout, scripts, and demo walkthrough for the **IRCTC Rail & Multi-Transport Booking Platform**.

---

## 1. Prerequisites

- **Node.js:** v20.x or newer (`@types/node` `^20`)
- **Package Manager:** `npm` (or compatible Node package manager with lockfile support)
- **Git:** For cloning and version control

> **Note:** During `npm run build`, `next/font/google` fetches `DM Sans` and `Playfair Display` from Google Fonts, so outbound HTTPS access is required when creating a production build.

---

## 2. Tech Stack

| Layer | Technology | Version / Notes |
| :--- | :--- | :--- |
| Framework | Next.js (App Router, Turbopack) | `16.5.1` (`cacheComponents: true`, `partialPrefetching: true`) |
| UI Library | React / React DOM | `19.3.1` |
| Language | TypeScript (`strict: true`, `@/* -> ./src/*`) | `^5` |
| Styling | Tailwind CSS v4 (`@tailwindcss/turbopack`) | `4.3.3` |
| Linting | ESLint (`eslint-config-next`) | `^10` / `16.5.1` |
| State & Data | Client mock datasets + `localStorage` + PDF 1.4 Blob generator | Frontend-only, no database required |

---

## 3. Installation & Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/rathod-ramraj/Railway.git
cd Railway

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs Next.js development server with Turbopack |
| `npm run build` | Creates an optimized production build (`next build`) across all 51 routes |
| `npm run start` | Serves the production build locally (`next start`) |
| `npm run lint` | Runs ESLint checks (`eslint`) across `src/` |
| `npx tsc --noEmit` | Runs strict TypeScript type-checking |

---

## 4. Environment Variables

No `.env` file, backend URL, API keys, or database credentials are needed. All user sessions, saved master passengers, bookings, cancellations, notifications, reviews, and admin updates persist in browser `localStorage` under key `irctc_platform_store_v1`.

To reset all demo data back to seeded defaults, clear browser `localStorage` (`localStorage.removeItem("irctc_platform_store_v1")`) and refresh.

---

## 5. Folder Structure

```text
Railway/
├── DESIGN.md                     # Complete design system (typography, colors, blur, animations)
├── LICENSE                       # Proprietary license (All Rights Reserved — Rathod Ram)
├── README.md                     # Project overview & quick start
├── docs/
│   ├── SETUP.md                  # This setup & architecture guide
│   └── preview.png               # Site preview image
├── public/
│   ├── images/
│   │   ├── hero/                 # Hero backgrounds (train, flight, bus, hotel)
│   │   ├── places/               # Destination photography (Delhi, Goa, Dubai, etc.)
│   │   ├── hotels/               # Hotel property cards
│   │   ├── offers/               # Promo card graphics & bank logos
│   │   ├── banners/              # Vande Bharat carousel & app download mockup
│   │   └── brand/                # IRCTC logo & App Store / Play Store badges
│   └── icons/
│       ├── modes/                # Active & inactive transport switcher SVGs
│       ├── services/             # Quick railway service icons
│       ├── benefits/             # Zero cancellation & assurance icons
│       ├── search/               # Input field, calendar, swap, and passenger SVGs
│       ├── filters/              # Train search filter chips & chevrons
│       └── ui/                   # Cards, stars, mail, and directional arrows
└── src/
    ├── app/                      # 51 Next.js App Router pages
    ├── components/               # Reusable UI, sliding pills, modals, admin console, flows
    ├── data/
    │   ├── travelData.ts         # Core routes, trains, destinations, offers, quick services
    │   └── platformData.ts       # Extended schedules, flights, buses, hotels, FAQs, menus
    └── lib/
        ├── platformStore.ts      # Reactive localStorage store & booking/auth helpers
        └── ticketPdf.ts          # Client-side PDF e-ticket & CSV report generators
```

---

## 6. Route Map Overview

- **Multi-Transport Landing & Search:** `/` (Trains), `/trains/search`, `/flights`, `/flights/search`, `/bus`, `/bus/search`, `/hotels`, `/hotels/search`
- **Train Booking Flow:** `/trains/[trainId]`, `/booking/passengers`, `/booking/payment`, `/booking/confirmation/[bookingId]`, `/booking/cancellation`
- **Flights / Bus / Hotels Flows:**
  - Flights: `/flights/[flightId]` -> `/flights/booking/passengers` -> `/flights/booking/payment` -> `/flights/booking/confirmation/[bookingId]`
  - Bus: `/bus/[busId]` (interactive lower/upper deck seat selector) -> `/bus/booking/passengers` -> `/bus/booking/payment` -> `/bus/booking/confirmation/[bookingId]`
  - Hotels: `/hotels/[hotelId]` (room picker) -> `/hotels/booking/guests` -> `/hotels/booking/payment` -> `/hotels/booking/confirmation/[bookingId]`
- **Account & Trips:** `/login`, `/register`, `/profile`, `/my-bookings`, `/my-bookings/[id]`, `/pnr-status`, `/notifications`
- **Railway Quick Services:** `/services`, `/services/running-status`, `/services/seat-availability`, `/services/trains-between-stations`, `/services/station-status`, `/services/metro-ticket`, `/services/tatkal`, `/services/order-food`
- **Operations Admin:** `/admin` (Analytics, Trains & Stations, Routes, Coaches, Fares, Bookings & Users, Employees, Maintenance, CSV Reports)
- **Information & Discovery:** `/about`, `/contact`, `/help`, `/faqs`, `/terms`, `/privacy-policy`, `/popular-routes`, `/recommended-destinations`, `/offers`, `/reviews`

---

## 7. Demo Credentials & Test Codes

- **1-Click Demo Login:** Click `Login/register` -> `Instant 1-Click Demo Login (rathodram)` (or sign in via OTP tab using demo OTP **`1234`**).
- **Pre-Seeded PNR / Booking IDs:**
  - Train PNR: `2418956320` (Booking `IRCTC-241895`)
  - Flight Ref: `FLT-882410`
  - Hotel Ref: `HTL-559301`
- **Promo Codes:** `IRCTC15`, `FLAT45`, `RAIL100`, `HSBC15`, `HDFC700`, `BUS40`
- **E-Wallet Starting Balance:** `₹6,450` (supports top-ups and instant full refunds on cancellation)

---

## 8. Next.js 16 Implementation Notes

This repository uses `cacheComponents: true` in `next.config.ts`:
- Client components reading URL query strings (`useSearchParams`) must render inside `<Suspense>`.
- Dynamic pages (`[id]`, `[trainId]`, `[bookingId]`, etc.) resolve `await params` inside a `<Suspense>` boundary and export `generateStaticParams()` for seeded IDs so both prerendered and dynamically created `localStorage` tickets work seamlessly.
- Never call `localStorage`, `Math.random()`, or `Date.now()` directly during SSR render; use `usePlatformStore()` and event/effect handlers.
- All UI additions must strictly follow [DESIGN.md](../DESIGN.md).
