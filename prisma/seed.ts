import "dotenv/config";

import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

import { PrismaClient } from "../app/generated/prisma/client";
import { initialParkingLots } from "../data/parkingLots";
import { hashPassword } from "../lib/password";

const prisma = new PrismaClient({
  adapter: new PrismaBetterSqlite3({
    url: process.env.DATABASE_URL ?? "file:./dev.db"
  })
});

// Local demo accounts (test credentials only).
const demoUsers = [
  {
    email: "demo@parketapp.local",
    password: "parketdemo",
    fullName: "Demo Driver",
    phoneNumber: "+90 555 010 2026",
    role: "user"
  },
  {
    email: "admin@parketapp.local",
    password: "parketadmin",
    fullName: "Demo Admin",
    phoneNumber: "+90 555 010 2027",
    role: "admin"
  }
];

async function main() {
  for (const lot of initialParkingLots) {
    const data = {
      name: lot.name,
      district: lot.district,
      capacity: lot.capacity,
      occupiedSpaces: lot.occupiedSpaces,
      hourlyPrice: lot.hourlyPrice,
      mapX: lot.mapPosition.x,
      mapY: lot.mapPosition.y
    };
    await prisma.parkingLot.upsert({
      where: { id: lot.id },
      create: { id: lot.id, ...data },
      update: data
    });
  }

  for (const { password, ...user } of demoUsers) {
    await prisma.user.upsert({
      where: { email: user.email },
      create: { ...user, passwordHash: hashPassword(password) },
      update: {}
    });
  }

  console.log(`Seeded ${initialParkingLots.length} lots and ${demoUsers.length} users.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
