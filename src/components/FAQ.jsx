import React, { useState } from "react";

export default function FAQ() {
  const initialFaqs = [
    { q: "What's included in the free demo?", a: "The first demo is free and lasts 30 minutes. We discuss your goals and I show a quick project plan." },
    { q: "How do payments work?", a: "Yes — I accept international payments via Stripe/PayPal. For projects I take a deposit and then milestone payments." },
    { q: "What are your timings?", a: "I work on weekdays evenings and weekends by appointment. Times shown are IST (UTC+5:30)." }
  ];
  const [filter, setFilter] = useState("");
  const [openIndex, setOpenIndex] = useState(null);

  const visibleFaqs = initialFaqs.filter(f => (f.q + " " + f.a).toLowerCase().includes(filter.toLowerCase()));

  return (
    <section id="faq" className="alt reveal" aria-labelledby="faq-title">
      <h2 id="faq-title" className="section-title">FAQ</h2>
      <p className="section-sub muted">Common questions about demos, payments and availability.</p>

      <div className="card faq">
        <div className="faq-search" style={{ display: "flex", gap: 8 }}>
          <input id="faqSearch" type="search" placeholder="Search FAQs..." value={filter} onChange={(e) => setFilter(e.target.value)} style={{ flex: 1, padding: 10, borderRadius: 10, border: "1px solid rgba(255,255,255,0.03)", background: "#0b1220", color: "var(--text)" }} />
          <button className="btn ghost" id="clearFaq" onClick={() => setFilter("")}>Clear</button>
        </div>

        {visibleFaqs.map((f, idx) => (
          <React.Fragment key={idx}>
            <div className={`q ${openIndex === idx ? "open" : ""}`} onClick={() => setOpenIndex(openIndex === idx ? null : idx)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", padding: "12px 0" }}>
              <span>{f.q}</span>
              <span>{openIndex === idx ? "−" : "+"}</span>
            </div>
            <div className="a" style={{ display: openIndex === idx ? "block" : "none", paddingBottom: 12 }}>{f.a}</div>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
