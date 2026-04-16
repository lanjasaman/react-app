import { Link } from "react-router-dom";

function Psychologists() {
  const psychologists = [
    {
      id: 1,
      name: "Dr. Sarah Mitchell",
      field: "Anxiety & Depression",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: 2,
      name: "Dr. James Chen",
      field: "Trauma & PTSD",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      field: "Relationship Counseling",
      img: "https://randomuser.me/api/portraits/women/65.jpg",
    },
    {
      id: 4,
      name: "Dr. Michael Thompson",
      field: "Stress Management",
      img: "https://randomuser.me/api/portraits/men/75.jpg",
    },
    {
      id: 5,
      name: "Dr. Lisa Park",
      field: "Family Therapy",
      img: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      id: 6,
      name: "Dr. David Williams",
      field: "Cognitive Behavioral Therapy",
      img: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    {
      id: 7,
      name: "Dr. Ahmed Hassan",
      field: "OCD Specialist",
      img: "https://randomuser.me/api/portraits/men/12.jpg",
    },
    {
      id: 8,
      name: "Dr. Noor Al-Karim",
      field: "Child Psychology",
      img: "https://randomuser.me/api/portraits/women/12.jpg",
    },
    {
      id: 9,
      name: "Dr. Omar Ali",
      field: "Addiction Counseling",
      img: "https://randomuser.me/api/portraits/men/22.jpg",
    },
  ];

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">💙 Daroonnas</div>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/psychologists">Psychologists</Link>

          <Link to="/chatbot">
            <button className="primary-btn">Talk to Daroonnas</button>
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <div className="hero small">
        <h1>Our Psychologists</h1>
        <p>
          Connect with experienced, licensed mental health professionals who are
          dedicated to supporting your journey to wellness.
        </p>

        <div className="ai-box">
          <Link to="/chatbot">Prefer AI support? Talk to Daroonnas →</Link>
        </div>
      </div>

      {/* GRID */}
      <div className="grid">
        {psychologists.map((doc) => (
          <div className="card" key={doc.id}>
            <img className="avatar" src={doc.img} alt={doc.name} />

            <h3>{doc.name}</h3>
            <p>{doc.field}</p>

            <div className="icons">
              <span>🔗</span>
              <span>💬</span>
              <span>✉️</span>
            </div>

            {/* VIEW PROFILE */}
            <Link to={`/psychologists/${doc.id}`}>
              <button className="outline-btn">View Profile</button>
            </Link>

            {/* START CHAT WITH DOCTOR */}
            <Link to={`/chat/${doc.id}`}>
              <button className="primary-btn">Start a Conversation</button>
            </Link>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <div>💙 Daroonnas</div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/psychologists">Psychologists</Link>
          <Link to="/chatbot">AI Support</Link>
        </div>

        <p>© 2025 Daroonnas. All rights reserved.</p>
      </footer>
    </>
  );
}

export default Psychologists;
