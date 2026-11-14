export type FlowStep =
  | "map"
  | "entry"
  | "parked"
  | "exit"
  | "payment"
  | "done";

export type OccupancyStatus = "available" | "busy" | "full";

export type UserRole = "user" | "admin";

export interface AuthUser {
  id: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  role: UserRole;
}

export interface ParkingLot {
  id: string;
  name: string;
  district: string;
  capacity: number;
  occupiedSpaces: number;
  hourlyPrice: number;
  mapPosition: {
    x: number;
    y: number;
  };
}

export interface PaymentResult {
  success: boolean;
  message: string;
}

export interface PaymentDetails {
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}
