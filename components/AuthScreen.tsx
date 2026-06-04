"use client";

import { FormEvent, useState } from "react";

import type { AuthUser, UserRole } from "@/lib/types";

interface AuthScreenProps {
  onAuthenticate: (user: AuthUser) => void;
}

type AuthMode = "signup" | "login";

export default function AuthScreen({ onAuthenticate }: AuthScreenProps) {
  const [mode, setMode] = useState<AuthMode>("signup");
  const [role, setRole] = useState<UserRole>("user");
  const [fullName, setFullName] = useState("Demo Driver");
  const [phoneNumber, setPhoneNumber] = useState("+90 555 010 2026");
  const [email, setEmail] = useState("demo@parketapp.local");
  const [password, setPassword] = useState("parketdemo");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onAuthenticate({ fullName, phoneNumber, email, role });
  }

  return (
    <section className="auth-layout">
      <div className="auth-promo">
        <div className="auth-promo-mark">P</div>
        <p className="eyebrow">QR-based smart parking</p>
        <h1>Enter, park, and pay with one connected flow.</h1>
        <p>
          Choose your demo role to explore the driver experience or manage the
          Istanbul parking network. No reservations are created.
        </p>

        <div className="auth-feature-list">
          <span>
            <i>01</i>
            Parking starts only after the Entry QR scan
          </span>
          <span>
            <i>02</i>
            Live occupancy and admin-defined hourly pricing
          </span>
          <span>
            <i>03</i>
            Payment is calculated only after the Exit QR scan
          </span>
        </div>
      </div>

      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
          <button
            aria-selected={mode === "signup"}
            className={mode === "signup" ? "auth-tab-active" : ""}
            onClick={() => setMode("signup")}
            role="tab"
            type="button"
          >
            Sign Up
          </button>
          <button
            aria-selected={mode === "login"}
            className={mode === "login" ? "auth-tab-active" : ""}
            onClick={() => setMode("login")}
            role="tab"
            type="button"
          >
            Login
          </button>
        </div>

        <div className="auth-heading">
          <p className="eyebrow">Local demo access</p>
          <h2>{mode === "signup" ? "Create your demo account" : "Welcome back"}</h2>
          <p>All information stays in local React state for this demo.</p>
        </div>

        <fieldset className="role-selector">
          <legend>Select role</legend>
          <button
            aria-pressed={role === "user"}
            className={role === "user" ? "role-option-active" : ""}
            onClick={() => setRole("user")}
            type="button"
          >
            <span className="role-option-icon">
              <svg
                aria-hidden="true"
                fill="none"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm7 8a7 7 0 0 0-14 0"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="1.8"
                />
              </svg>
            </span>
            <span>
              <strong>User</strong>
              <small>Use the QR parking flow</small>
            </span>
          </button>
          <button
            aria-pressed={role === "admin"}
            className={role === "admin" ? "role-option-active" : ""}
            onClick={() => setRole("admin")}
            type="button"
          >
            <span className="role-option-icon">
              <svg
                aria-hidden="true"
                fill="none"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 3 5 6v5c0 4.6 2.95 8.65 7 10 4.05-1.35 7-5.4 7-10V6l-7-3Zm-3 9 2 2 4-5"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                />
              </svg>
            </span>
            <span>
              <strong>Admin</strong>
              <small>Manage price and occupancy</small>
            </span>
          </button>
        </fieldset>

        <div className="form-field">
          <label htmlFor="auth-full-name">Full name</label>
          <input
            id="auth-full-name"
            onChange={(event) => setFullName(event.target.value)}
            placeholder="Full name"
            required
            value={fullName}
          />
        </div>
        <div className="form-field">
          <label htmlFor="auth-phone">Phone number</label>
          <input
            id="auth-phone"
            onChange={(event) => setPhoneNumber(event.target.value)}
            placeholder="+90 555 000 0000"
            required
            type="tel"
            value={phoneNumber}
          />
        </div>
        <div className="form-field">
          <label htmlFor="auth-email">Email</label>
          <input
            id="auth-email"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@example.com"
            required
            type="email"
            value={email}
          />
        </div>
        <div className="form-field">
          <label htmlFor="auth-password">Password</label>
          <input
            id="auth-password"
            minLength={6}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Minimum 6 characters"
            required
            type="password"
            value={password}
          />
        </div>

        <button className="primary-button w-full" type="submit">
          {mode === "signup" ? "Create Demo Account" : "Login to Demo"}
        </button>
      </form>
    </section>
  );
}
