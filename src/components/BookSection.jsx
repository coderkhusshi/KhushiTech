// src/components/BookSection.jsx
import React, { useEffect, useState } from "react";


const FORMSPREE_ENDPOINT = "https://formspree.io/f/xkgvywbp";
const DRAFT_KEY = "kk_book_draft_v1";

// ✅ PROFESSIONAL & CLASSIC COURSE LIST
const CLASS_COURSES = [
  // Foundations
  "Computer Fundamentals",
  "Programming Basics (Logic Building)",

  // Frontend
  "HTML & CSS",
  "JavaScript",
  "React.js",

  // Backend / Full Stack
  "Python Programming",
  "Java Programming",
  "Full Stack Development (MERN)",

  // Advanced / Career
  "Artificial Intelligence (AI) – Basics",
  "Data Structures & Algorithms",
  "Interview Preparation",

  // Other
  "Other / Not sure yet",
];

function MultiStepForm({ formType = "class" }) {
  const [form, setForm] = useState(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) {
        return {
          name: "",
          email: "",
          phone: "",
          timezone: "",
          course: "",
          requirements: "",
          description: "",
          deadline: "",
          attachmentName: "",
        };
      }
      return JSON.parse(raw);
    } catch {
      return {
        name: "",
        email: "",
        phone: "",
        timezone: "",
        course: "",
        requirements: "",
        description: "",
        deadline: "",
        attachmentName: "",
      };
    }
  });

  const [step, setStep] = useState(0);
  const [statusMsg, setStatusMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
    } catch {}
  }, [form]);

  function onChange(e) {
    const { name, value, files, type } = e.target;
    if (type === "file") {
      setForm((s) => ({
        ...s,
        [name]: files && files[0] ? files[0].name : "",
      }));
    } else {
      setForm((s) => ({ ...s, [name]: value }));
    }
  }

  function validateStep0() {
    if (!form.name || !form.email || !form.phone) {
      setStatusMsg("Please fill name, email and phone (required).");
      return false;
    }
    return true;
  }

  function validateStep1() {
    if (formType === "class" && !form.course) {
      setStatusMsg("Please select a course for the demo.");
      return false;
    }
    if (formType === "proj" && !form.description) {
      setStatusMsg("Please provide a project description.");
      return false;
    }
    return true;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatusMsg("");
    if (!validateStep1()) return;
    setSubmitting(true);

    const fd = new FormData();
    fd.append("formType", formType);
    fd.append("name", form.name);
    fd.append("email", form.email);
    fd.append("phone", form.phone);
    fd.append("timezone", form.timezone || "");
    fd.append("course", form.course || "");
    fd.append("requirements", form.requirements || "");
    fd.append("description", form.description || "");
    fd.append("deadline", form.deadline || "");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: fd,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatusMsg(
          "Thanks — your request was sent! I will reply within 12–24 hours."
        );
        setForm({
          name: "",
          email: "",
          phone: "",
          timezone: "",
          course: "",
          requirements: "",
          description: "",
          deadline: "",
          attachmentName: "",
        });
        localStorage.removeItem(DRAFT_KEY);
        setStep(0);
        setTimeout(() => setStatusMsg(""), 6000);
      } else {
        setStatusMsg(
          "Submission failed. Try again or use the fallback options below."
        );
      }
    } catch {
      setStatusMsg(
        "Network error. Please try again or use the fallback (mailto / WhatsApp)."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      {/* Progress */}
      <div className="progress-pill" style={{ marginBottom: 12 }}>
        <div
          style={{
            width: `${step === 0 ? 50 : 100}%`,
            height: 8,
            background: "linear-gradient(90deg,#1a1f71,#6c63ff)",
            borderRadius: 8,
          }}
        />
      </div>

      {/* STEP 1 */}
      {step === 0 && (
        <fieldset className="form-step active">
          <div className="form-grid">
            <input name="name" value={form.name} onChange={onChange} placeholder="Name *" required />
            <input name="email" value={form.email} onChange={onChange} type="email" placeholder="Email *" required />
            <input name="phone" value={form.phone} onChange={onChange} type="tel" placeholder="+91 9296852141" required />
            <input name="timezone" value={form.timezone} onChange={onChange} placeholder="Your timezone (optional)" />

            <div style={{ gridColumn: "1/-1", display: "flex", justifyContent: "flex-end" }}>
              <button
                type="button"
                className="btn ghost"
                onClick={() => {
                  if (!validateStep0()) return;
                  setStatusMsg("");
                  setStep(1);
                }}
              >
                Next →
              </button>
            </div>
          </div>
        </fieldset>
      )}

      {/* STEP 2 */}
      {step === 1 && (
        <fieldset className="form-step active">
          <div className="form-grid">
            {formType === "class" ? (
              <>
                {/* COURSE SELECTION */}
                <select
                  name="course"
                  value={form.course}
                  onChange={onChange}
                  required
                >
                  <option value="">Select course for demo *</option>
                  {CLASS_COURSES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>

                <textarea
                  name="requirements"
                  value={form.requirements}
                  onChange={onChange}
                  placeholder="Any specific topics, goals, or expectations?"
                />

                <div style={{ gridColumn: "1/-1", display: "flex", justifyContent: "space-between" }}>
                  <div className="muted">
                    First demo free • Availability: 3 AM — 12 AM IST
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="btn ghost" onClick={() => setStep(0)}>
                      ← Back
                    </button>
                    <button type="submit" className="btn primary" disabled={submitting}>
                      {submitting ? "Sending..." : "Request Demo"}
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={onChange}
                  placeholder="Project Description *"
                  required
                />
                <input
                  name="deadline"
                  value={form.deadline}
                  onChange={onChange}
                  placeholder="Deadline (e.g. 10 Sep 2025)"
                />

                <div style={{ gridColumn: "1/-1", display: "flex", justifyContent: "space-between" }}>
                  <div className="muted">We accept deposits for longer engagements.</div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="btn ghost" onClick={() => setStep(0)}>
                      ← Back
                    </button>
                    <button type="submit" className="btn primary" disabled={submitting}>
                      {submitting ? "Requesting..." : "Request Quote"}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </fieldset>
      )}

      {/* STATUS + FALLBACK */}
      <div style={{ marginTop: 12 }}>
        <div
          style={{
            color: statusMsg.includes("Thanks") ? "var(--success)" : "var(--danger)",
            minHeight: 18,
          }}
        >
          {statusMsg}
        </div>

        <div style={{ marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" }}>
         <a
  className="btn ghost btn-icon"
  href={`mailto:trustmekhushi07200207@gmail.com
    ?subject=${encodeURIComponent("Booking / Enquiry")}
    &body=${encodeURIComponent(
      `Name: ${form.name || ""}
Email: ${form.email || ""}
Phone: ${form.phone || ""}
Enquiry Type: ${formType === "class" ? "Class Demo" : "Project"}
`
    )}`}
  rel="noopener noreferrer"
>
  <i className="fas fa-envelope"></i>
  <span>Email</span>
</a>

          <a
            className="btn ghost btn-icon"
            href="https://wa.me/919296852141"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-whatsapp"></i>
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </form>
  );
}

export default function BookSection() {
  const [active, setActive] = useState("classForm");

  return (
    <section id="book" className="section">
      <h2 className="section-title">Book / Enquiry</h2>
      <p className="note">
        Request a free demo or send a project brief — I reply within 12–24 hours.
      </p>

      <div style={{ display: "flex", gap: 12, justifyContent: "center", margin: "18px 0 20px" }}>
        <button
          className={`btn ${active === "classForm" ? "primary" : "ghost"}`}
          onClick={() => setActive("classForm")}
        >
          📘 Book Class
        </button>
        <button
          className={`btn ${active === "projForm" ? "primary" : "ghost"}`}
          onClick={() => setActive("projForm")}
        >
          💼 Project Enquiry
        </button>
      </div>

      <div style={{ maxWidth: 920, margin: "0 auto" }}>
        <MultiStepForm formType={active === "classForm" ? "class" : "proj"} />
      </div>
    </section>
  );
}
