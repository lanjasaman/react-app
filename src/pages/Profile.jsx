import { useParams, Link } from "react-router-dom";

function Profile() {
  const { id } = useParams();

  const psychologists = [
    {
      id: 1,
      name: "Dr. Sarah Mitchell",
      field: "Anxiety & Depression",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
      exp: "10+ years",
      degree: "PhD, Clinical Psychology",
      about:
        "Specialist in anxiety and depression helping clients build emotional resilience.",
    },
    {
      id: 2,
      name: "Dr. James Chen",
      field: "Trauma & PTSD",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
      exp: "12+ years",
      degree: "Psy.D, Clinical Psychology",
      about:
        "Specializes in trauma recovery and PTSD treatment using evidence-based methods.",
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      field: "Relationship Counseling",
      img: "https://randomuser.me/api/portraits/women/65.jpg",
      exp: "8+ years",
      degree: "Master’s, Counseling Psychology",
      about:
        "Helps individuals and couples improve communication and emotional connection.",
    },
    {
      id: 4,
      name: "Dr. Michael Thompson",
      field: "Stress Management",
      img: "https://randomuser.me/api/portraits/men/75.jpg",
      exp: "15+ years",
      degree: "PhD, Behavioral Psychology",
      about: "Focuses on stress reduction and emotional balance.",
    },
    {
      id: 5,
      name: "Dr. Lisa Park",
      field: "Family Therapy",
      img: "https://randomuser.me/api/portraits/women/68.jpg",
      exp: "9+ years",
      degree: "PhD, Family Psychology",
      about: "Helps families improve relationships and communication.",
    },
    {
      id: 6,
      name: "Dr. David Williams",
      field: "Cognitive Behavioral Therapy",
      img: "https://randomuser.me/api/portraits/men/45.jpg",
      exp: "11+ years",
      degree: "Master’s, CBT",
      about:
        "Specialist in cognitive behavioral therapy, helping clients change negative thinking patterns.",
    },
    {
      id: 7,
      name: "Dr. Ahmed Hassan",
      field: "OCD Specialist",
      img: "https://randomuser.me/api/portraits/men/12.jpg",
      exp: "13+ years",
      degree: "PhD, Clinical Psychology",
      about:
        "Expert in treating OCD and intrusive thoughts with structured therapy approaches.",
    },
    {
      id: 8,
      name: "Dr. Noor Al-Karim",
      field: "Child Psychology",
      img: "https://randomuser.me/api/portraits/women/12.jpg",
      exp: "7+ years",
      degree: "Master’s, Child Psychology",
      about:
        "Focuses on children’s emotional development and behavioral support.",
    },
    {
      id: 9,
      name: "Dr. Omar Ali",
      field: "Addiction Counseling",
      img: "https://randomuser.me/api/portraits/men/22.jpg",
      exp: "14+ years",
      degree: "PhD, Behavioral Psychology",
      about:
        "Helps individuals overcome addiction and rebuild their lives with structured recovery plans.",
    },
  ];

  const psychologist = psychologists.find((doc) => doc.id === parseInt(id));

  if (!psychologist) {
    return <h2 style={{ textAlign: "center" }}>Profile not found</h2>;
  }

  return (
    <div className="profile-page">
      <Link to="/psychologists" className="back-link">
        ← Back to Psychologists
      </Link>

      {/* TOP */}
      <div className="profile-top">
        <img src={psychologist.img} alt={psychologist.name} />

        <div>
          <h1>{psychologist.name}</h1>
          <h3 className="field">{psychologist.field}</h3>

          <div className="info">
            <span>⏱ {psychologist.exp}</span>
            <span>🎓 {psychologist.degree}</span>
          </div>

          <div className="icons">
            <span>🔗</span>
            <span>🐦</span>
            <span>✉️</span>
          </div>

          {/* GO TO CHAT */}
          <Link to={`/chat/${psychologist.id}`}>
            <button className="primary-btn">Start a Conversation</button>
          </Link>
        </div>
      </div>

      {/* CONTENT */}
      <div className="profile-content">
        <div className="left">
          <div className="box">
            <h3>💙 About</h3>
            <p>{psychologist.about}</p>
          </div>

          <div className="box">
            <h3>📘 My Approach</h3>
            <p>
              "Healing is a journey, and I’m here to guide you every step of the
              way. Together, we’ll work at your pace to build resilience and
              overcome challenges."
            </p>
          </div>
        </div>

        <div className="right">
          <div className="box">
            <h3>🎯 Specialties</h3>
            <div className="tags">
              <span>{psychologist.field}</span>
              <span>Therapy</span>
              <span>Support</span>
            </div>
          </div>

          <div className="box center">
            <p>Ready to start your journey?</p>
            <Link to={`/chat/${psychologist.id}`}>
              <button className="primary-btn">Start a Conversation</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
