//--------------------------------
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import { useState } from "react";

// import Welcome from "./pages/Welcome";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Home from "./pages/Home";
// import Psychologists from "./pages/Psychologists";
// import Profile from "./pages/Profile";
// import Chatbot from "./pages/Chatbot";
// import PsychologistChat from "./pages/PsychologistChat";

// function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [role, setRole] = useState("");

//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* PUBLIC */}
//         <Route path="/" element={<Welcome />} />

//         <Route
//           path="/login"
//           element={<Login setIsLoggedIn={setIsLoggedIn} setRole={setRole} />}
//         />

//         <Route path="/register" element={<Register />} />

//         {/* CLIENT */}
//         <Route
//           path="/home"
//           element={
//             isLoggedIn && role === "client" ? <Home /> : <Navigate to="/" />
//           }
//         />

//         <Route
//           path="/psychologists"
//           element={
//             isLoggedIn && role === "client" ? (
//               <Psychologists />
//             ) : (
//               <Navigate to="/" />
//             )
//           }
//         />

//         <Route
//           path="/psychologists/:id"
//           element={
//             isLoggedIn && role === "client" ? <Profile /> : <Navigate to="/" />
//           }
//         />

//         <Route
//           path="/chatbot"
//           element={
//             isLoggedIn && role === "client" ? <Chatbot /> : <Navigate to="/" />
//           }
//         />

//         {/* PSYCHOLOGIST */}
//         <Route
//           path="/psychologist"
//           element={
//             isLoggedIn && role === "psychologist" ? (
//               <PsychologistChat />
//             ) : (
//               <Navigate to="/" />
//             )
//           }
//         />

//         {/* ADMIN */}
//         <Route
//           path="/admin"
//           element={
//             isLoggedIn && role === "admin" ? (
//               <h1 style={{ textAlign: "center" }}>Admin Dashboard</h1>
//             ) : (
//               <Navigate to="/" />
//             )
//           }
//         />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;
// //------------------------------------------------
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Welcome from "./pages/Welcome";
// import Home from "./pages/Home";
// import Psychologists from "./pages/Psychologists";
// import Profile from "./pages/Profile";
// import Chatbot from "./pages/Chatbot";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* First page */}
//         <Route path="/" element={<Welcome />} />

//         {/* Main pages */}
//         <Route path="/home" element={<Home />} />
//         <Route path="/psychologists" element={<Psychologists />} />
//         <Route path="/psychologists/:id" element={<Profile />} />
//         <Route path="/chatbot" element={<Chatbot />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Welcome from "./pages/Welcome";
// import Home from "./pages/Home";
// import Psychologists from "./pages/Psychologists";
// import Profile from "./pages/Profile";
// import Chatbot from "./pages/Chatbot";
// import PsychologistChat from "./pages/PsychologistChat";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Welcome />} />
//         <Route path="/home" element={<Home />} />
//         <Route path="/psychologists" element={<Psychologists />} />
//         <Route path="/psychologists/:id" element={<Profile />} />
//         <Route path="/chatbot" element={<Chatbot />} />
//         <Route path="/chat/:id" element={<PsychologistChat />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Home from "./pages/Home";
import Psychologists from "./pages/Psychologists";
import Profile from "./pages/Profile";
import Chatbot from "./pages/Chatbot";
// import PsychologistChat from "./pages/PsychologistChat";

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
