import { redirect } from "next/navigation";

import AppShell from "@/components/AppShell";
import MapView from "@/components/MapView";
import { isAssistantConfigured } from "@/lib/ai/config";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { toParkingLot } from "@/lib/lots";

export const dynamic = "force-dynamic";

export default async function MapPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/");
  }

  const lots = await prisma.parkingLot.findMany({ orderBy: { name: "asc" } });

  return (
    <AppShell user={user}>
      <div className="page-container">
        <MapView assistantEnabled={isAssistantConfigured()} lots={lots.map(toParkingLot)} />
      </div>
    </AppShell>
  );
}
