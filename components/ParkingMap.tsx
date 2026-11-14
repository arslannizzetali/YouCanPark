import {
  formatCurrency,
  getOccupancyRate,
  getOccupancyStatus
} from "@/lib/pricing";
import type { ParkingLot } from "@/lib/types";

interface ParkingMapProps {
  lots: ParkingLot[];
  selectedLotId: string | null;
  onSelectLot: (lotId: string) => void;
  /** Lots suggested by the assistant: highlighted, and a click opens /park/[id]. */
  highlightedLotIds?: string[];
  onOpenLot?: (lotId: string) => void;
}

export default function ParkingMap({
  lots,
  selectedLotId,
  onSelectLot,
  highlightedLotIds = [],
  onOpenLot
}: ParkingMapProps) {
  return (
    <section className="map-shell">
      <div className="map-toolbar">
        <div>
          <p className="eyebrow">Live parking map</p>
          <h2 className="mt-1 text-xl font-semibold text-white">
            Istanbul parking network
          </h2>
        </div>
        <div className="live-chip">
          <span />
          Local demo
        </div>
      </div>

      <div className="map-canvas">
        <div className="map-water">
          <span>Bosphorus</span>
        </div>
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
          viewBox="0 0 1000 600"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g
            fill="none"
            stroke="rgba(148, 186, 210, .25)"
            strokeLinecap="round"
          >
            <path d="M-50 455 C180 390 280 515 465 430" strokeWidth="9" />
            <path d="M50 180 C250 235 285 150 475 245" strokeWidth="7" />
            <path d="M95 20 C175 145 190 250 320 360" strokeWidth="6" />
            <path d="M660 90 C795 205 810 355 1030 420" strokeWidth="9" />
            <path d="M560 510 C720 450 830 505 990 360" strokeWidth="6" />
            <path
              d="M450 380 C535 330 585 330 665 380"
              stroke="rgba(255, 212, 71, .48)"
              strokeDasharray="8 12"
              strokeWidth="4"
            />
          </g>
        </svg>

        <div className="map-label map-label-europe">European side</div>
        <div className="map-label map-label-asia">Asian side</div>

        {lots.map((lot) => {
          const occupancyRate = getOccupancyRate(lot);
          const status = getOccupancyStatus(occupancyRate);
          const isSelected = lot.id === selectedLotId;
          const isHighlighted = highlightedLotIds.includes(lot.id) && Boolean(onOpenLot);

          return (
            <button
              aria-label={isHighlighted ? `Open suggested ${lot.name}` : `Select ${lot.name}`}
              className={`map-marker marker-${status} ${
                isSelected ? "map-marker-selected" : ""
              } ${isHighlighted ? "map-marker-highlighted" : ""}`}
              key={lot.id}
              onClick={() => (isHighlighted ? onOpenLot?.(lot.id) : onSelectLot(lot.id))}
              style={{
                left: `${lot.mapPosition.x}%`,
                top: `${lot.mapPosition.y}%`
              }}
              type="button"
            >
              <span className="map-marker-pin">
                <svg
                  aria-hidden="true"
                  fill="none"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 20V5.5C6 4.67 6.67 4 7.5 4h9c.83 0 1.5.67 1.5 1.5V20M4 20h16M9 8h6M9 12h6M9 16h6"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </span>
              <span className="map-marker-card">
                <strong>{lot.district}</strong>
                <span>
                  {occupancyRate}% | {formatCurrency(lot.hourlyPrice)}/hr
                </span>
                {isHighlighted && <em className="map-marker-badge">Önerilen · Park et →</em>}
              </span>
            </button>
          );
        })}

        <div className="map-legend">
          <span>
            <i className="bg-emerald-400" /> 0-49%
          </span>
          <span>
            <i className="bg-yellow-400" /> 50-79%
          </span>
          <span>
            <i className="bg-rose-400" /> 80%+
          </span>
        </div>
      </div>
    </section>
  );
}
