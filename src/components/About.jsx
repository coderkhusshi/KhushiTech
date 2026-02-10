import React from "react";

export default function About() {
  return (
    <section id="about" className="alt reveal" aria-labelledby="about-title">
      <h2 id="about-title" className="section-title">About</h2>
      <p className="section-sub muted" style={{ maxWidth: "84ch", margin: "8px auto 20px" }}>
        Delivering secure, scalable full-stack applications and teaching developers to ship real projects. I combine engineering rigor with practical mentorship.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, alignItems: "center" }}>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>My approach</h3>
          <p style={{ fontSize: "var(--reading-size)", lineHeight: 1.8 }}>
            I design and deliver full-stack applications focused on performance, security and maintainability. I’ve shipped 100+ APIs, implemented OAuth2 flows, and optimized database performance. As an instructor I emphasize building production-ready projects you can show clients or employers.
          </p>

          <h4 style={{ marginTop: 12 }}>Highlights</h4>
          <ul className="muted" style={{ lineHeight: 1.7 }}>
            <li>Capgemini (2022—Present): Full Stack Developer</li>
            <li>Instructor (Codeyoung) — project-focused classes</li>
            <li>Online Tutor (Superprof) — 1:1 coaching</li>
            <li>Certifications: Azure • Google Cloud • Microservices</li>
          </ul>
        </div>

        <div className="card" style={{ textAlign: "center" }}>
          <img src="/Media/profilepic.png" alt="Khushi" style={{ width: 140, height: 140, borderRadius: 12, margin: "0 auto 12px" }} loading="lazy" />
          <h4 style={{ margin: "6px 0" }}>Teaching style</h4>
          <p className="muted" style={{ lineHeight: 1.6 }}>
            Project-first, outcome-driven. Short focused sessions with hands-on tasks, real deployments, and code reviews.
          </p>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 12 }}>
            <div className="chip">1:1 Mentorship</div>
            <div className="chip">Project Reviews</div>
            <div className="chip">Interview Prep</div>
          </div>
        </div>
      </div>
    </section>
  );
}
