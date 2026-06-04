import {
  formatCurrency,
  getOccupancyRate,
  getOccupancyStatus
} from "@/lib/pricing";
import type { ParkingLot } from "@/lib/types";

interface AdminDashboardProps {
  adminName: string;
  lots: ParkingLot[];
  onOccupiedSpacesChange: (lotId: string, occupiedSpaces: number) => void;
  onPriceChange: (lotId: string, price: number) => void;
}

const statusLabels = {
  available: "Available",
  busy: "Filling up",
  full: "Nearly full"
};

export default function AdminDashboard({
  adminName,
  lots,
  onOccupiedSpacesChange,
  onPriceChange
}: AdminDashboardProps) {
  const totalCapacity = lots.reduce((sum, lot) => sum + lot.capacity, 0);
  const totalOccupied = lots.reduce((sum, lot) => sum + lot.occupiedSpaces, 0);
  const networkOccupancy = Math.round((totalOccupied / totalCapacity) * 100);

  return (
    <section className="admin-dashboard">
      <div className="admin-dashboard-hero">
        <div>
          <p className="eyebrow">Admin control center</p>
          <h1>Welcome, {adminName}.</h1>
          <p>
            Manage live hourly prices and occupied slot counts across the
            Istanbul parking network. Reservations are not supported.
          </p>
        </div>
        <div className="admin-shield">
          <svg
            aria-hidden="true"
            fill="none"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 3 5 6v5c0 4.6 2.95 8.65 7 10 4.05-1.35 7-5.4 7-10V6l-7-3Zm-3 9 2 2 4-5"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
          </svg>
        </div>
      </div>

      <div className="admin-stat-grid">
        <article>
          <span>Parking locations</span>
          <strong>{lots.length}</strong>
          <small>All locations online</small>
        </article>
        <article>
          <span>Total capacity</span>
          <strong>{totalCapacity}</strong>
          <small>Slots across Istanbul</small>
        </article>
        <article>
          <span>Occupied slots</span>
          <strong>{totalOccupied}</strong>
          <small>{totalCapacity - totalOccupied} slots available</small>
        </article>
        <article>
          <span>Network occupancy</span>
          <strong>{networkOccupancy}%</strong>
          <small>Calculated from live counts</small>
        </article>
      </div>

      <div className="section-heading">
        <div>
          <p className="eyebrow">Parking lot management</p>
          <h2>Live location controls</h2>
        </div>
        <span>Local state updates</span>
      </div>

      <div className="admin-lot-grid">
        {lots.map((lot) => {
          const occupancyRate = getOccupancyRate(lot);
          const status = getOccupancyStatus(occupancyRate);

          return (
            <article className="admin-lot-card" key={lot.id}>
              <div className="admin-lot-heading">
                <div>
                  <span className={`admin-status status-${status}`}>
                    <i />
                    {statusLabels[status]}
                  </span>
                  <h3>{lot.name}</h3>
                  <p>{lot.district}, Istanbul</p>
                </div>
                <div className="admin-occupancy-ring">
                  <strong>{occupancyRate}%</strong>
                  <span>occupied</span>
                </div>
              </div>

              <div className="occupancy-track">
                <div
                  className={`occupancy-fill occupancy-${status}`}
                  style={{ width: `${occupancyRate}%` }}
                />
              </div>

              <div className="admin-lot-fields">
                <label>
                  <span>Hourly price</span>
                  <div>
                    <small>TRY</small>
                    <input
                      aria-label={`Hourly price for ${lot.name}`}
                      min="1"
                      onChange={(event) =>
                        onPriceChange(
                          lot.id,
                          Math.max(1, Number(event.target.value))
                        )
                      }
                      step="5"
                      type="number"
                      value={lot.hourlyPrice}
                    />
                  </div>
                </label>
                <label>
                  <span>Occupied slots</span>
                  <div>
                    <small>MAX {lot.capacity}</small>
                    <input
                      aria-label={`Occupied slots for ${lot.name}`}
                      max={lot.capacity}
                      min="0"
                      onChange={(event) =>
                        onOccupiedSpacesChange(
                          lot.id,
                          Number(event.target.value)
                        )
                      }
                      type="number"
                      value={lot.occupiedSpaces}
                    />
                  </div>
                </label>
              </div>

              <div className="admin-lot-footer">
                <span>
                  <small>Current rate</small>
                  <strong>{formatCurrency(lot.hourlyPrice)}/hr</strong>
                </span>
                <span>
                  <small>Available slots</small>
                  <strong>{lot.capacity - lot.occupiedSpaces}</strong>
                </span>
                <span>
                  <small>Total capacity</small>
                  <strong>{lot.capacity}</strong>
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
