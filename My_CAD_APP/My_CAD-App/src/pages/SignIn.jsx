// src/pages/SignIn.jsx
// Handles both Sign In and Sign Up in one page

import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../firebase/config";
import ParticleBackground from "../components/ParticleBackground";
import Navbar from "../components/Navbar";

function SignIn() {
  const navigate = useNavigate();

  // "login" | "register" | "reset"
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (mode === "login") {
        // Sign in existing user
        await signInWithEmailAndPassword(auth, email, password);
        navigate("/dashboard"); // go to dashboard after login

      } else if (mode === "register") {
        // Validation
        if (password !== confirmPassword) {
          setError("Passwords do not match.");
          setLoading(false);
          return;
        }
        if (password.length < 6) {
          setError("Password must be at least 6 characters.");
          setLoading(false);
          return;
        }
        // Create new account
        await createUserWithEmailAndPassword(auth, email, password);
        navigate("/dashboard");

      } else if (mode === "reset") {
        // Send password reset email
        await sendPasswordResetEmail(auth, email);
        setSuccess("Reset email sent! Check your inbox.");
      }
    } catch (err) {
      // Convert Firebase error codes to friendly messages
      const messages = {
        "auth/user-not-found": "No account with that email.",
        "auth/wrong-password": "Incorrect password.",
        "auth/email-already-in-use": "That email already has an account.",
        "auth/invalid-email": "Please enter a valid email.",
        "auth/too-many-requests": "Too many attempts. Try again later.",
      };
      setError(messages[err.code] || `Error: ${err.message}`);
    }

    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #000814, #001233)", position: "relative" }}>
      <ParticleBackground />
      <Navbar />

      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "100px 5% 60px",
        position: "relative",
        zIndex: 1,
      }}>
        <div style={{
          width: "100%",
          maxWidth: "440px",
          background: "rgba(0, 24, 69, 0.85)",
          border: "1px solid rgba(0, 245, 212, 0.3)",
          borderRadius: "16px",
          padding: "48px 40px",
          backdropFilter: "blur(20px)",
          boxShadow: "0 0 60px rgba(0, 245, 212, 0.1)",
          animation: "fadeInUp 0.8s ease both",
        }}>

          {/* Logo */}
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <div style={{
              width: "60px", height: "60px",
              background: "linear-gradient(135deg, #00f5d4, #0077b6)",
              borderRadius: "12px",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 16px",
              fontSize: "1.8rem", fontWeight: "900", color: "#000814",
              fontFamily: "Orbitron, monospace",
              boxShadow: "0 0 25px rgba(0, 245, 212, 0.5)",
            }}>C</div>
            <h1 style={{
              fontFamily: "Orbitron, monospace",
              fontSize: "1rem",
              color: "#00f5d4",
              letterSpacing: "0.2em",
            }}>
              {mode === "login" && "SIGN IN TO CADX"}
              {mode === "register" && "CREATE ACCOUNT"}
              {mode === "reset" && "RESET PASSWORD"}
            </h1>
          </div>

          {/* Tab switcher */}
          {mode !== "reset" && (
            <div style={{
              display: "flex",
              background: "rgba(0, 0, 0, 0.3)",
              borderRadius: "8px",
              padding: "4px",
              marginBottom: "28px",
            }}>
              {["login", "register"].map(m => (
                <button key={m} onClick={() => { setMode(m); setError(""); setSuccess(""); }}
                  style={{
                    flex: 1,
                    padding: "10px",
                    border: "none",
                    borderRadius: "6px",
                    fontFamily: "Orbitron, monospace",
                    fontSize: "0.7rem",
                    letterSpacing: "0.1em",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    background: mode === m ? "rgba(0, 245, 212, 0.2)" : "transparent",
                    color: mode === m ? "#00f5d4" : "#4a8fa8",
                    borderColor: mode === m ? "rgba(0, 245, 212, 0.4)" : "transparent",
                  }}>
                  {m === "login" ? "SIGN IN" : "REGISTER"}
                </button>
              ))}
            </div>
          )}

          {/* Form fields */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label style={{ fontFamily: "Orbitron, monospace", fontSize: "0.65rem",
                color: "#00f5d4", letterSpacing: "0.15em", display: "block", marginBottom: "8px" }}>
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                onKeyDown={e => e.key === "Enter" && handleSubmit()}
              />
            </div>

            {mode !== "reset" && (
              <div>
                <label style={{ fontFamily: "Orbitron, monospace", fontSize: "0.65rem",
                  color: "#00f5d4", letterSpacing: "0.15em", display: "block", marginBottom: "8px" }}>
                  PASSWORD
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  onKeyDown={e => e.key === "Enter" && handleSubmit()}
                />
              </div>
            )}

            {mode === "register" && (
              <div>
                <label style={{ fontFamily: "Orbitron, monospace", fontSize: "0.65rem",
                  color: "#00f5d4", letterSpacing: "0.15em", display: "block", marginBottom: "8px" }}>
                  CONFIRM PASSWORD
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  onKeyDown={e => e.key === "Enter" && handleSubmit()}
                />
              </div>
            )}

            {/* Error and success messages */}
            {error && (
              <div style={{
                background: "rgba(255, 80, 80, 0.1)",
                border: "1px solid rgba(255, 80, 80, 0.4)",
                borderRadius: "6px",
                padding: "12px",
                color: "#ff6b6b",
                fontSize: "0.9rem",
              }}>
                ⚠ {error}
              </div>
            )}
            {success && (
              <div style={{
                background: "rgba(0, 245, 212, 0.1)",
                border: "1px solid rgba(0, 245, 212, 0.4)",
                borderRadius: "6px",
                padding: "12px",
                color: "#00f5d4",
                fontSize: "0.9rem",
              }}>
                ✓ {success}
              </div>
            )}

            {/* Submit button */}
            <button onClick={handleSubmit} disabled={loading} className="btn-primary"
              style={{ marginTop: "8px", opacity: loading ? 0.7 : 1 }}>
              {loading ? "LOADING..." :
                mode === "login" ? "SIGN IN" :
                mode === "register" ? "CREATE ACCOUNT" :
                "SEND RESET EMAIL"}
            </button>

            {/* Extra links */}
            {mode === "login" && (
              <button onClick={() => { setMode("reset"); setError(""); }}
                style={{ background: "none", border: "none", color: "#4a8fa8",
                  fontSize: "0.85rem", cursor: "pointer", textAlign: "center" }}>
                Forgot your password?
              </button>
            )}
            {mode === "reset" && (
              <button onClick={() => { setMode("login"); setError(""); setSuccess(""); }}
                style={{ background: "none", border: "none", color: "#4a8fa8",
                  fontSize: "0.85rem", cursor: "pointer", textAlign: "center" }}>
                ← Back to sign in
              </button>
            )}
          </div>

          {/* Bottom text */}
          <p style={{ textAlign: "center", color: "#4a8fa8", fontSize: "0.8rem", marginTop: "24px" }}>
            By signing up you agree to our{" "}
            <Link to="/about" style={{ color: "#00f5d4" }}>Terms of Service</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignIn;