import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { toParkingLot } from "@/lib/lots";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  if (!(await getCurrentUser())) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  const lot = await prisma.parkingLot.findUnique({ where: { id: params.id } });
  if (!lot) {
    return NextResponse.json({ error: "Parking lot not found." }, { status: 404 });
  }
  return NextResponse.json(toParkingLot(lot));
}
