//---------------------------------------
// import { useNavigate } from "react-router-dom";

// function Register({ setIsLoggedIn }) {
//   const navigate = useNavigate();

//   const handleRegister = () => {
//     setIsLoggedIn(true);
//     navigate("/home");
//   };

//   return (
//     <div className="hero">
//       <h1>Register</h1>

//       <input placeholder="Name" style={{ margin: "10px", padding: "10px" }} />
//       <br />
//       <input placeholder="Email" style={{ margin: "10px", padding: "10px" }} />
//       <br />
//       <input
//         placeholder="Password"
//         type="password"
//         style={{ margin: "10px", padding: "10px" }}
//       />

//       <br />
//       <button className="primary-btn" onClick={handleRegister}>
//         Register
//       </button>
//     </div>
//   );
// }

// export default Register;
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("client");

  const navigate = useNavigate();

  const handleRegister = async () => {
    await fetch("http://localhost:5000/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password, role }),
    });

    navigate("/login");
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Register</h2>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <select onChange={(e) => setRole(e.target.value)}>
          <option value="client">Client</option>
          <option value="psychologist">Psychologist</option>
          <option value="admin">Admin</option>
        </select>

        <button className="primary-btn" onClick={handleRegister}>
          Register
        </button>
      </div>
    </div>
  );
}

export default Register;
