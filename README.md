# IRCTC Rail & Multi-Transport Booking Platform

A responsive Next.js App Router frontend for booking **Trains**, **Flights**, **Intercity Buses**, **Hotels**, **Metro Passes**, and **Train E-Catering**, paired with an operations **Admin Dashboard**, `localStorage` persistence, and client-side PDF e-ticket generation.

## Preview

![IRCTC Site Preview](./docs/preview.png)

## Quick Start

```bash
git clone https://github.com/rathod-ramraj/Railway.git
cd Railway
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

> For full environment notes, architecture, route inventory, and Next.js 16 guidelines, see **[docs/SETUP.md](./docs/SETUP.md)**.

## Core Features

- **Multi-Modal Booking Flows:** Search-to-confirmation workflows for **Trains** (berth preferences & Tatkal quota), **Flights** (Saver/Flexi/Business tiers), **Buses** (interactive lower/upper deck seat selection), and **Hotels** (interactive room & meal plan selection).
- **Railway Quick Services:** Functional pages for Live Running Status, PNR Status, Seat Availability matrix, Trains Between Stations, Live Station Board, Metro QR Passes, Tatkal Express Reservation, and In-Seat E-Catering.
- **User Account & Wallet:** Login (Password / OTP `1234`), Registration, Saved Master Passengers, IRCTC E-Wallet top-ups & refunds, Unified My Bookings, Notifications center, and Ticket Cancellation with ₹0 fee refund simulation.
- **Operations Admin Console (`/admin`):** 9-module management dashboard with live revenue analytics, Add/Edit/Delete CRUD modals, user/booking controls, and CSV report export.
- **PDF E-Tickets:** Generate and download instant electronic reservation slips (`.pdf`) directly in the browser.

## Demo Quick Reference

- **Demo User:** `rathodram` (1-click sign-in on `/login`, or OTP `1234`)
- **Sample PNR:** `2418956320` (`IRCTC-241895`)
- **Promo Codes:** `IRCTC15`, `FLAT45`, `RAIL100`, `HSBC15`, `HDFC700`, `BUS40`

## Verification Commands

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Documentation & License

- **[Setup & Architecture Guide](./docs/SETUP.md)** — Installation, folder tree, routes, and Next.js 16 conventions.
- **[Design System Specification](./DESIGN.md)** — Complete typography, colors, spacing, shadows, progressive blur, and `SlidingPillTabs` animation rules.
- **[License](./LICENSE)** — Proprietary — All Rights Reserved.
