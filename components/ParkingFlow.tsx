"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import PaymentScreen from "@/components/PaymentScreen";
import QRCodePanel from "@/components/QRCodePanel";
import SessionPanel from "@/components/SessionPanel";
import Stepper from "@/components/Stepper";
import { estimateParkingFee, getDurationMinutes } from "@/lib/parking";
import { formatCurrency, formatDuration } from "@/lib/pricing";
import type { FlowStep, ParkingLot } from "@/lib/types";

interface ParkingFlowProps {
  initialLot: ParkingLot;
}

export default function ParkingFlow({ initialLot }: ParkingFlowProps) {
  const router = useRouter();
  const [lot, setLot] = useState(initialLot);
  const [currentStep, setCurrentStep] = useState<FlowStep>("entry");
  const [entryTime, setEntryTime] = useState<Date | null>(null);
  const [exitTime, setExitTime] = useState<Date | null>(null);
  const [simulatedMinutes, setSimulatedMinutes] = useState(0);
  const [finalDurationMinutes, setFinalDurationMinutes] = useState(0);
  const [finalFee, setFinalFee] = useState(0);

  function handleEntryScan() {
    setEntryTime(new Date());
    setCurrentStep("parked");
  }

  async function handleExitScan() {
    if (!entryTime) {
      return;
    }

    const scannedExitTime = new Date();
    const duration = getDurationMinutes(entryTime, scannedExitTime, simulatedMinutes);

    // Admin price changes apply at the moment of the exit scan.
    let currentLot = lot;
    const response = await fetch(`/api/lots/${lot.id}`, { cache: "no-store" });
    if (response.ok) {
      currentLot = (await response.json()) as ParkingLot;
      setLot(currentLot);
    }

    setExitTime(scannedExitTime);
    setFinalDurationMinutes(duration);
    setFinalFee(estimateParkingFee(currentLot.hourlyPrice, duration).fee);
    setCurrentStep("payment");
  }

  return (
    <>
      <Stepper currentStep={currentStep} />

      {currentStep === "entry" && (
        <QRCodePanel
          lot={lot}
          mode="entry"
          onBack={() => router.push("/map")}
          onScan={handleEntryScan}
        />
      )}

      {currentStep === "parked" && entryTime && (
        <SessionPanel
          entryTime={entryTime}
          lot={lot}
          onContinueToExit={() => setCurrentStep("exit")}
          onSimulate={() => setSimulatedMinutes((minutes) => minutes + 30)}
          simulatedMinutes={simulatedMinutes}
        />
      )}

      {currentStep === "exit" && (
        <QRCodePanel
          lot={lot}
          mode="exit"
          onBack={() => setCurrentStep("parked")}
          onScan={handleExitScan}
        />
      )}

      {currentStep === "payment" && (
        <PaymentScreen
          amount={finalFee}
          durationMinutes={finalDurationMinutes}
          lot={lot}
          onComplete={() => setCurrentStep("done")}
        />
      )}

        {currentStep === "done" && (
          <section className="done-card flow-card">
            <div className="done-gate">
              <div className="gate-post" />
              <div className="gate-arm" />
              <div className="gate-road" />
            </div>
            <div className="done-copy">
              <div className="done-check">
                <svg
                  aria-hidden="true"
                  fill="none"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="m6 12 4 4 8-9"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>
              <p className="eyebrow">Session complete</p>
              <h2>Have a safe drive.</h2>
              <p>
                Your payment was confirmed and the exit gate is open. No
                reservation was created.
              </p>
              <div className="done-stats">
                <span>
                  <small>Duration</small>
                  <strong>{formatDuration(finalDurationMinutes)}</strong>
                </span>
                <span>
                  <small>Paid</small>
                  <strong>{formatCurrency(finalFee)}</strong>
                </span>
                <span>
                  <small>Exit time</small>
                  <strong>
                    {exitTime?.toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit"
                    })}
                  </strong>
                </span>
              </div>
              <Link className="primary-button" href="/map">
                Start New Parking Session
              </Link>
            </div>
          </section>
        )}
    </>
  );
}
