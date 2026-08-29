import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { UtensilsCrossed, Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { isValidEmail } from "../utils/validators";

export const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const { addToast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState({});

  const from = location.state?.from?.pathname || "/";

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!isValidEmail(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      login(email, password);
      addToast("Signed in successfully!", "success");
      navigate(from, { replace: true });
    }
  };

  const handleDemoLogin = () => {
    login("rahul.sharma@example.com", "password123");
    addToast("Logged in with Demo Account!", "success");
    navigate(from, { replace: true });
  };

  return (
    <div className="main-content section-padding" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="container" style={{ maxWidth: "460px" }}>
        <div
          className="card"
          style={{
            padding: "36px 32px",
            boxShadow: "var(--shadow-xl)",
            border: "1px solid var(--gray-200)",
            backgroundColor: "var(--white)"
          }}
        >
          {/* Logo & Header */}
          <div style={{ textAlign: "center", marginBottom: "28px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                backgroundColor: "var(--primary)",
                color: "var(--white)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "12px",
                boxShadow: "0 6px 16px rgba(255, 82, 0, 0.35)"
              }}
            >
              <UtensilsCrossed size={26} strokeWidth={2.4} />
            </div>
            <h1 style={{ fontSize: "1.6rem", fontWeight: 900, color: "var(--gray-900)" }}>
              Welcome Back
            </h1>
            <p style={{ fontSize: "0.88rem", color: "var(--gray-500)", marginTop: "4px" }}>
              Sign in to manage your orders, favorites, and addresses
            </p>
          </div>

          {/* Quick Demo 1-Click Login Button */}
          <button
            type="button"
            onClick={handleDemoLogin}
            className="btn btn-outline btn-block"
            style={{
              marginBottom: "20px",
              padding: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              border: "1.5px dashed var(--primary)",
              backgroundColor: "var(--primary-light)"
            }}
          >
            <Sparkles size={16} />
            <span>1-Click Quick Demo Login</span>
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "20px 0" }}>
            <div style={{ flex: 1, height: "1px", backgroundColor: "var(--gray-200)" }} />
            <span style={{ fontSize: "0.78rem", color: "var(--gray-400)", textTransform: "uppercase", fontWeight: 700 }}>
              Or sign in with email
            </span>
            <div style={{ flex: 1, height: "1px", backgroundColor: "var(--gray-200)" }} />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon-left" />
                <input
                  type="email"
                  className={`form-input ${errors.email ? "input-error" : ""}`}
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: "" });
                  }}
                />
              </div>
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon-left" />
                <input
                  type={showPassword ? "text" : "password"}
                  className={`form-input ${errors.password ? "input-error" : ""}`}
                  placeholder="Enter 6+ characters"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors({ ...errors, password: "" });
                  }}
                />
                <button
                  type="button"
                  className="input-icon-right"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ background: "none" }}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px", fontSize: "0.85rem" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer", color: "var(--gray-600)" }}>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  style={{ accentColor: "var(--primary)" }}
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={() => addToast("Password reset simulation: Use 1-Click Demo Login!", "info")}
                style={{ color: "var(--primary)", fontWeight: 600 }}
              >
                Forgot password?
              </button>
            </div>

            <button type="submit" className="btn btn-primary btn-lg btn-block" style={{ padding: "14px" }}>
              <span>Sign In</span>
              <ArrowRight size={18} />
            </button>
          </form>

          <div style={{ marginTop: "24px", textAlign: "center", fontSize: "0.88rem", color: "var(--gray-600)" }}>
            Don't have an account?{" "}
            <Link to="/register" style={{ color: "var(--primary)", fontWeight: 700 }}>
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
