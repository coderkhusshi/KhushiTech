// src/components/Projects.jsx
import React from "react";

const projects = [
  {
    icon: "🛒",
    title: "E-commerce App",
    desc: "Spring Boot + Angular. Payment integration & 1000+ daily transactions.",
  },
  {
    icon: "🔥",
    title: "E-Gas Booking System",
    desc: "Real-time booking & scheduling with Java + Spring backend.",
  },
  {
    icon: "🚌",
    title: "Bus Reservation Portal",
    desc: "Seat selection, live availability, and secure payment flow.",
  },
  {
    icon: "📋",
    title: "Kanban Task Management",
    desc: "Team collaboration with boards, tasks, and real-time updates.",
  },
  {
    icon: "🧩",
    title: "Portfolio Builder Platform",
    desc: "Quick-deploy portfolio templates with admin customization.",
  },
  {
    icon: "📊",
    title: "Invoice Management System",
    desc: "Automated billing, PDF invoices, and reporting dashboards.",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="reveal"
      aria-labelledby="projects-title"
    >
      <h2 id="projects-title" className="section-title">
        Projects
      </h2>

      <p className="section-sub muted">
        Selected projects demonstrating scalable architectures, real-time
        systems, secure payments, and production-level delivery.
      </p>

      <div className="projects">
        {projects.map((p, idx) => (
          <article key={idx} className="project-card card">
            <header className="project-header">
              <span className="project-icon" aria-hidden="true">
                {p.icon}
              </span>
              <h4 className="project-title">{p.title}</h4>
            </header>

            <p className="project-desc muted">{p.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
