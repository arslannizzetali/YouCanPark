import { redirect } from "next/navigation";

import AppShell from "@/components/AppShell";
import AuthScreen from "@/components/AuthScreen";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await getCurrentUser();
  if (user) {
    redirect(user.role === "admin" ? "/admin" : "/map");
  }

  return (
    <AppShell user={null}>
      <div className="page-container auth-page-container">
        <AuthScreen />
      </div>
    </AppShell>
  );
}
