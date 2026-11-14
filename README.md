# ParkEtApp

ParkEtApp is a demo of a QR-based smart parking flow for Istanbul, built with Next.js 14, TypeScript, Tailwind CSS, Prisma 7 (SQLite) and an AI parking assistant on the Claude API.

**Turkish documentation, setup and the AI assistant details: [README.tr.md](README.tr.md).**

## Product Rules

- There is no reservation system.
- A parking session starts only after the Entry QR is scanned.
- The final duration and fee are calculated only after the Exit QR is scanned.
- The fee is `ceil(durationMinutes / 60) * hourlyPrice`, with a minimum one-hour charge.
- Admin price changes are applied to the final fee at the moment of the Exit QR scan.
- QR scanning, parking time, and payment are simulated locally.

## Demo Flow

1. Sign in and select one of three Istanbul parking locations on `/map`, or ask the AI assistant.
2. Optionally change a location's hourly price as admin on `/admin`.
3. Continue to the entry gate and click **Scan Entry QR**.
4. While parked, click **Simulate +30 minutes** as many times as needed.
5. Continue to the exit gate and click **Scan Exit QR**.
6. Complete the simulated card payment.
7. Click **Exit Parking Lot** to finish the session.

## Demo Cards

- `4242 4242 4242 4242`: payment succeeds
- `4000 0000 0000 0002`: payment fails
- Any other 16-digit card number: payment succeeds

## Run Locally

```bash
npm install
cp .env.example .env   # set ANTHROPIC_API_KEY to enable the assistant
npm run db:setup
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and sign in with `demo@parketapp.local` / `parketdemo` (admin: `admin@parketapp.local` / `parketadmin`).

## Production Build

```bash
npm run build
npm start
```

## Technology

- Next.js 14 App Router
- React 18
- TypeScript
- Tailwind CSS
- Prisma 7 with SQLite (better-sqlite3 driver adapter)
- Anthropic Claude API (`@anthropic-ai/sdk`) for the parking assistant
- CSS and SVG visuals with no external map, QR, payment, or camera services
