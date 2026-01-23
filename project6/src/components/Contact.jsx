import { Link, useLocation } from "react-router-dom";
import profile from "../assets/rengoku.webp"; // keep or replace
import "./global.css";

export default function Contact() {
  const location = useLocation();
  const msg = location.state?.message || localStorage.getItem("welcomeMsg") || "";

  return (
    <div className="page-wrapper frost-bg">
      <header className="frost-header">
        <nav className="nav-bar">
          <Link to="/" className="logo">Trisha</Link>
          <div className="nav-links">
            <Link to="/home" className="nav-btn">Home</Link>
            <Link to="/about" className="nav-btn">About</Link>
            <Link to="/contact" className="nav-btn active">Contact</Link>
          </div>
        </nav>
      </header>

      <main className="contact-main">
        <div className="profile-card">
          <div className="avatar-wrapper">
            <img src={profile} alt="Trisha Gupta" className="avatar" />
          </div>

          <div className="profile-info">
            <h1>Trisha Gupta</h1>
            {msg && <p className="welcome-msg">Message: <strong>{msg}</strong></p>}

            <div className="info-grid">
              <div><span>ID</span>2500030706</div>
              <div><span>Phone</span>+91 93474 57540</div>
              <div><span>Email</span>rishabhmukherjee@gmail.vom</div>
              <div><span>Location</span>Ranchi, Jharkhand</div>
              <div><span>Department</span>Computer Science & Engineering</div>
              <div><span>College</span>KL University</div>
            </div>
          </div>
        </div>

        <div className="message-form-card">
          <h2>Send me a message</h2>
          <form>
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Your Email" />
            <textarea placeholder="Your message..." rows={5}></textarea>
            <button type="submit" className="frost-btn primary">Send Message</button>
          </form>
        </div>
      </main>
    </div>
  );
}