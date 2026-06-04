import type { PaymentDetails, PaymentResult } from "@/lib/types";

export function sanitizeCardNumber(cardNumber: string): string {
  return cardNumber.replace(/\D/g, "");
}

export function formatCardNumber(cardNumber: string): string {
  return sanitizeCardNumber(cardNumber)
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");
}

export function processDemoPayment({
  cardholderName,
  cardNumber,
  expiryDate,
  cvv
}: PaymentDetails): PaymentResult {
  const cleanCardNumber = sanitizeCardNumber(cardNumber);
  const cleanCvv = cvv.replace(/\s/g, "");

  if (!cardholderName.trim()) {
    return {
      success: false,
      message: "Enter the cardholder name."
    };
  }

  if (cleanCardNumber.length !== 16) {
    return {
      success: false,
      message: "Enter a valid 16-digit card number."
    };
  }

  if (!expiryDate.trim()) {
    return {
      success: false,
      message: "Enter the expiry date."
    };
  }

  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryDate)) {
    return {
      success: false,
      message: "Enter the expiry date in MM/YY format."
    };
  }

  if (!/^\d{3,4}$/.test(cleanCvv)) {
    return {
      success: false,
      message: "Enter a valid 3 or 4-digit CVV."
    };
  }

  if (cleanCardNumber === "4000000000000002") {
    return {
      success: false,
      message: "Payment declined. Try another card."
    };
  }

  return {
    success: true,
    message: "Payment successful"
  };
}
