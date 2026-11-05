# YouCanPark

**A clickable demo of QR-based, reservation-free smart parking: scan in, park, scan out, pay for exactly the hours used.**

[![CI](https://github.com/arslannizzetali/YouCanPark/actions/workflows/ci.yml/badge.svg)](https://github.com/arslannizzetali/YouCanPark/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)

🇹🇷 [Türkçe README](README.tr.md)

<!-- TODO(izzet): the app was previously called "ParkEtApp" (package name park-et-app). Confirm which name to use publicly. -->
<!-- TODO(izzet): add screenshots of the map, active session and payment screens to docs/screenshots/, and a live demo link if deployed. -->

## Why this project?

Paid parking in a busy city often means reserving a spot in advance or paying at a machine for a guessed duration. YouCanPark models a simpler flow for Istanbul car parks: no reservation, the session starts when the driver scans the entry QR code, and the fee is calculated from the real duration when they scan the exit QR code. Operators can change hourly prices and see occupancy in real time.

This is a front-end product demo: QR scanning, time, payment and sign-in are simulated locally so the whole flow can be tried in a browser in under a minute.

<!-- TODO(izzet): say whether this was a hackathon, course or personal project, and any result. -->

## Features

- **Driver flow** — pick one of three Istanbul car parks on a map or list, scan entry, watch the live session, scan exit, pay by card, leave
- **Live occupancy** — available / busy / full status from capacity and occupied spaces
- **Admin control centre** — change hourly prices and occupied space counts for each car park
- **Fair pricing rules** — `ceil(minutes / 60) × hourly price`, minimum one hour, using the price in effect at exit
- **Simulated time** — "+30 minutes" button to demo longer stays
- **Demo payment** — card form with validation and test cards
- **Demo sign-in** — choose driver or admin role (no backend)

### Product rules

- No reservations; a session starts only after the entry QR scan.
- Duration and fee are calculated only at the exit QR scan.
- Admin price changes apply to the fee at the moment of the exit scan.

### Demo cards

| Card number | Result |
| --- | --- |
| `4242 4242 4242 4242` | Payment succeeds |
| `4000 0000 0000 0002` | Payment declined |
| Any other 16-digit number | Payment succeeds |

## Tech stack

| Choice | Why |
| --- | --- |
| Next.js 14 (App Router), React 18 | Simple routing and production build for a single-page flow |
| TypeScript | Typed domain model (sessions, lots, payments) |
| Tailwind CSS | Fast UI iteration |
| React component state | No backend needed for a demo; all logic is in pure functions in `lib/` |
| CSS/SVG visuals | No external map, QR, payment or camera services, so the demo runs offline |
| Vitest, ESLint, Prettier, GitHub Actions | Tests for pricing and payment rules, CI on every push |

## Architecture

```mermaid
stateDiagram-v2
  [*] --> SignIn
  SignIn --> Map: driver
  SignIn --> Admin: admin
  Map --> Entry: select car park
  Entry --> Parked: scan entry QR
  Parked --> Parked: simulate +30 min
  Parked --> Exit: go to exit gate
  Exit --> Payment: scan exit QR (fee calculated)
  Payment --> Payment: card declined
  Payment --> Done: payment successful
  Done --> [*]
```

Business rules live in pure, tested functions: `lib/pricing.ts` (duration, fee, occupancy) and `lib/payment.ts` (card validation and demo outcomes). Components in `components/` render each step.

## Getting started

Requirements: Node.js 20+.

```bash
npm install
npm run dev     # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Running tests

```bash
npm run lint
npm run typecheck
npm test
```

## Project structure

```text
app/            # Next.js entry (layout, page, global styles)
components/     # Auth, map, lot cards, QR panel, session, payment, admin
data/           # Initial car park data
lib/            # Pricing, payment and type definitions
tests/          # Vitest unit tests
```

## Known limitations and roadmap

- Everything is simulated: no real QR scanning, payment provider, authentication or persistence. Refreshing the page resets state.
- Three fixed car parks with sample data.
- Roadmap: real QR codes per gate, a backend for sessions and occupancy, integration with a payment provider's sandbox, and licence-plate based sessions.

## AI-assisted development

<!-- TODO(izzet): describe which AI tools you used, at which stages, and what you designed yourself (product rules, flow, pricing model, UI). -->

## License

[MIT](LICENSE)

## Contact

İzzet Ali Arslan — [GitHub](https://github.com/arslannizzetali)
