import {
  formatCurrency,
  getOccupancyRate,
  getOccupancyStatus
} from "@/lib/pricing";
import type { ParkingLot } from "@/lib/types";

interface ParkingLotCardProps {
  lot: ParkingLot;
  isSelected: boolean;
  onSelect: (lotId: string) => void;
}

const statusCopy = {
  available: "Available",
  busy: "Filling up",
  full: "Nearly full"
};

export default function ParkingLotCard({
  lot,
  isSelected,
  onSelect
}: ParkingLotCardProps) {
  const occupancyRate = getOccupancyRate(lot);
  const status = getOccupancyStatus(occupancyRate);
  const availableSpaces = lot.capacity - lot.occupiedSpaces;

  return (
    <button
      aria-pressed={isSelected}
      className={`parking-card ${isSelected ? "parking-card-selected" : ""}`}
      onClick={() => onSelect(lot.id)}
      type="button"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 text-left">
          <div className="mb-1 flex items-center gap-2">
            <span className={`status-dot status-${status}`} />
            <span className="status-label">{statusCopy[status]}</span>
          </div>
          <h3 className="truncate text-base font-semibold text-white">
            {lot.name}
          </h3>
          <p className="mt-1 text-xs text-slate-400">{lot.district}, Istanbul</p>
        </div>
        <div className="price-pill">
          <strong>{formatCurrency(lot.hourlyPrice)}</strong>
          <span>/ hour</span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 text-left">
        <div>
          <span className="metric-label">Occupancy</span>
          <strong className="metric-value">{occupancyRate}%</strong>
        </div>
        <div>
          <span className="metric-label">Available</span>
          <strong className="metric-value">{availableSpaces}</strong>
        </div>
        <div>
          <span className="metric-label">Capacity</span>
          <strong className="metric-value">{lot.capacity}</strong>
        </div>
      </div>

      <div className="occupancy-track mt-4">
        <div
          className={`occupancy-fill occupancy-${status}`}
          style={{ width: `${occupancyRate}%` }}
        />
      </div>
    </button>
  );
}
