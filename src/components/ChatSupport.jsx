// src/components/ChatSupport.jsx
import React, { useState } from "react";

function getBotReply(message) {
  const text = message.toLowerCase();

  if (text.includes("demo") || text.includes("class")) {
    return "You can book a free demo from the Book / Enquiry section. First demo is free and I usually reply within 12–24 hours (IST).";
  }

  if (text.includes("price") || text.includes("pricing") || text.includes("fees") || text.includes("cost")) {
    return "Pricing depends on your need:\n• Classes: from $12 (~₹999) per session\n• Projects: from $150 (~₹12,499) for basics\nYou can change currency in the header / pricing section.";
  }

  if (text.includes("time") || text.includes("timing") || text.includes("available") || text.includes("availability")) {
    return "I’m usually available between 3 AM — 12 AM IST (Indian time). Please mention your timezone in the form or while messaging on WhatsApp.";
  }

  if (text.includes("project")) {
    return "For project work, please use the Project Enquiry tab in the Book / Enquiry section and describe your requirements, deadline, and tech stack if you have any preference.";
  }

  if (text.includes("contact") || text.includes("email") || text.includes("phone")) {
    return "You can contact me via:\n• Email: trustmekhushi07200207@gmail.com\n• WhatsApp: +91 92968 52141\nOr submit the contact form on the Contact section.";
  }

  if (text.includes("stack") || text.includes("tech") || text.includes("technology")) {
    return "I work mainly with Java, Spring Boot, React / Angular, PostgreSQL, APIs and cloud deployments. But I can also guide you on general web development and full-stack patterns.";
  }

  return "I’m a small helper bot 😄 I can answer common questions about demos, pricing, timings, contact options and tech stack. For anything detailed, please use the Book / Enquiry section or the Contact form.";
}

export default function ChatSupport() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hi 👋 I'm a quick helper bot. Ask about demo, pricing, timings, projects or contact options.",
    },
  ]);

  function sendMessage() {
    if (!input.trim()) return;
    const msg = input.trim();
    const userMsg = { from: "user", text: msg };
    const botMsg = { from: "bot", text: getBotReply(msg) };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  }

  function handleKey(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <>
      <button
        className="chatbot-toggle"
        aria-label="Ask a quick question"
        onClick={() => setOpen((o) => !o)}
      >
        {/* better icon for support: chat bubbles */}
        <i className="fas fa-comment-dots"></i>
      </button>

      {open && (
        <div className="chatbot-window" aria-label="Support chatbot">
          <div className="chatbot-header">
            <div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Support Bot</div>
              <div style={{ fontSize: 11 }}>Khushi’s assistant (basic Q&A)</div>
            </div>
            <button
              className="chatbot-close"
              aria-label="Close chatbot"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`chatbot-msg ${m.from === "bot" ? "bot" : "user"}`}
              >
                {m.text.split("\n").map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            ))}
          </div>

          <div className="chatbot-input-row">
            <input
              type="text"
              placeholder="Type your question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
            />
            <button type="button" onClick={sendMessage}>
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
