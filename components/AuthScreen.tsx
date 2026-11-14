"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type AuthMode = "signup" | "login";

export default function AuthScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("demo@parketapp.local");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          mode === "signup" ? { fullName, phoneNumber, email, password } : { email, password }
        )
      });
      const data = (await response.json().catch(() => ({}))) as {
        role?: string;
        error?: string;
      };

      if (!response.ok) {
        setError(data.error ?? "Something went wrong. Try again.");
        return;
      }

      router.replace(data.role === "admin" ? "/admin" : "/map");
      router.refresh();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="auth-layout">
      <div className="auth-promo">
        <div className="auth-promo-mark">P</div>
        <p className="eyebrow">QR-based smart parking</p>
        <h1>Enter, park, and pay with one connected flow.</h1>
        <p>
          Sign in as a driver to find parking, or with the seeded admin account to manage the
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
          <p className="eyebrow">Demo access</p>
          <h2>{mode === "signup" ? "Create your driver account" : "Welcome back"}</h2>
          <p>
            Demo accounts: demo@parketapp.local and admin@parketapp.local (passwords in
            prisma/seed.ts).
          </p>
        </div>

        {mode === "signup" && (
          <>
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
          </>
        )}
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

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        <button className="primary-button w-full" disabled={isSubmitting} type="submit">
          {mode === "signup" ? "Create Account" : "Login"}
        </button>
      </form>
    </section>
  );
}
