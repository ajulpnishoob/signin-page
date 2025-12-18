import { useState } from "react";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";

export default function App() {
  // "login" or "signup"
  const [mode, setMode] = useState("login");

  const handleSwitchToLogin = () => setMode("login");
  const handleSwitchToSignup = () => setMode("signup");

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        {/* Top tabs to switch */}
        <div className="auth-tabs">
          <button
            className={`tab-btn ${mode === "login" ? "active" : ""}`}
            onClick={handleSwitchToLogin}
          >
            Login
          </button>
          <button
            className={`tab-btn ${mode === "signup" ? "active" : ""}`}
            onClick={handleSwitchToSignup}
          >
            Sign Up
          </button>
        </div>

        {/* Content changes based on mode */}
        {mode === "login" ? (
          <Login onSwitchToSignup={handleSwitchToSignup} />
        ) : (
          <Signup onSwitchToLogin={handleSwitchToLogin} />
        )}
      </div>
    </div>
  );
}
