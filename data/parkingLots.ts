import type { ParkingLot } from "@/lib/types";

export const initialParkingLots: ParkingLot[] = [
  {
    id: "kadikoy-pier",
    name: "Kadikoy Pier Parking",
    district: "Kadikoy",
    capacity: 220,
    occupiedSpaces: 92,
    hourlyPrice: 90,
    mapPosition: { x: 75, y: 70 }
  },
  {
    id: "besiktas-square",
    name: "Besiktas Square Parking",
    district: "Besiktas",
    capacity: 160,
    occupiedSpaces: 103,
    hourlyPrice: 110,
    mapPosition: { x: 48, y: 42 }
  },
  {
    id: "sisli-metro",
    name: "Sisli Metro Parking",
    district: "Sisli",
    capacity: 310,
    occupiedSpaces: 273,
    hourlyPrice: 125,
    mapPosition: { x: 42, y: 20 }
  }
];
