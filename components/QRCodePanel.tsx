import type { ParkingLot } from "@/lib/types";

interface QRCodePanelProps {
  mode: "entry" | "exit";
  lot: ParkingLot;
  onScan: () => void;
  onBack: () => void;
}

function isFinderCell(row: number, column: number, size: number): boolean {
  const inTopLeft = row < 5 && column < 5;
  const inTopRight = row < 5 && column >= size - 5;
  const inBottomLeft = row >= size - 5 && column < 5;

  if (!inTopLeft && !inTopRight && !inBottomLeft) {
    return false;
  }

  const localRow = row < 5 ? row : row - (size - 5);
  const localColumn = column < 5 ? column : column - (size - 5);
  const isOuter =
    localRow === 0 || localRow === 4 || localColumn === 0 || localColumn === 4;
  const isCenter = localRow >= 2 && localRow <= 2 && localColumn >= 2 && localColumn <= 2;

  return isOuter || isCenter;
}

export default function QRCodePanel({
  mode,
  lot,
  onScan,
  onBack
}: QRCodePanelProps) {
  const size = 17;
  const isEntry = mode === "entry";

  return (
    <section className="flow-card qr-stage">
      <div className="qr-stage-copy">
        <div className="icon-badge">
          <svg
            aria-hidden="true"
            fill="none"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 9V6a2 2 0 0 1 2-2h3M15 4h3a2 2 0 0 1 2 2v3M20 15v3a2 2 0 0 1-2 2h-3M9 20H6a2 2 0 0 1-2-2v-3M8 8h3v3H8V8Zm5 5h3v3h-3v-3Z"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
          </svg>
        </div>
        <p className="eyebrow">{isEntry ? "Start session" : "End session"}</p>
        <h2>{isEntry ? "Scan the entry QR" : "Scan the exit QR"}</h2>
        <p className="flow-description">
          {isEntry
            ? "Your parking session starts only after this entry code is scanned."
            : "Scanning the exit code freezes your duration and calculates the final fee."}
        </p>

        <div className="lot-summary">
          <span>
            <small>Parking location</small>
            <strong>{lot.name}</strong>
          </span>
          <span>
            <small>Gate</small>
            <strong>{isEntry ? "Entry A" : "Exit B"}</strong>
          </span>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button className="primary-button flex-1" onClick={onScan} type="button">
            <svg
              aria-hidden="true"
              fill="none"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4 8V6a2 2 0 0 1 2-2h2m8 0h2a2 2 0 0 1 2 2v2m0 8v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M7 12h10"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
            </svg>
            {isEntry ? "Scan Entry QR" : "Scan Exit QR"}
          </button>
          <button className="secondary-button" onClick={onBack} type="button">
            Back
          </button>
        </div>
      </div>

      <div className="qr-visual-wrap">
        <div className="qr-beam" />
        <div
          aria-label="Simulated QR code"
          className="qr-grid"
          role="img"
          style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}
        >
          {Array.from({ length: size * size }, (_, index) => {
            const row = Math.floor(index / size);
            const column = index % size;
            const isDark =
              isFinderCell(row, column, size) ||
              ((row * 3 + column * 5 + (isEntry ? 2 : 7)) % 7 < 3 &&
                row > 5 &&
                column > 5);

            return (
              <span className={isDark ? "qr-cell-dark" : ""} key={index} />
            );
          })}
        </div>
        <div className="qr-caption">
          <span className="pulse-dot" />
          Camera simulation ready
        </div>
      </div>
    </section>
  );
}
