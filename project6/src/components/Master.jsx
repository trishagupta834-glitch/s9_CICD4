import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./global.css";

export default function Master() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const handleNavigate = (path) => {
    localStorage.setItem("welcomeMsg", message.trim() || "Hello Visitor");
    navigate(path, { state: { message } });
  };

  return (
    <div className="page-wrapper frost-bg">
      <header className="frost-header">
        <nav className="nav-bar">
          <Link to="/" className="logo">Trisha</Link>
          <div className="nav-links">
            <button className="nav-btn" onClick={() => handleNavigate("/home")}>
              Home
            </button>
            <button className="nav-btn" onClick={() => handleNavigate("/about")}>
              About
            </button>
            <button className="nav-btn" onClick={() => handleNavigate("/contact")}>
              Contact
            </button>
          </div>
        </nav>
      </header>

      <main className="hero">
        <h1 className="hero-title">Welcome to My Space</h1>
        <p className="hero-subtitle">Leave a message for me...</p>

        <div className="input-group">
          <input
            type="text"
            placeholder="Type your message here..."
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              localStorage.setItem("welcomeMsg", e.target.value);
            }}
            className="frost-input"
          />
          <div className="button-group">
            <button className="frost-btn primary" onClick={() => handleNavigate("/home")}>
              Go to Home
            </button>
            <button className="frost-btn" onClick={() => handleNavigate("/contact")}>
              Go to Contact
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}