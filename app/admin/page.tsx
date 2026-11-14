import { redirect } from "next/navigation";

import AdminConsole from "@/components/AdminConsole";
import AppShell from "@/components/AppShell";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { toParkingLot } from "@/lib/lots";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/");
  }
  if (user.role !== "admin") {
    redirect("/map");
  }

  const lots = await prisma.parkingLot.findMany({ orderBy: { name: "asc" } });

  return (
    <AppShell user={user}>
      <div className="page-container">
        <AdminConsole adminName={user.fullName} initialLots={lots.map(toParkingLot)} />
      </div>
    </AppShell>
  );
}
