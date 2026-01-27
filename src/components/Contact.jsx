// src/components/Contact.jsx
import React, { useState } from "react";
import { submitContact } from "../utils/api";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    optin: false,
  });
  const [status, setStatus] = useState({ loading: false, ok: null, msg: "" });

  function onChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ loading: true, ok: null, msg: "Sending..." });

    if (!form.name || !form.email || !form.message) {
      setStatus({
        loading: false,
        ok: false,
        msg: "Please fill Name, Email and Message.",
      });
      return;
    }

    const payload = { ...form, submittedAt: new Date().toISOString() };

    try {
      const res = await submitContact(payload, "/api/contact");
      if (res.ok) {
        setStatus({ loading: false, ok: true, msg: "Thanks! We'll reply soon." });
        setForm({
          name: "",
          email: "",
          phone: "",
          message: "",
          optin: false,
        });
        return;
      }
      setStatus({
        loading: false,
        ok: false,
        msg: "Server not available — opening email composer.",
      });
    } catch {
      setStatus({
        loading: false,
        ok: false,
        msg: "Network error — fallback to email.",
      });
    }

    const subject = encodeURIComponent(
      "Contact from portfolio: " + (form.name || "")
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`
    );
    window.location.href = `mailto:trustmekhushi07200207@gmail.com?subject=${subject}&body=${body}`;
  }

  function openBook() {
    const el = document.getElementById("book");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.location.hash = "#book";
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <h2 id="contact-title" className="section-title">Contact</h2>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <div className="card contact-card">
          {/* LEFT: info + socials + quick actions */}
          <div className="contact-left">
            <p className="muted">
              <i className="fas fa-envelope"></i>{" "}
              <strong>Email:</strong>{" "}
              <a href="mailto:trustmekhushi07200207@gmail.com">
                trustmekhushi07200207@gmail.com
              </a>
            </p>
            <p className="muted">
              <i className="fas fa-phone"></i> <strong>Phone:</strong>{" "}
              <a href="tel:+919296852141">+91 9296852141</a>
            </p>
            <p className="muted">
              <i className="fas fa-map-marker-alt"></i>{" "}
              <strong>Location:</strong> Navi Mumbai / Remote
            </p>
            <p className="small">
              Timezone: IST (UTC+5:30) — please state your timezone when booking.
            </p>
            <p className="small" style={{ marginTop: 8 }}>
              I reply within <strong>12–24 hours</strong> and am available mostly{" "}
              <strong>3 AM — 12 AM IST</strong>.
            </p>

            <div className="contact-social-row">
              <a
                className="social"
                href="https://www.linkedin.com/in/khushi-kumari-481a3b1a4/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin"></i>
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
              <a
                className="social"
                href="https://wa.me/919296852141?text=Hi%20Khushi%2C%20I%20would%20like%20to%20ask%20about%20classes%20or%20projects."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>

            <div className="contact-cta-row">
              <button className="btn primary" onClick={openBook}>
                ✨ Book Demo
              </button>
              <a
                className="btn ghost"
                href="https://wa.me/919296852141?text=Hi%20Khushi%2C%20I%20would%20like%20a%20demo%20or%20project%20help."
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* RIGHT: form */}
          <form className="contact-form" onSubmit={onSubmit}>
            <div className="form-row">
              <input
                name="name"
                placeholder="Name *"
                value={form.name}
                onChange={onChange}
                required
              />
              <input
                name="email"
                type="email"
                placeholder="Email *"
                value={form.email}
                onChange={onChange}
                required
              />
            </div>

            <input
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={onChange}
            />
            <textarea
              name="message"
              placeholder="Message *"
              value={form.message}
              onChange={onChange}
              required
            />

            <label className="optin-row">
              <input
                name="optin"
                type="checkbox"
                checked={form.optin}
                onChange={onChange}
              />
              <span className="note">
                I agree to be contacted for scheduling and offers.
              </span>
            </label>

            <div className="form-actions">
              <button
                className="btn primary"
                type="submit"
                disabled={status.loading}
              >
                {status.loading ? "Sending..." : "Send Message"}
              </button>
              <button
                type="button"
                className="btn ghost"
                onClick={() => {
                  const wa =
                    "https://wa.me/919296852141?text=" +
                    encodeURIComponent(
                      "Hi Khushi, I'd like to enquire about..."
                    );
                  window.open(wa, "_blank");
                }}
              >
                Chat on WhatsApp
              </button>

              <div
                style={{
                  marginLeft: 8,
                  fontSize: 13,
                  color:
                    status.ok === null
                      ? "var(--muted)"
                      : status.ok
                      ? "var(--success)"
                      : "var(--danger)",
                }}
              >
                {status.msg}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
