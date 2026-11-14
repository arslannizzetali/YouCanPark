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

Paid parking in a busy city often means reserving a spot in advance or paying at a machine for a guessed duration. YouCanPark models a simpler flow for Istanbul car parks: no reservation, the session starts when the driver scans the entry QR code, and the fee is calculated from the real duration when they scan the exit QR code. Operators can change hourly prices and see occupancy in real time, and drivers can ask an AI parking assistant where to park and what it will cost.

Accounts, car parks, prices and AI usage are stored in a database. QR scanning, time and payment are still simulated so the whole flow can be tried in a browser in under a minute.

<!-- TODO(izzet): say whether this was a hackathon, course or personal project, and any result. -->

## Features

- **Accounts** — sign up / log in with server-side sessions; drivers use `/map`, admins use `/admin`
- **Driver flow** — pick one of three Istanbul car parks on `/map`, scan entry, watch the live session, scan exit, pay by card, leave (`/park/[id]`)
- **AI parking assistant** — ask in Turkish ("Kadıköy'de boş yer var mı?", "Şişli'de 2,5 saat kaç TL?"); answers stream in, come only from live car park data, and the suggested car park is highlighted on the map
- **Live occupancy** — available / busy / full status from capacity and occupied spaces
- **Admin control centre** — change hourly prices and occupied space counts for each car park, saved to the database
- **Fair pricing rules** — `ceil(minutes / 60) × hourly price`, minimum one hour, using the price in effect at exit
- **Simulated time** — "+30 minutes" button to demo longer stays
- **Demo payment** — card form with validation and test cards
- **Demo accounts** — `demo@parketapp.local` / `parketdemo` (driver) and `admin@parketapp.local` / `parketadmin` (admin), created by the seed script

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
| Prisma 7 + SQLite (better-sqlite3 driver adapter) | Zero-setup local database with versioned migrations and a seed script |
| Cookie sessions + scrypt | Server-side sign-in without an external auth service |
| Anthropic Claude API (`@anthropic-ai/sdk`) | AI parking assistant with tool use and streaming; model set by `ANTHROPIC_MODEL` (default `claude-haiku-5-5`) |
| zod | Validates API and AI tool inputs |
| CSS/SVG visuals | No external map, QR, payment or camera services |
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

Business rules live in pure, tested functions: `lib/parking.ts` (duration and the shared fee rule `estimateParkingFee`), `lib/pricing.ts` (occupancy and formatting) and `lib/payment.ts` (card validation and demo outcomes). Components in `components/` render each step.

On the server, `middleware.ts` redirects signed-out visitors, and pages and API routes check the session against the database:

| Route | Purpose |
| --- | --- |
| `/api/auth/signup`, `/login`, `/logout` | Accounts and sessions (self sign-up always creates a driver) |
| `/api/lots/[id]` | Current car park data (re-read at the exit scan so price changes apply) |
| `/api/admin/lots/[id]` | Admin-only price and occupancy updates |
| `/api/assistant/chat` | AI assistant: sign-in required, 20 questions per user per day (then HTTP 429), streamed NDJSON |

The assistant cannot touch the database directly. It can only call three read-only tools in `lib/ai/tools.ts` (`searchParkingLots`, `estimatePrice`, `getOccupancy`). Every request is logged in the `AiUsage` table with token counts and estimated cost. Names, e-mails, phone numbers and licence plates are masked before text is sent to the model, and the API key never reaches the browser. More detail in [README.tr.md](README.tr.md).

## Getting started

Requirements: Node.js 20+.

```bash
npm install
cp .env.example .env   # set ANTHROPIC_API_KEY to enable the assistant
npm run db:setup       # apply migrations and seed demo data
npm run dev            # http://localhost:3000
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
app/            # Pages (/, /map, /park/[id], /admin), API routes, global styles
prisma/         # Schema, migrations and seed script
components/     # Auth, map, lot cards, QR panel, session, payment, admin
data/           # Initial car park data
lib/            # Fee rules, pricing, payment, auth, database client, AI assistant (lib/ai)
tests/          # Vitest unit tests
```

## Known limitations and roadmap

- QR scanning and payment are simulated, and parking sessions are kept in the browser (refreshing the page during a session resets it).
- Three fixed car parks with sample data.
- Roadmap: phone-camera QR scanning at each gate, storing parking sessions and payments, a payment provider's sandbox, a real map, and a pilot study with real users.

## AI-assisted development

<!-- TODO(izzet): describe which AI tools you used, at which stages, and what you designed yourself (product rules, flow, pricing model, UI). -->

## License

[MIT](LICENSE)

## Contact

İzzet Ali Arslan — [GitHub](https://github.com/arslannizzetali)
