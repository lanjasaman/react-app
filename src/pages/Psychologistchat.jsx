// import { useParams, Link } from "react-router-dom";
// import { useState } from "react";

// function PsychologistChat() {
//   const { id } = useParams();

//   const psychologists = [
//     { id: 1, name: "Dr. Sarah Mitchell" },
//     { id: 2, name: "Dr. James Chen" },
//     { id: 3, name: "Dr. Emily Rodriguez" },
//     { id: 4, name: "Dr. Michael Thompson" },
//     { id: 5, name: "Dr. Lisa Park" },
//     { id: 6, name: "Dr. David Williams" },
//     { id: 7, name: "Dr. Ahmed Hassan" },
//     { id: 8, name: "Dr. Noor Al-Karim" },
//     { id: 9, name: "Dr. Omar Ali" },
//   ];

//   const doctor = psychologists.find((doc) => doc.id === parseInt(id));

//   const [messages, setMessages] = useState([
//     {
//       text: `Hello, I'm ${doctor?.name}. How can I support you today?`,
//       sender: "doctor",
//     },
//   ]);

//   const [input, setInput] = useState("");

//   const sendMessage = () => {
//     if (!input.trim()) return;

//     setMessages([...messages, { text: input, sender: "user" }]);
//     setInput("");
//   };

//   return (
//     <div className="chatbot-container">
//       {/* NAVBAR */}
//       <nav className="navbar">
//         <div className="logo">💙 Daroonnas</div>
//         <div className="nav-links">
//           <Link to="/">Home</Link>
//           <Link to="/psychologists">Psychologists</Link>
//         </div>
//       </nav>

//       {/* HEADER */}
//       <div className="chat-header">
//         <div className="chat-icon">👨‍⚕️</div>
//         <h1>Chat with {doctor?.name}</h1>
//         <p>Private and secure conversation</p>
//       </div>

//       {/* CHAT AREA */}
//       <div className="chat-box">
//         {messages.map((msg, index) => (
//           <div
//             key={index}
//             className={`message ${msg.sender === "user" ? "user" : "doctor"}`}
//           >
//             {msg.text}
//           </div>
//         ))}
//       </div>

//       {/* INPUT */}
//       <div className="chat-input">
//         <input
//           type="text"
//           placeholder="Type your message..."
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//         />
//         <button onClick={sendMessage}>➤</button>
//       </div>
//     </div>
//   );
// }

// export default PsychologistChat;
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Home from "./pages/Home";
import Psychologists from "./pages/Psychologists";
import Profile from "./pages/Profile";
import Chatbot from "./pages/Chatbot";
import PsychologistChat from "./pages/PsychologistChat";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/home" element={<Home />} />
        <Route path="/psychologists" element={<Psychologists />} />
        <Route path="/psychologists/:id" element={<Profile />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/chat/:id" element={<PsychologistChat />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
