import React from "react";

export default function Experience() {
  return (
    <section id="experience" className="alt reveal" aria-labelledby="exp-title">
      <h2 id="exp-title" className="section-title">Experience</h2>
      <div className="card timeline">
        <div className="t-item">
          <div className="t-dot" aria-hidden="true"></div>
          <div>
            <strong>Capgemini</strong>
            <div className="muted">Full Stack Developer — 2022—Present</div>
            <div className="muted">Built APIs, microservices, and production features for enterprise clients.</div>
          </div>
        </div>

        <div className="t-item">
          <div className="t-dot" aria-hidden="true"></div>
          <div>
            <strong>Codeyoung</strong>
            <div className="muted">Instructor — 2024—Present</div>
            <div className="muted">Hands-on full-stack courses and mentorship.</div>
          </div>
        </div>

        <div className="t-item">
          <div className="t-dot" aria-hidden="true"></div>
          <div>
            <strong>Superprof</strong>
            <div className="muted">Online Tutor — 2024—Present</div>
            <div className="muted">1:1 coaching and project guidance.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
