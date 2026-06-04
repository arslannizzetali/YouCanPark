# ParkEtApp

ParkEtApp is a polished local demo of a QR-based smart parking flow for Istanbul. It is built with Next.js 14, TypeScript, and Tailwind CSS and uses local state only.

## Product Rules

- There is no reservation system.
- A parking session starts only after the Entry QR is scanned.
- The final duration and fee are calculated only after the Exit QR is scanned.
- The fee is `ceil(durationMinutes / 60) * hourlyPrice`, with a minimum one-hour charge.
- Admin price changes are applied to the final fee at the moment of the Exit QR scan.
- QR scanning, parking time, and payment are simulated locally.

## Demo Flow

1. Select one of three Istanbul parking locations on the mock map or location cards.
2. Optionally change the selected location's hourly price in the admin control.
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
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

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
- Local component state
- CSS and SVG visuals with no external map, QR, payment, database, or camera services
