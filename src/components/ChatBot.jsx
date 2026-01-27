// src/components/ChatBot.jsx
import React, { useState } from "react";

const FAQ_MATCHES = [
  {
    keywords: ["time", "timing", "available", "availability"],
    answer:
      "I am usually available between 3 AM — 12 AM IST, and I reply within 12–24 hours.",
  },
  {
    keywords: ["price", "pricing", "cost", "fees"],
    answer:
      "You can see detailed pricing in the Pricing section. Classes start around $12 / ₹999 per session; basic projects around $150.",
  },
  {
    keywords: ["demo", "free demo", "book"],
    answer:
      "You can book a free demo from the Book / Enquiry section or using the ✨ Book Free Demo button in the hero or Contact section.",
  },
  {
    keywords: ["whatsapp", "phone", "contact"],
    answer:
      "You can WhatsApp me directly on +91 92968 52141 or use the floating WhatsApp button at the bottom right.",
  },
  {
    keywords: ["project", "freelance"],
    answer:
      "Yes, I take freelance / project work. Please use Project Enquiry in the Book section or send details via the Contact form.",
  },
];

function getBotReply(text) {
  const lower = text.toLowerCase();

  for (const item of FAQ_MATCHES) {
    if (item.keywords.some((k) => lower.includes(k))) {
      return item.answer;
    }
  }

  return (
    "Thanks for your message! For detailed queries, you can also use the Contact form or WhatsApp me directly on +91 92968 52141."
  );
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hi 👋 I’m Khushi’s assistant. Ask me about timings, pricing, demo, or WhatsApp.",
    },
  ]);

  function sendMessage(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg = { from: "user", text: trimmed };
    const botMsg = { from: "bot", text: getBotReply(trimmed) };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  }

  return (
    <>
      {/* Toggle button */}
      <button
        className="chatbot-toggle"
        aria-label="Open chat support"
        onClick={() => setOpen((o) => !o)}
      >
        💬
      </button>

      {/* Chat window */}
      {open && (
        <div className="chatbot-window" aria-label="Chat support">
          <div className="chatbot-header">
            <div>
              <strong>Support Bot</strong>
              <div className="small">Ask quick questions</div>
            </div>
            <button
              className="chatbot-close"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`chatbot-msg ${m.from === "user" ? "user" : "bot"}`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <form className="chatbot-input-row" onSubmit={sendMessage}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
            />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
    </>
  );
}
