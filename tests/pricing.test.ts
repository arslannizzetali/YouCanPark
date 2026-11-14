import { describe, expect, it } from "vitest";
import { estimateParkingFee, getBillableHours, getDurationMinutes } from "@/lib/parking";
import { formatDuration, getOccupancyRate, getOccupancyStatus } from "@/lib/pricing";
import type { ParkingLot } from "@/lib/types";

describe("estimateParkingFee", () => {
  it("charges a minimum of one hour", () => {
    expect(estimateParkingFee(40, 1).fee).toBe(40);
    expect(estimateParkingFee(40, 0).fee).toBe(40);
  });

  it("rounds every started hour up", () => {
    expect(estimateParkingFee(40, 60).fee).toBe(40);
    expect(estimateParkingFee(40, 61).fee).toBe(80);
    expect(estimateParkingFee(40, 150).fee).toBe(120);
  });

  it("uses the hourly price passed in at exit time", () => {
    // Admin price changes apply at the Exit QR scan: the fee is computed from
    // whatever price is current then, not the price at entry.
    expect(estimateParkingFee(50, 90).fee).toBe(100);
  });
});

describe("getDurationMinutes", () => {
  const entry = new Date("2026-01-01T10:00:00Z");

  it("counts elapsed minutes, rounded up, and adds simulated time", () => {
    expect(getDurationMinutes(entry, new Date("2026-01-01T10:10:30Z"))).toBe(11);
    expect(getDurationMinutes(entry, new Date("2026-01-01T10:10:00Z"), 30)).toBe(40);
  });

  it("never returns less than one minute, even if the clock goes backwards", () => {
    expect(getDurationMinutes(entry, entry)).toBe(1);
    expect(getDurationMinutes(entry, new Date("2026-01-01T09:00:00Z"))).toBe(1);
  });
});

describe("occupancy", () => {
  const lot = (occupiedSpaces: number): ParkingLot => ({
    id: "test",
    name: "Test",
    district: "Kadıköy",
    capacity: 200,
    occupiedSpaces,
    hourlyPrice: 40,
    mapPosition: { x: 0, y: 0 }
  });

  it("maps occupancy rate to available / busy / full thresholds", () => {
    expect(getOccupancyStatus(getOccupancyRate(lot(98)))).toBe("available");
    expect(getOccupancyStatus(getOccupancyRate(lot(100)))).toBe("busy");
    expect(getOccupancyStatus(getOccupancyRate(lot(157)))).toBe("busy");
    expect(getOccupancyStatus(getOccupancyRate(lot(160)))).toBe("full");
  });
});

describe("formatDuration", () => {
  it("formats minutes and hours", () => {
    expect(formatDuration(45)).toBe("45 min");
    expect(formatDuration(125)).toBe("2 hr 5 min");
  });
});

describe("getBillableHours", () => {
  it("bills every started hour, minimum one", () => {
    expect(getBillableHours(0)).toBe(1);
    expect(getBillableHours(60)).toBe(1);
    expect(getBillableHours(61)).toBe(2);
    expect(estimateParkingFee(125, 150)).toEqual({
      durationMinutes: 150,
      billableHours: 3,
      hourlyPrice: 125,
      fee: 375
    });
  });
});
