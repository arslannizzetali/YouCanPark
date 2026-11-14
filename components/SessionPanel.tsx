"use client";

import { useEffect, useState } from "react";

import { getDurationMinutes } from "@/lib/parking";
import { formatCurrency, formatDuration } from "@/lib/pricing";
import type { ParkingLot } from "@/lib/types";

interface SessionPanelProps {
  lot: ParkingLot;
  entryTime: Date;
  simulatedMinutes: number;
  onSimulate: () => void;
  onContinueToExit: () => void;
}

export default function SessionPanel({
  lot,
  entryTime,
  simulatedMinutes,
  onSimulate,
  onContinueToExit
}: SessionPanelProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(interval);
  }, []);

  const durationMinutes = getDurationMinutes(entryTime, now, simulatedMinutes);

  return (
    <section className="flow-card session-stage">
      <div className="session-main">
        <div className="flex items-center gap-3">
          <span className="active-ring">
            <span />
          </span>
          <div>
            <p className="eyebrow">Active parking session</p>
            <h2>{lot.name}</h2>
          </div>
        </div>

        <div className="session-timer">
          <span>Elapsed time</span>
          <strong>{formatDuration(durationMinutes)}</strong>
          {simulatedMinutes > 0 && (
            <small>Includes {simulatedMinutes} simulated minutes</small>
          )}
        </div>

        <div className="session-grid">
          <div>
            <span>Entry time</span>
            <strong>
              {entryTime.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit"
              })}
            </strong>
          </div>
          <div>
            <span>Current rate</span>
            <strong>{formatCurrency(lot.hourlyPrice)}/hr</strong>
          </div>
          <div>
            <span>Billing rule</span>
            <strong>Started by QR</strong>
          </div>
        </div>

        <div className="notice-box">
          <svg
            aria-hidden="true"
            fill="none"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 8v5m0 3.5v.01M10.3 4.4 3.6 16a2 2 0 0 0 1.73 3h13.34a2 2 0 0 0 1.73-3L13.7 4.4a2 2 0 0 0-3.4 0Z"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.8"
            />
          </svg>
          The final charge is calculated only after the Exit QR is scanned.
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            className="primary-button flex-1"
            onClick={onContinueToExit}
            type="button"
          >
            Continue to Exit QR
          </button>
          <button className="secondary-button" onClick={onSimulate} type="button">
            Simulate +30 minutes
          </button>
        </div>
      </div>

      <div className="session-visual">
        <div className="parking-sign">
          <span>P</span>
          <small>SMART PARKING</small>
        </div>
        <div className="car-illustration">
          <div className="car-window" />
          <div className="car-body" />
          <div className="car-wheel car-wheel-left" />
          <div className="car-wheel car-wheel-right" />
        </div>
        <div className="parking-line" />
      </div>
    </section>
  );
}
