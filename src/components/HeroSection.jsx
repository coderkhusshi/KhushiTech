import React, { useEffect, useRef } from "react";
import useIntersection from "../hooks/useIntersection";
import useCounter from "../hooks/useCounter";

export default function HeroSection() {
  const ref = useRef(null);
  const visible = useIntersection(ref, { threshold: 0.3 });
  const apiCount = useCounter(visible ? 100 : 0, 1400);
  const studentsCount = useCounter(visible ? 50 : 0, 1400);
  const projectsCount = useCounter(visible ? 15 : 0, 1400);

  useEffect(() => {
    const el = document.getElementById("localTimeNote");
    if (el) el.textContent = "";
  }, []);

  return (
    <section className="hero-wrap reveal" ref={ref} aria-labelledby="hero-heading">
     
      <section className="hero">
        <div>
          <div className="eyebrow">Java Full Stack • Instructor • Mentor</div>
          <h1 id="hero-heading">I build production-ready Java applications & train developers to ship them.</h1>
          <p className="lead">3+ years at Capgemini. Expert in Java, Spring Boot, React/Angular, PostgreSQL, API design and cloud deployments. Hands-on, project-based teaching and real-world production experience.</p>

          <div style={{display:'flex',gap:10,alignItems:'center',flexWrap:'wrap'}}>
            <div className="actions" role="group">
              <a className="btn primary" href="#book" aria-label="Book Demo CTA">✨ Book Free Demo</a>
              <a className="btn ghost" href="#projects" aria-label="View Projects">View Projects</a>
            </div>

            <div style={{marginLeft:12}}>
              <div style={{fontSize:13,color:'var(--muted)'}}>Response time</div>
              <div style={{fontWeight:700}}>I usually reply within <span style={{color:'var(--accent)'}}>12–24 hours</span>.</div>
              <div className="muted small">Available daily <strong>3 AM — 12 AM IST</strong> (mostly).</div>
              <div id="localTimeNote" className="muted small"></div>
            </div>
          </div>

          <div style={{marginTop:18}} className="counter-grid">
            <div style={{textAlign:'center',padding:10}}>
              <div style={{fontSize:20,fontWeight:800}} className="counter">{apiCount}</div>
              <div className="muted small">APIs shipped</div>
            </div>
            <div style={{textAlign:'center',padding:10}}>
              <div style={{fontSize:20,fontWeight:800}} className="counter">{studentsCount}</div>
              <div className="muted small">Students mentored</div>
            </div>
            <div style={{textAlign:'center',padding:10}}>
              <div style={{fontSize:20,fontWeight:800}} className="counter">{projectsCount}</div>
              <div className="muted small">Projects delivered</div>
            </div>
          </div>
        </div>

        <aside className="profile">
          <img src="/Media/profilepic.png" alt="pict" loading="lazy" />
          <h3>Khushi Kumari</h3>
          <p className="muted">Java Full Stack Developer & Instructor</p>
          <div className="skills" aria-hidden="false">
            <span className="chip">Java</span>
            <span className="chip">Spring Boot</span>
            <span className="chip">React</span>
            <span className="chip">Angular</span>
            <span className="chip">PostgreSQL</span>
          </div>

                  <div style={{ marginTop: 12, display: "flex", gap: 8, justifyContent: "center" }}>
            <a
              className="social"
              href="https://www.linkedin.com/in/khushi-kumari-481a3b1a4/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a
              className="social"
              href="https://github.com/coderkhusshi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <i className="fab fa-github"></i>
            </a>
            <a
              className="social"
              href="https://youtube.com/@rankscodingwalah?si=pE-2knTGP0XTbSOa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <i className="fab fa-youtube"></i>
            </a>
          </div>


          <div style={{marginTop:12}}>
            <a className="btn ghost" href="/Media/Khushi_resume2025.pdf" download aria-label="Download Resume">Download Resume (PDF)</a>
          </div>
        </aside>
      </section>
    </section>
  );
}
