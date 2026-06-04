import { formatCurrency } from "@/lib/pricing";
import type { ParkingLot } from "@/lib/types";

interface AdminPricePanelProps {
  lot: ParkingLot;
  onPriceChange: (lotId: string, price: number) => void;
}

export default function AdminPricePanel({
  lot,
  onPriceChange
}: AdminPricePanelProps) {
  return (
    <section className="admin-card">
      <div className="admin-icon">
        <svg
          aria-hidden="true"
          fill="none"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.04 1.56V21h-4v-.08a1.7 1.7 0 0 0-1.04-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15 1.7 1.7 0 0 0 3.08 14H3v-4h.08A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 8.96 4 1.7 1.7 0 0 0 10 2.44V2h4v.44A1.7 1.7 0 0 0 15.04 4a1.7 1.7 0 0 0 1.87-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9 1.7 1.7 0 0 0 20.92 10H21v4h-.08A1.7 1.7 0 0 0 19.4 15Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.4"
          />
        </svg>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="eyebrow">Admin controls</p>
            <h3 className="mt-1 truncate font-semibold text-white">
              Hourly price
            </h3>
          </div>
          <span className="admin-current">{formatCurrency(lot.hourlyPrice)}</span>
        </div>
        <label className="price-control">
          <span>TRY / hour</span>
          <input
            aria-label={`Hourly price for ${lot.name}`}
            min="1"
            onChange={(event) =>
              onPriceChange(lot.id, Math.max(1, Number(event.target.value)))
            }
            step="5"
            type="number"
            value={lot.hourlyPrice}
          />
        </label>
        <p className="mt-3 text-xs leading-5 text-slate-400">
          The fee uses this live admin-defined rate when the Exit QR is scanned.
        </p>
      </div>
    </section>
  );
}
