/**
 * Shared parking fee rules. Used by the parking flow (client), the API and
 * the AI assistant tools (server), so every surface quotes the same price.
 *
 * Rule: every started hour is billed as a full hour, minimum one hour.
 */

export interface FeeEstimate {
  durationMinutes: number;
  billableHours: number;
  hourlyPrice: number;
  fee: number;
}

export function getBillableHours(durationMinutes: number): number {
  return Math.max(1, Math.ceil(Math.max(0, durationMinutes) / 60));
}

export function estimateParkingFee(
  hourlyPrice: number,
  durationMinutes: number
): FeeEstimate {
  const billableHours = getBillableHours(durationMinutes);
  return {
    durationMinutes,
    billableHours,
    hourlyPrice,
    fee: billableHours * hourlyPrice
  };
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
