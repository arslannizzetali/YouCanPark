"use client";

import { useState } from "react";

import AdminDashboard from "@/components/AdminDashboard";
import AuthScreen from "@/components/AuthScreen";
import ParkingLotCard from "@/components/ParkingLotCard";
import ParkingMap from "@/components/ParkingMap";
import PaymentScreen from "@/components/PaymentScreen";
import QRCodePanel from "@/components/QRCodePanel";
import SessionPanel from "@/components/SessionPanel";
import Stepper from "@/components/Stepper";
import { initialParkingLots } from "@/data/parkingLots";
import {
  calculateParkingFee,
  formatCurrency,
  formatDuration,
  getDurationMinutes
} from "@/lib/pricing";
import type { AuthUser, FlowStep, ParkingLot } from "@/lib/types";

export default function Home() {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [lots, setLots] = useState<ParkingLot[]>(initialParkingLots);
  const [selectedLotId, setSelectedLotId] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState<FlowStep>("map");
  const [entryTime, setEntryTime] = useState<Date | null>(null);
  const [exitTime, setExitTime] = useState<Date | null>(null);
  const [simulatedMinutes, setSimulatedMinutes] = useState(0);
  const [finalDurationMinutes, setFinalDurationMinutes] = useState(0);
  const [finalFee, setFinalFee] = useState(0);

  const selectedLot = lots.find((lot) => lot.id === selectedLotId) ?? null;

  function handlePriceChange(lotId: string, price: number) {
    setLots((currentLots) =>
      currentLots.map((lot) => (lot.id === lotId ? { ...lot, hourlyPrice: price } : lot))
    );
  }

  function handleOccupiedSpacesChange(lotId: string, occupiedSpaces: number) {
    setLots((currentLots) =>
      currentLots.map((lot) =>
        lot.id === lotId
          ? {
              ...lot,
              occupiedSpaces: Math.min(lot.capacity, Math.max(0, Math.round(occupiedSpaces)))
            }
          : lot
      )
    );
  }

  function handleEntryScan() {
    setEntryTime(new Date());
    setCurrentStep("parked");
  }

  function handleExitScan() {
    if (!entryTime || !selectedLot) {
      return;
    }

    const scannedExitTime = new Date();
    const duration = getDurationMinutes(entryTime, scannedExitTime, simulatedMinutes);

    setExitTime(scannedExitTime);
    setFinalDurationMinutes(duration);
    setFinalFee(calculateParkingFee(duration, selectedLot.hourlyPrice));
    setCurrentStep("payment");
  }

  function resetDemo() {
    setSelectedLotId(null);
    setCurrentStep("map");
    setEntryTime(null);
    setExitTime(null);
    setSimulatedMinutes(0);
    setFinalDurationMinutes(0);
    setFinalFee(0);
  }

  function handleAuthenticate(user: AuthUser) {
    resetDemo();
    setCurrentUser(user);
  }

  function handleLogout() {
    resetDemo();
    setCurrentUser(null);
  }

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-mark">
            <span>P</span>
          </div>
          <div>
            <strong>ParkEtApp</strong>
            <small>QR smart parking</small>
          </div>
        </div>
        {currentUser ? (
          <div className="topbar-actions">
            <span className="account-chip">
              <i>{currentUser.role === "admin" ? "A" : "U"}</i>
              <span>
                <strong>{currentUser.fullName}</strong>
                <small>{currentUser.role}</small>
              </span>
            </span>
            <button className="logout-button" onClick={handleLogout} type="button">
              Logout
            </button>
          </div>
        ) : (
          <div className="topbar-status">
            <span className="pulse-dot" />
            Istanbul network online
          </div>
        )}
      </header>

      {!currentUser ? (
        <div className="page-container auth-page-container">
          <AuthScreen onAuthenticate={handleAuthenticate} />
        </div>
      ) : currentUser.role === "admin" ? (
        <div className="page-container">
          <AdminDashboard
            adminName={currentUser.fullName}
            lots={lots}
            onOccupiedSpacesChange={handleOccupiedSpacesChange}
            onPriceChange={handlePriceChange}
          />
        </div>
      ) : (
        <div className="page-container">
          <section className="intro">
            <div>
              <p className="eyebrow">Fast entry. Fair pricing. Easy exit.</p>
              <h1>Park with one QR scan.</h1>
              <p>
                Find a location, scan at the gate, and pay only after your exit scan. No
                reservations and no advance charges.
              </p>
            </div>
            <div className="qr-rule-card">
              <span className="qr-rule-icon">
                <svg
                  aria-hidden="true"
                  fill="none"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 9V6a2 2 0 0 1 2-2h3M15 4h3a2 2 0 0 1 2 2v3M20 15v3a2 2 0 0 1-2 2h-3M9 20H6a2 2 0 0 1-2-2v-3"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M8 8h3v3H8V8Zm5 5h3v3h-3v-3Z"
                    stroke="currentColor"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </span>
              <span>
                <strong>QR-only access</strong>
                <small>A session never starts before the entry scan.</small>
              </span>
            </div>
          </section>

          <Stepper currentStep={currentStep} />

          {currentStep === "map" && (
            <div className="space-y-6">
              <ParkingMap
                lots={lots}
                onSelectLot={setSelectedLotId}
                selectedLotId={selectedLotId}
              />

              <section>
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">Choose a parking lot</p>
                    <h2>Live availability</h2>
                  </div>
                  <span>3 locations</span>
                </div>
                <div className="parking-grid">
                  {lots.map((lot) => (
                    <ParkingLotCard
                      isSelected={lot.id === selectedLotId}
                      key={lot.id}
                      lot={lot}
                      onSelect={setSelectedLotId}
                    />
                  ))}
                </div>
              </section>

              <div className="selection-row selection-row-user">
                {selectedLot ? (
                  <section className="selection-card">
                    <div>
                      <p className="eyebrow">Selected location</p>
                      <h3>{selectedLot.name}</h3>
                      <p>Continue to the gate QR. This does not reserve a parking space.</p>
                    </div>
                    <button
                      className="primary-button"
                      onClick={() => setCurrentStep("entry")}
                      type="button"
                    >
                      Continue to Entry QR
                    </button>
                  </section>
                ) : (
                  <section className="empty-selection">
                    <span className="empty-selection-pin">P</span>
                    <div>
                      <strong>Select a parking location</strong>
                      <p>Click a map marker or location card to continue.</p>
                    </div>
                  </section>
                )}
              </div>
            </div>
          )}

          {currentStep === "entry" && selectedLot && (
            <QRCodePanel
              lot={selectedLot}
              mode="entry"
              onBack={() => setCurrentStep("map")}
              onScan={handleEntryScan}
            />
          )}

          {currentStep === "parked" && selectedLot && entryTime && (
            <SessionPanel
              entryTime={entryTime}
              lot={selectedLot}
              onContinueToExit={() => setCurrentStep("exit")}
              onSimulate={() => setSimulatedMinutes((currentMinutes) => currentMinutes + 30)}
              simulatedMinutes={simulatedMinutes}
            />
          )}

          {currentStep === "exit" && selectedLot && (
            <QRCodePanel
              lot={selectedLot}
              mode="exit"
              onBack={() => setCurrentStep("parked")}
              onScan={handleExitScan}
            />
          )}

          {currentStep === "payment" && selectedLot && (
            <PaymentScreen
              amount={finalFee}
              durationMinutes={finalDurationMinutes}
              lot={selectedLot}
              onComplete={() => setCurrentStep("done")}
            />
          )}

          {currentStep === "done" && selectedLot && (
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
                  Your payment was confirmed and the exit gate is open. No reservation was created.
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
                <button className="primary-button" onClick={resetDemo} type="button">
                  Start New Parking Session
                </button>
              </div>
            </section>
          )}
        </div>
      )}

      <footer>
        ParkEtApp local hackathon demo | Local state only | No real payments or camera access
      </footer>
    </main>
  );
}
