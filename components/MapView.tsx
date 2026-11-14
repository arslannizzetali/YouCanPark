"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import AssistantPanel from "@/components/AssistantPanel";
import ParkingLotCard from "@/components/ParkingLotCard";
import ParkingMap from "@/components/ParkingMap";
import Stepper from "@/components/Stepper";
import type { ParkingLot } from "@/lib/types";

interface MapViewProps {
  lots: ParkingLot[];
  assistantEnabled: boolean;
}

export default function MapView({ lots, assistantEnabled }: MapViewProps) {
  const router = useRouter();
  const [selectedLotId, setSelectedLotId] = useState<string | null>(null);
  const [suggestedLotIds, setSuggestedLotIds] = useState<string[]>([]);
  const selectedLot = lots.find((lot) => lot.id === selectedLotId) ?? null;

  return (
    <>
      <section className="intro">
        <div>
          <p className="eyebrow">Fast entry. Fair pricing. Easy exit.</p>
          <h1>Park with one QR scan.</h1>
          <p>
            Find a location, scan at the gate, and pay only after your exit
            scan. No reservations and no advance charges.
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

      <Stepper currentStep="map" />

      <div className="space-y-6">
        <div className="map-layout">
          <ParkingMap
            highlightedLotIds={suggestedLotIds}
            lots={lots}
            onOpenLot={(lotId) => router.push(`/park/${lotId}`)}
            onSelectLot={setSelectedLotId}
            selectedLotId={selectedLotId}
          />
          <AssistantPanel enabled={assistantEnabled} onSuggestLots={setSuggestedLotIds} />
        </div>

        <section>
          <div className="section-heading">
            <div>
              <p className="eyebrow">Choose a parking lot</p>
              <h2>Live availability</h2>
            </div>
            <span>{lots.length} locations</span>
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
              <Link className="primary-button" href={`/park/${selectedLot.id}`}>
                Continue to Entry QR
              </Link>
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
    </>
  );
}
