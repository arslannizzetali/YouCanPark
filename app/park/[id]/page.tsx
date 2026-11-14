import { notFound, redirect } from "next/navigation";

import AppShell from "@/components/AppShell";
import ParkingFlow from "@/components/ParkingFlow";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { toParkingLot } from "@/lib/lots";

export const dynamic = "force-dynamic";

export default async function ParkPage({ params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/");
  }

  const lot = await prisma.parkingLot.findUnique({ where: { id: params.id } });
  if (!lot) {
    notFound();
  }

  return (
    <AppShell user={user}>
      <div className="page-container">
        <ParkingFlow initialLot={toParkingLot(lot)} />
      </div>
    </AppShell>
  );
}
