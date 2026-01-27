import React from "react";
import { useSettings } from "../contexts/SettingsContext";

/**
 * FINAL FIXED PRICES
 * These are FINAL VALUES.
 * NO conversion is done in code.
 */
const PRICES = {
  session: {
    USD: 12,
    INR: 999,
    EUR: 11,
  },
  projectBasic: {
    USD: 150,
    INR: 12499,
    EUR: 137,
  },
  projectStandard: {
    USD: 300,
    INR: 24999,
    EUR: 275,
  },
};

/**
 * FORMAT ONLY (NO CONVERSION)
 */
function formatCurrency(amount, currency) {
  if (typeof amount !== "number") return "";

  const locale = currency === "INR" ? "en-IN" : "en-US";

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function Pricing() {
  const { state, setCurrency } = useSettings();
  const currency = state.currency || "USD";

  return (
    <section id="pricing" className="reveal">
      <h2 className="section-title">Pricing</h2>

      {/* Currency selector */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 10,
          marginBottom: 20,
        }}
      >
        <span className="muted">Currency</span>
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
        >
          <option value="USD">$ USD</option>
          <option value="INR">₹ INR</option>
          <option value="EUR">€ EUR</option>
        </select>
      </div>

      <div className="pricing-grid">
        {/* Class */}
        <div className="price-card card">
          <div className="ribbon">Free Demo</div>
          <h4>Class — Per Session</h4>
          <div className="price">
            {formatCurrency(PRICES.session[currency], currency)}
          </div>
          <p className="muted">
            One-on-one or group sessions. First demo free.
          </p>
        </div>

        {/* Project Basic */}
        <div className="price-card card">
          <h4>Project — Basic</h4>
          <div className="price">
            {formatCurrency(PRICES.projectBasic[currency], currency)}
          </div>
          <p className="muted">
            Small brochure site or landing page. 1–2 week timeline.
          </p>
        </div>

        {/* Project Premium */}
        <div className="price-card card">
          <h4>Project — Standard / Premium</h4>
          <div className="price">
            {formatCurrency(
              PRICES.projectStandard[currency],
              currency
            )}
          </div>
          <p className="muted">
            Enterprise-grade apps, APIs, and integrations.
          </p>
        </div>
      </div>
    </section>
  );
}
