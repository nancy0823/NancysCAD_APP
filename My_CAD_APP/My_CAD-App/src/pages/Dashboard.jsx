// src/pages/Dashboard.jsx
// Shows the user's saved projects and lets them manage them

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  collection, query, where, getDocs, deleteDoc, doc, orderBy
} from "firebase/firestore";
import { db, auth } from "../firebase/config";
import { signOut } from "firebase/auth";
import { useAuth } from "../App";
import Navbar from "../components/Navbar";
import ParticleBackground from "../components/ParticleBackground";
import Footer from "../components/Footer";

function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load user's projects from Firestore
  useEffect(() => {
    if (!user) return;
    loadProjects();
  }, [user]);

  const loadProjects = async () => {
    try {
      const q = query(
        collection(db, "projects"),
        where("userId", "==", user.uid),
        orderBy("updatedAt", "desc")
      );
      const snapshot = await getDocs(q);
      const loaded = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      setProjects(loaded);
    } catch (err) {
      console.error("Error loading projects:", err);
    }
    setLoading(false);
  };

  const handleDelete = async (projectId) => {
    if (!window.confirm("Delete this project? This cannot be undone.")) return;
    await deleteDoc(doc(db, "projects", projectId));
    setProjects(prev => prev.filter(p => p.id !== projectId));
  };

  const handleSignOut = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <div className="page" style={{ position: "relative" }}>
      <ParticleBackground />
      <Navbar />

      <section style={{ padding: "100px 5% 60px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

          {/* Header */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "48px",
          }}>
            <div>
              <h1 style={{ fontFamily: "Orbitron, monospace", color: "#00f5d4", fontSize: "1.8rem" }}>
                MY DASHBOARD
              </h1>
              <p style={{ color: "#4a8fa8", marginTop: "6px" }}>
                Welcome, {user?.email}
              </p>
            </div>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link to="/app" className="btn-primary" style={{ fontSize: "0.8rem" }}>
                + NEW PROJECT
              </Link>
              <button onClick={handleSignOut} className="btn-secondary" style={{ fontSize: "0.8rem" }}>
                SIGN OUT
              </button>
            </div>
          </div>

          {/* Stats bar */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "16px",
            marginBottom: "48px",
          }}>
            {[
              { label: "Projects", value: projects.length },
              { label: "Account Type", value: "FREE" },
              { label: "Storage Used", value: "0 MB" },
            ].map(stat => (
              <div key={stat.label} style={{
                background: "rgba(0, 24, 69, 0.6)",
                border: "1px solid rgba(0, 245, 212, 0.2)",
                borderRadius: "10px",
                padding: "20px",
                textAlign: "center",
              }}>
                <div style={{ fontFamily: "Orbitron, monospace", color: "#00f5d4",
                  fontSize: "1.5rem", marginBottom: "4px" }}>{stat.value}</div>
                <div style={{ color: "#4a8fa8", fontSize: "0.85rem" }}>{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Projects */}
          <h2 style={{ fontFamily: "Orbitron, monospace", color: "#e0fbfc",
            fontSize: "1rem", letterSpacing: "0.15em", marginBottom: "24px" }}>
            SAVED PROJECTS
          </h2>

          {loading ? (
            <div style={{ textAlign: "center", color: "#4a8fa8", padding: "60px" }}>
              Loading projects...
            </div>
          ) : projects.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "80px 20px",
              background: "rgba(0, 24, 69, 0.4)",
              border: "1px dashed rgba(0, 245, 212, 0.2)",
              borderRadius: "12px",
            }}>
              <div style={{ fontSize: "3rem", marginBottom: "16px" }}>📐</div>
              <h3 style={{ fontFamily: "Orbitron, monospace", color: "#4a8fa8",
                marginBottom: "12px", fontSize: "0.9rem" }}>NO PROJECTS YET</h3>
              <p style={{ color: "#4a8fa8", marginBottom: "24px" }}>
                Create your first CAD project to get started!
              </p>
              <Link to="/app" className="btn-primary">OPEN CAD APP</Link>
            </div>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "20px",
            }}>
              {projects.map(project => (
                <div key={project.id} style={{
                  background: "rgba(0, 24, 69, 0.6)",
                  border: "1px solid rgba(0, 245, 212, 0.2)",
                  borderRadius: "12px",
                  overflow: "hidden",
                  transition: "all 0.3s",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = "rgba(0,245,212,0.6)";
                  e.currentTarget.style.boxShadow = "0 0 20px rgba(0,245,212,0.15)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "rgba(0,245,212,0.2)";
                  e.currentTarget.style.boxShadow = "none";
                }}>

                  {/* Preview area */}
                  <div style={{
                    height: "140px",
                    background: "rgba(0, 8, 20, 0.8)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderBottom: "1px solid rgba(0,245,212,0.1)",
                  }}>
                    <span style={{ fontSize: "3rem" }}>
                      {project.type === "3d" ? "🧊" : "📐"}
                    </span>
                  </div>

                  <div style={{ padding: "16px" }}>
                    <h3 style={{ fontFamily: "Orbitron, monospace", color: "#e0fbfc",
                      fontSize: "0.85rem", marginBottom: "6px" }}>
                      {project.name || "Untitled Project"}
                    </h3>
                    <p style={{ color: "#4a8fa8", fontSize: "0.8rem", marginBottom: "16px" }}>
                      {project.updatedAt?.toDate?.()?.toLocaleDateString() || "Unknown date"}
                    </p>

                    <div style={{ display: "flex", gap: "8px" }}>
                      <Link to={`/app?project=${project.id}`} className="btn-primary"
                        style={{ flex: 1, textAlign: "center", padding: "8px 12px", fontSize: "0.7rem" }}>
                        OPEN
                      </Link>
                      <button onClick={() => handleDelete(project.id)}
                        style={{
                          background: "rgba(255,80,80,0.1)",
                          border: "1px solid rgba(255,80,80,0.3)",
                          color: "#ff6b6b",
                          padding: "8px 12px",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "0.7rem",
                          fontFamily: "Orbitron, monospace",
                          transition: "all 0.2s",
                        }}>
                        DELETE
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Dashboard;