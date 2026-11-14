import type { ParkingLot as DbParkingLot } from "@/app/generated/prisma/client";
import type { ParkingLot } from "@/lib/types";

export function toParkingLot(lot: DbParkingLot): ParkingLot {
  return {
    id: lot.id,
    name: lot.name,
    district: lot.district,
    capacity: lot.capacity,
    occupiedSpaces: lot.occupiedSpaces,
    hourlyPrice: lot.hourlyPrice,
    mapPosition: { x: lot.mapX, y: lot.mapY }
  };
}
