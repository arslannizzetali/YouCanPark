import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "ParkEtApp | QR Smart Parking",
  description: "A QR-based smart parking demo for Istanbul"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
