// src/pages/Contact.jsx

i// src/pages/Contact.jsx

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ParticleBackground from "../components/ParticleBackground";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in all required fields.");
      return;
    }
    setError("");

    // In production you would send this to Firebase or EmailJS
    // For now, we just log it and show success
    console.log("Contact form submitted:", form);
    setSent(true);
  };

  return (
    <div className="page" style={{ position: "relative" }}>
      <ParticleBackground />
      <Navbar />

      <section style={{ padding: "140px 5% 80px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

          <h1 style={{
            fontFamily: "Orbitron, monospace",
            fontSize: "clamp(1.8rem, 5vw, 3rem)",
            color: "#00f5d4",
            textAlign: "center",
            marginBottom: "12px",
          }}>CONTACT US</h1>
          <p style={{ color: "#90e0ef", textAlign: "center", marginBottom: "60px" }}>
            Have a question, idea, or bug report? We'd love to hear from you.
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "48px",
          }}>

            {/* Contact info */}
            <div>
              <h2 style={{ fontFamily: "Orbitron, monospace", color: "#00f5d4",
                fontSize: "1rem", marginBottom: "32px" }}>GET IN TOUCH</h2>

              {[
                { icon: "📧", label: "Email", value: "support@cadx.app" },
                { icon: "🐦", label: "Twitter", value: "@cadxapp" },
                { icon: "💬", label: "Discord", value: "discord.gg/cadx" },
              ].map(item => (
                <div key={item.label} style={{
                  display: "flex", gap: "16px", alignItems: "center",
                  marginBottom: "24px",
                  background: "rgba(0, 24, 69, 0.5)",
                  border: "1px solid rgba(0, 245, 212, 0.2)",
                  borderRadius: "10px",
                  padding: "16px 20px",
                }}>
                  <span style={{ fontSize: "1.5rem" }}>{item.icon}</span>
                  <div>
                    <div style={{ fontFamily: "Orbitron, monospace", color: "#00f5d4",
                      fontSize: "0.7rem", letterSpacing: "0.1em", marginBottom: "4px" }}>
                      {item.label}
                    </div>
                    <div style={{ color: "#90e0ef", fontSize: "0.95rem" }}>{item.value}</div>
                  </div>
                </div>
              ))}

              <div style={{
                background: "rgba(0, 245, 212, 0.05)",
                border: "1px solid rgba(0, 245, 212, 0.2)",
                borderRadius: "10px",
                padding: "20px",
                marginTop: "16px",
              }}>
                <p style={{ color: "#4a8fa8", fontSize: "0.9rem", lineHeight: 1.7 }}>
                  Typical response time: <span style={{ color: "#00f5d4" }}>24-48 hours</span>
                  <br />
                  For urgent issues, use Discord.
                </p>
              </div>
            </div>

            {/* Form */}
            <div>
              {sent ? (
                <div style={{
                  textAlign: "center",
                  padding: "60px 24px",
                  background: "rgba(0, 24, 69, 0.6)",
                  border: "1px solid rgba(0, 245, 212, 0.3)",
                  borderRadius: "12px",
                }}>
                  <div style={{ fontSize: "3rem", marginBottom: "16px" }}>✓</div>
                  <h3 style={{ fontFamily: "Orbitron, monospace", color: "#00f5d4",
                    marginBottom: "12px" }}>MESSAGE SENT!</h3>
                  <p style={{ color: "#90e0ef" }}>
                    Thanks, {form.name}! We'll be in touch soon.
                  </p>
                </div>
              ) : (
                <div style={{
                  background: "rgba(0, 24, 69, 0.6)",
                  border: "1px solid rgba(0, 245, 212, 0.2)",
                  borderRadius: "12px",
                  padding: "32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <div>
                      <label style={{ fontFamily: "Orbitron, monospace", fontSize: "0.65rem",
                        color: "#00f5d4", letterSpacing: "0.15em", display: "block", marginBottom: "8px" }}>
                        NAME *
                      </label>
                      <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
                    </div>
                    <div>
                      <label style={{ fontFamily: "Orbitron, monospace", fontSize: "0.65rem",
                        color: "#00f5d4", letterSpacing: "0.15em", display: "block", marginBottom: "8px" }}>
                        EMAIL *
                      </label>
                      <input name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" type="email" />
                    </div>
                  </div>

                  <div>
                    <label style={{ fontFamily: "Orbitron, monospace", fontSize: "0.65rem",
                      color: "#00f5d4", letterSpacing: "0.15em", display: "block", marginBottom: "8px" }}>
                      SUBJECT
                    </label>
                    <input name="subject" value={form.subject} onChange={handleChange} placeholder="What's this about?" />
                  </div>

                  <div>
                    <label style={{ fontFamily: "Orbitron, monospace", fontSize: "0.65rem",
                      color: "#00f5d4", letterSpacing: "0.15em", display: "block", marginBottom: "8px" }}>
                      MESSAGE *
                    </label>
                    <textarea name="message" value={form.message} onChange={handleChange}
                      placeholder="Describe your question or issue in detail..."
                      rows="6"
                      style={{ resize: "vertical" }} />
                  </div>

                  {error && (
                    <div style={{ color: "#ff6b6b", fontSize: "0.9rem",
                      padding: "10px", border: "1px solid rgba(255,80,80,0.3)",
                      borderRadius: "6px", background: "rgba(255,80,80,0.05)" }}>
                      ⚠ {error}
                    </div>
                  )}

                  <button onClick={handleSubmit} className="btn-primary">
                    SEND MESSAGE
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Contact;