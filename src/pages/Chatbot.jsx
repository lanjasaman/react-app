import { Link } from "react-router-dom";
import { useState } from "react";

function Chatbot() {
  const [messages, setMessages] = useState([
    {
      text: "Hello! I'm Daroonnas, your supportive companion. This is a safe, private space where you can share what's on your mind. How are you feeling today?",
      sender: "bot",
    },
    {
      text: "I appreciate you trusting me with this. Would you like to explore some coping strategies together, or would you prefer I just listen?",
      sender: "bot",
    },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages([...messages, { text: input, sender: "user" }]);
    setInput("");
  };

  return (
    <div className="chatbot-container">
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

      {/* HEADER */}
      <div className="chat-header">
        <div className="chat-icon">🤖</div>
        <h1>Talk to Daroonnas</h1>
        <p>A private space to talk freely.</p>
      </div>

      {/* ✅ FIXED WARNING (does NOT move) */}
      <div className="warning-message">
        This is a supportive AI companion. For emergencies, please contact a
        professional.
      </div>

      {/* CHAT AREA */}
      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.sender === "user" ? "user" : "bot"}`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* INPUT */}
      <div className="chat-input">
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={sendMessage}>➤</button>
      </div>
    </div>
  );
}

export default Chatbot;
