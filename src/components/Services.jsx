import React from "react";

export default function Services() {
  return (
    <section id="services" className="reveal" aria-labelledby="services-title">
      <h2 id="services-title" className="section-title">Services</h2>
      <p className="section-sub muted">Services for startups, learners and companies — from development to mentorship.</p>

      <div className="pricing-grid reveal" style={{ gap: 18 }}>
        <div className="price-card card">
          <h4>🎓 Mentorship & Classes</h4>
          <p className="muted" style={{ lineHeight: 1.6 }}>Project-based learning, interview prep, and 1:1 mentorship. Short practice assignments and code review.</p>
         <div style={{ marginTop: 12 }}><strong>From $12 / session</strong></div>
<div style={{ marginTop: 10 }}>
  <a className="btn primary" href="#book">View booking options</a>
</div>

        </div>

        <div className="price-card card">
          <h4>💻 Freelance Projects</h4>
          <p className="muted" style={{ lineHeight: 1.6 }}>Full-stack apps, APIs, payment integration & cloud deployments.</p>
          <div style={{ marginTop: 12 }}><strong>From $150</strong></div>
          <div style={{ marginTop: 10 }}><a className="btn ghost" href="#contact">Request Quote</a></div>
        </div>

        <div className="price-card card">
          <h4>🏢 Enterprise / Team Training</h4>
          <p className="muted" style={{ lineHeight: 1.6 }}>Custom upskilling programs and bootcamps for teams.</p>
          <div style={{ marginTop: 12 }}><strong>Custom pricing</strong></div>
          <div style={{ marginTop: 10 }}><a className="btn ghost" href="#contact">Get in touch</a></div>
        </div>
      </div>
    </section>
  );
}
