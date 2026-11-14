"use client";

import { useRef, useState } from "react";

import AdminDashboard from "@/components/AdminDashboard";
import type { ParkingLot } from "@/lib/types";

interface AdminConsoleProps {
  adminName: string;
  initialLots: ParkingLot[];
}

type LotPatch = { hourlyPrice?: number; occupiedSpaces?: number };

export default function AdminConsole({ adminName, initialLots }: AdminConsoleProps) {
  const [lots, setLots] = useState(initialLots);
  const [saveError, setSaveError] = useState<string | null>(null);
  const timers = useRef(new Map<string, number>());
  const pending = useRef(new Map<string, LotPatch>());

  function queueSave(lotId: string, patch: LotPatch) {
    pending.current.set(lotId, { ...pending.current.get(lotId), ...patch });
    window.clearTimeout(timers.current.get(lotId));
    timers.current.set(
      lotId,
      window.setTimeout(async () => {
        const body = pending.current.get(lotId);
        pending.current.delete(lotId);
        const response = await fetch(`/api/admin/lots/${lotId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        });
        setSaveError(response.ok ? null : "Could not save the change. Reload and try again.");
      }, 400)
    );
  }

  function updateLot(lotId: string, patch: LotPatch) {
    setLots((current) =>
      current.map((lot) => {
        if (lot.id !== lotId) {
          return lot;
        }
        const next = { ...lot, ...patch };
        next.occupiedSpaces = Math.min(lot.capacity, Math.max(0, Math.round(next.occupiedSpaces)));
        return next;
      })
    );
    queueSave(lotId, patch);
  }

  return (
    <>
      {saveError && (
        <p className="auth-error" role="alert">
          {saveError}
        </p>
      )}
      <AdminDashboard
        adminName={adminName}
        lots={lots}
        onOccupiedSpacesChange={(lotId, occupiedSpaces) => updateLot(lotId, { occupiedSpaces })}
        onPriceChange={(lotId, hourlyPrice) => updateLot(lotId, { hourlyPrice })}
      />
    </>
  );
}
