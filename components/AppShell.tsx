import Link from "next/link";

import LogoutButton from "@/components/LogoutButton";
import type { AuthUser } from "@/lib/types";

interface AppShellProps {
  user: AuthUser | null;
  children: React.ReactNode;
}

export default function AppShell({ user, children }: AppShellProps) {
  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <Link className="brand-lockup" href={user?.role === "admin" ? "/admin" : "/map"}>
          <div className="brand-mark">
            <span>P</span>
          </div>
          <div>
            <strong>ParkEtApp</strong>
            <small>QR smart parking</small>
          </div>
        </Link>
        {user ? (
          <div className="topbar-actions">
            <span className="account-chip">
              <i>{user.role === "admin" ? "A" : "U"}</i>
              <span>
                <strong>{user.fullName}</strong>
                <small>{user.role}</small>
              </span>
            </span>
            <LogoutButton />
          </div>
        ) : (
          <div className="topbar-status">
            <span className="pulse-dot" />
            Istanbul network online
          </div>
        )}
      </header>

      {children}

      <footer>
        ParkEtApp demo | SQLite database | No real payments or camera access
      </footer>
    </main>
  );
}
