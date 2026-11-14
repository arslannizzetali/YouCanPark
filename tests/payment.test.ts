import { describe, expect, it } from "vitest";
import { formatCardNumber, processDemoPayment } from "@/lib/payment";

const valid = {
  cardholderName: "Test User",
  cardNumber: "4242 4242 4242 4242",
  expiryDate: "12/29",
  cvv: "123"
};

describe("processDemoPayment", () => {
  it("accepts the success test card", () => {
    expect(processDemoPayment(valid).success).toBe(true);
  });

  it("declines the failure test card", () => {
    const result = processDemoPayment({ ...valid, cardNumber: "4000 0000 0000 0002" });
    expect(result).toEqual({ success: false, message: "Payment declined. Try another card." });
  });

  it.each([
    ["missing name", { cardholderName: "  " }],
    ["short card number", { cardNumber: "4242 4242" }],
    ["bad expiry format", { expiryDate: "1/29" }],
    ["invalid month", { expiryDate: "13/29" }],
    ["bad CVV", { cvv: "12" }]
  ])("rejects %s", (_label, override) => {
    expect(processDemoPayment({ ...valid, ...override }).success).toBe(false);
  });
});

describe("formatCardNumber", () => {
  it("groups digits in fours and caps at 16 digits", () => {
    expect(formatCardNumber("42424242424242429999")).toBe("4242 4242 4242 4242");
    expect(formatCardNumber("4242-42")).toBe("4242 42");
  });
});
