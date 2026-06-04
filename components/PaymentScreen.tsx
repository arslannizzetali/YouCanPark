"use client";

import { FormEvent, useState } from "react";

import { formatCardNumber, processDemoPayment } from "@/lib/payment";
import { formatCurrency, formatDuration } from "@/lib/pricing";
import type { ParkingLot, PaymentResult } from "@/lib/types";

interface PaymentScreenProps {
  lot: ParkingLot;
  amount: number;
  durationMinutes: number;
  onComplete: () => void;
}

export default function PaymentScreen({
  lot,
  amount,
  durationMinutes,
  onComplete
}: PaymentScreenProps) {
  const [cardNumber, setCardNumber] = useState("4242 4242 4242 4242");
  const [cardholder, setCardholder] = useState("DEMO DRIVER");
  const [expiry, setExpiry] = useState("12/30");
  const [cvv, setCvv] = useState("123");
  const [result, setResult] = useState<PaymentResult | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(
      processDemoPayment({
        cardholderName: cardholder,
        cardNumber,
        expiryDate: expiry,
        cvv
      })
    );
  }

  if (result?.success) {
    return (
      <section className="payment-success flow-card">
        <div className="success-orbit">
          <div className="success-check">
            <svg
              aria-hidden="true"
              fill="none"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="m6 12 4 4 8-9"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
              />
            </svg>
          </div>
        </div>
        <p className="eyebrow">Transaction approved</p>
        <h2>Payment successful</h2>
        <p>You may now exit the parking lot</p>
        <div className="success-receipt">
          <span>
            <small>Paid</small>
            <strong>{formatCurrency(amount)}</strong>
          </span>
          <span>
            <small>Location</small>
            <strong>{lot.district}</strong>
          </span>
        </div>
        <button className="primary-button w-full sm:w-auto" onClick={onComplete} type="button">
          Exit Parking Lot
        </button>
      </section>
    );
  }

  return (
    <section className="payment-layout">
      <form className="payment-card flow-card" onSubmit={handleSubmit}>
        <div className="payment-brand">
          <div className="payment-brand-mark">
            <span />
            <span />
            <span />
          </div>
          <div>
            <strong>ParkEt Pay</strong>
            <small>Secure mobile payment</small>
          </div>
          <span className="secure-chip">256-bit secure</span>
        </div>

        <div className="payment-heading">
          <p className="eyebrow">Parking payment</p>
          <h2>Complete your exit payment</h2>
          <p>The Exit QR has been scanned. Review and pay the final fee.</p>
        </div>

        {result && !result.success && (
          <div className="error-banner" role="alert">
            <svg
              aria-hidden="true"
              fill="none"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 8v5m0 3.5v.01M10.3 4.4 3.6 16a2 2 0 0 0 1.73 3h13.34a2 2 0 0 0 1.73-3L13.7 4.4a2 2 0 0 0-3.4 0Z"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.8"
              />
            </svg>
            <span>
              <strong>Payment failed</strong>
              <small>{result.message}</small>
            </span>
          </div>
        )}

        <div className="form-field">
          <label htmlFor="cardholder">Cardholder name</label>
          <input
            id="cardholder"
            onChange={(event) => setCardholder(event.target.value.toUpperCase())}
            placeholder="FULL NAME"
            value={cardholder}
          />
        </div>
        <div className="form-field">
          <label htmlFor="card-number">Card number</label>
          <div className="card-number-field">
            <input
              autoComplete="cc-number"
              id="card-number"
              inputMode="numeric"
              onChange={(event) => setCardNumber(formatCardNumber(event.target.value))}
              placeholder="0000 0000 0000 0000"
              value={cardNumber}
            />
            <span className="mini-card-icon" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="form-field">
            <label htmlFor="expiry">Expiry date (MM/YY)</label>
            <input
              autoComplete="cc-exp"
              id="expiry"
              inputMode="numeric"
              maxLength={5}
              onChange={(event) => setExpiry(event.target.value)}
              placeholder="MM/YY"
              value={expiry}
            />
          </div>
          <div className="form-field">
            <label htmlFor="cvv">CVV</label>
            <input
              autoComplete="cc-csc"
              id="cvv"
              inputMode="numeric"
              maxLength={4}
              onChange={(event) =>
                setCvv(event.target.value.replace(/\D/g, ""))
              }
              placeholder="123 or 1234"
              value={cvv}
            />
          </div>
        </div>

        <div className="test-cards">
          Demo cards: <strong>4242 4242 4242 4242</strong> succeeds |{" "}
          <strong>4000 0000 0000 0002</strong> fails
        </div>

        <button className="primary-button w-full" type="submit">
          Pay {formatCurrency(amount)}
        </button>
      </form>

      <aside className="receipt-card">
        <div className="receipt-topline">
          <span>Final parking fee</span>
          <strong>{formatCurrency(amount)}</strong>
        </div>
        <div className="receipt-location">
          <span className="receipt-location-icon">P</span>
          <div>
            <strong>{lot.name}</strong>
            <small>{lot.district}, Istanbul</small>
          </div>
        </div>
        <dl className="receipt-details">
          <div>
            <dt>Duration</dt>
            <dd>{formatDuration(durationMinutes)}</dd>
          </div>
          <div>
            <dt>Hourly rate</dt>
            <dd>{formatCurrency(lot.hourlyPrice)}</dd>
          </div>
          <div>
            <dt>Billing</dt>
            <dd>Rounded up hourly</dd>
          </div>
          <div>
            <dt>Minimum charge</dt>
            <dd>1 hour</dd>
          </div>
        </dl>
        <div className="receipt-note">
          <span />
          Exit QR verified
        </div>
      </aside>
    </section>
  );
}
