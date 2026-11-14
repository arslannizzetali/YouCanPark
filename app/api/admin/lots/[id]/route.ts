import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { toParkingLot } from "@/lib/lots";

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (user?.role !== "admin") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  const lot = await prisma.parkingLot.findUnique({ where: { id: params.id } });
  if (!lot) {
    return NextResponse.json({ error: "Parking lot not found." }, { status: 404 });
  }

  const body = (await request.json().catch(() => null)) as {
    hourlyPrice?: unknown;
    occupiedSpaces?: unknown;
  } | null;

  const data: { hourlyPrice?: number; occupiedSpaces?: number } = {};
  if (typeof body?.hourlyPrice === "number" && Number.isFinite(body.hourlyPrice)) {
    data.hourlyPrice = Math.max(1, Math.round(body.hourlyPrice));
  }
  if (typeof body?.occupiedSpaces === "number" && Number.isFinite(body.occupiedSpaces)) {
    data.occupiedSpaces = Math.min(lot.capacity, Math.max(0, Math.round(body.occupiedSpaces)));
  }

  const updated = await prisma.parkingLot.update({ where: { id: lot.id }, data });
  return NextResponse.json(toParkingLot(updated));
}
