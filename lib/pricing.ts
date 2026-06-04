import type { OccupancyStatus, ParkingLot } from "@/lib/types";

export function getOccupancyRate(lot: ParkingLot): number {
  return Math.round((lot.occupiedSpaces / lot.capacity) * 100);
}

export function getOccupancyStatus(rate: number): OccupancyStatus {
  if (rate >= 80) {
    return "full";
  }

  if (rate >= 50) {
    return "busy";
  }

  return "available";
}

export function getDurationMinutes(
  entryTime: Date,
  exitTime: Date,
  simulatedMinutes = 0
): number {
  const elapsedMinutes = Math.ceil(
    Math.max(0, exitTime.getTime() - entryTime.getTime()) / 60_000
  );

  return Math.max(1, elapsedMinutes + simulatedMinutes);
}

export function calculateParkingFee(
  durationMinutes: number,
  hourlyPrice: number
): number {
  const billableHours = Math.max(1, Math.ceil(durationMinutes / 60));
  return billableHours * hourlyPrice;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "TRY",
    minimumFractionDigits: 0
  }).format(amount);
}

export function formatDuration(durationMinutes: number): string {
  const hours = Math.floor(durationMinutes / 60);
  const minutes = durationMinutes % 60;

  if (hours === 0) {
    return `${minutes} min`;
  }

  return `${hours} hr ${minutes} min`;
}
