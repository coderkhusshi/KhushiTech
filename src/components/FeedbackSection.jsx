import React, { useEffect, useState } from "react";

/**
 * FeedbackSection
 * - Shows testimonial lists (student/class and project/client)
 * - Feedback submission form (name, role, type, rating, message)
 * - Ratings support 0.5 increments (rendered as half-stars)
 * - Persists to localStorage (so testimonials remain)
 *
 * Keeps original content text and field names.
 */

const STORAGE_KEY = "kk_feedback_v3";

function renderStars(value = 5) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  const stars = [];
  for (let i = 0; i < 5; i++) {
    if (i < full) {
      stars.push(<span key={i} className="star"><span className="full">★</span></span>);
    } else if (i === full && half) {
      // half star: show empty star with half overlay
      stars.push(
        <span key={i} className="star" aria-hidden="true">
          <span className="full">☆</span>
          <span className="half">★</span>
        </span>
      );
    } else {
      stars.push(<span key={i} className="star"><span className="full">☆</span></span>);
    }
  }
  return <span className="stars" aria-hidden="true">{stars}</span>;
}

export default function FeedbackSection() {
  const [list, setList] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        // initial sample testimonials (keeps UI non-empty)
        const sample = [
          { id: Date.now().toString(36) + "a", name: "Aarav", role: "Student", type: "class", rating: 4.5, message: "Khushi's project-first teaching helped me land interviews.", time: new Date().toISOString() },
          { id: Date.now().toString(36) + "b", name: "Riya", role: "Client", type: "project", rating: 5, message: "Delivered the project on time with clean APIs.", time: new Date().toISOString() },
          { id: Date.now().toString(36) + "c", name: "Sameer", role: "Student", type: "class", rating: 4, message: "Excellent mentorship and real-world guidance.", time: new Date().toISOString() },
        ];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sample));
        return sample;
      }
      return JSON.parse(raw);
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState({ name: "", role: "", type: "", rating: 5, message: "" });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch {}
  }, [list]);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  function addFeedback(e) {
    e.preventDefault();
    if (!form.name || !form.type || !form.message) {
      setMsg("Please fill name, type and message.");
      setTimeout(() => setMsg(""), 3000);
      return;
    }
    const parsedRating = Number(form.rating) || 5;
    const item = {
      id: Date.now().toString(36),
      name: form.name,
      role: form.role || (form.type === "class" ? "Student" : "Client"),
      type: form.type,
      rating: parsedRating,
      message: form.message,
      time: new Date().toISOString(),
    };
    const newList = [...list, item];
    setList(newList);
    setForm({ name: "", role: "", type: "", rating: 5, message: "" });
    setMsg("Thank you — feedback added.");
    setTimeout(() => setMsg(""), 3000);
  }

  const students = list.filter((i) => i.type === "class");
  const clients = list.filter((i) => i.type === "project");

  return (
    <section id="feedback" className="section" aria-labelledby="feedback-title">
      <h2 id="feedback-title" className="section-title">Feedback</h2>
      <p className="note">Share your experience — student testimonials and client reviews are shown below.</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 18 }}>
        <div>
          <h3 style={{ color: "var(--primary)" }}>Student Testimonials</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 12 }}>
            {students.length === 0 ? <div className="muted">No class testimonials yet.</div> : students.slice().reverse().map((item) => (
              <div className="review-card" key={item.id}>
                <div className="avatar" aria-hidden="true">{(item.name || "U").charAt(0).toUpperCase()}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontWeight: 700 }}>{item.name}</div>
                      <div className="note" style={{ marginTop: 4 }}>{item.role} • <small style={{ color: "var(--muted)" }}>{new Date(item.time).toLocaleString()}</small></div>
                    </div>
                    {renderStars(item.rating)}
                  </div>
                  <p style={{ marginTop: 8, color: "var(--muted)" }}>{item.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 style={{ color: "var(--primary)" }}>Client Reviews</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 12 }}>
            {clients.length === 0 ? <div className="muted">No client reviews yet.</div> : clients.slice().reverse().map((item) => (
              <div className="review-card" key={item.id}>
                <div className="avatar">{(item.name || "U").charAt(0).toUpperCase()}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontWeight: 700 }}>{item.name}</div>
                      <div className="note" style={{ marginTop: 4 }}>{item.role} • <small style={{ color: "var(--muted)" }}>{new Date(item.time).toLocaleString()}</small></div>
                    </div>
                    {renderStars(item.rating)}
                  </div>
                  <p style={{ marginTop: 8, color: "var(--muted)" }}>{item.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Original submission form — kept content and fields same as the uploaded HTML */}
      <div style={{ marginTop: 20 }}>
        <div className="card">
          <form id="feedbackForm" className="form-grid" onSubmit={addFeedback} style={{ alignItems: "start" }}>
            <input id="fbName" name="name" value={form.name} onChange={onChange} type="text" placeholder="Your name *" required />
            <input id="fbRole" name="role" value={form.role} onChange={onChange} type="text" placeholder="Role / Company (optional)" />
            <select id="fbType" name="type" value={form.type} onChange={onChange} required>
              <option value="">Feedback type</option>
              <option value="class">Class (Student)</option>
              <option value="project">Project (Client)</option>
            </select>

            <div style={{ gridColumn: "1/-1", display: "flex", gap: 8, alignItems: "center" }}>
              <label htmlFor="fbRating" className="muted" style={{ display: "block", marginRight: 6 }}>Rating</label>
              <select id="fbRating" name="rating" value={form.rating} onChange={onChange} style={{ width: 140, padding: 8, borderRadius: 8, background: "transparent", border: "1px solid var(--border)", color: "var(--text)" }} required>
                <option value="5">★★★★★ (5)</option>
                <option value="4.5">★★★★½ (4.5)</option>
                <option value="4">★★★★☆ (4)</option>
                <option value="3.5">★★★½ (3.5)</option>
                <option value="3">★★★☆☆ (3)</option>
                <option value="2.5">★★½☆☆ (2.5)</option>
                <option value="2">★★☆☆☆ (2)</option>
                <option value="1.5">★½☆☆☆ (1.5)</option>
                <option value="1">★☆☆☆☆ (1)</option>
              </select>
            </div>

            <textarea id="fbMessage" name="message" placeholder="Write your feedback..." style={{ gridColumn: "1/-1" }} value={form.message} onChange={onChange} required />

            <div className="form-actions" style={{ gridColumn: "1/-1", display: "flex", gap: 8, alignItems: "center" }}>
              <button type="submit" className="btn primary">Submit Feedback</button>
              <div id="fbMsg" className="muted" style={{ marginLeft: 8 }}>{msg}</div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
