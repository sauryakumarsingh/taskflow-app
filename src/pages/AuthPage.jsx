import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

export default function AuthPage() {
  const [mode, setMode]       = useState("login"); // "login" | "register"
  const [form, setForm]       = useState({ name: "", email: "", password: "" });
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);
  const { login, register }   = useAuth();
  const navigate              = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "register") {
        if (!form.name.trim()) throw new Error("Name is required");
        if (form.password.length < 6) throw new Error("Password must be at least 6 characters");
        register(form.name.trim(), form.email.trim(), form.password);
      } else {
        login(form.email.trim(), form.password);
      }
      navigate("/board");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggle = () => {
    setMode((m) => (m === "login" ? "register" : "login"));
    setError("");
    setForm({ name: "", email: "", password: "" });
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-blob blob1" />
        <div className="auth-blob blob2" />
        <div className="auth-blob blob3" />
      </div>

      <div className="auth-card">
        <div className="auth-logo">
          <span className="auth-logo-icon">⬡</span>
          <span className="auth-logo-text">TaskFlow</span>
        </div>

        <h1 className="auth-title">
          {mode === "login" ? "Welcome back" : "Create account"}
        </h1>
        <p className="auth-subtitle">
          {mode === "login"
            ? "Sign in to your workspace"
            : "Start managing your projects"}
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "register" && (
            <div className="form-group">
              <label>Full Name</label>
              <input
                name="name"
                type="text"
                placeholder="Saurya Kumar Singh"
                value={form.name}
                onChange={handleChange}
                required
                autoFocus
              />
            </div>
          )}

          <div className="form-group">
            <label>Email</label>
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
              autoFocus={mode === "login"}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              name="password"
              type="password"
              placeholder={mode === "register" ? "Min. 6 characters" : "••••••••"}
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button className="auth-btn" type="submit" disabled={loading}>
            {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>

        <p className="auth-switch">
          {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
          <button className="auth-switch-btn" onClick={toggle}>
            {mode === "login" ? "Register" : "Sign In"}
          </button>
        </p>

        {/* Demo hint */}
        {mode === "login" && (
          <div className="auth-demo">
            <span>Demo: </span>
            <button
              className="auth-demo-btn"
              type="button"
              onClick={() => {
                setForm({ name: "", email: "demo@taskflow.com", password: "demo123" });
                // auto-create demo account if not exists
                try { register("Demo User", "demo@taskflow.com", "demo123"); }
                catch {}
              }}
            >
              Fill demo credentials
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
