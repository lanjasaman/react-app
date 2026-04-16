import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Home() {
  const { user, logout } = useAuth();

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">💙 Daroonnas</div>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/psychologists">Psychologists</Link>

          <Link to="/chatbot">
            <button className="primary-btn">Talk to Daroonnas</button>
          </Link>

          {/* ✅ AUTH BUTTONS */}
          {user ? (
            <button onClick={logout} className="primary-btn">
              Logout
            </button>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <h1>You're not alone.</h1>
        <p>
          Choose professional psychological support or talk privately with
          Daroonnas.
        </p>

        <div className="hero-buttons">
          <Link to="/chatbot">
            <button className="primary-btn">Talk to Daroonnas</button>
          </Link>

          <Link to="/psychologists">
            <button className="outline-btn">Browse Psychologists</button>
          </Link>
        </div>
      </section>

      {/* Why Section */}
      <section className="why">
        <h2>Why Choose Daroonnas?</h2>
        <p>
          Your mental health journey starts with trust, security, and
          professional support.
        </p>

        <div className="cards">
          <div className="card">
            <h3>Confidential & Secure</h3>
            <p>
              Your conversations are private and protected. We prioritize your
              safety.
            </p>
          </div>

          <div className="card">
            <h3>Licensed Psychologists</h3>
            <p>
              Connect with verified professionals ready to support your journey.
            </p>
          </div>

          <div className="card">
            <h3>AI Support Anytime</h3>
            <p>Available 24/7 whenever you need someone to talk.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Ready to take the first step?</h2>
        <p>
          Whether you prefer AI support or human connection, we're here for you.
        </p>

        <Link to="/chatbot">
          <button className="primary-btn">Start Talking Now</button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div>💙 Daroonnas</div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/psychologists">Psychologists</Link>
          <Link to="/chatbot">AI Support</Link>
        </div>

        <p>©️ 2025 Daroonnas. All rights reserved.</p>
      </footer>
    </>
  );
}

export default Home;
