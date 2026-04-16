// import { useNavigate } from "react-router-dom";

// function Login({ setIsLoggedIn }) {
//   const navigate = useNavigate();

//   const handleLogin = () => {
//     setIsLoggedIn(true);
//     navigate("/home");
//   };

//   return (
//     <div className="hero">
//       <h1>Login</h1>

//       <input placeholder="Email" style={{ margin: "10px", padding: "10px" }} />
//       <br />
//       <input
//         placeholder="Password"
//         type="password"
//         style={{ margin: "10px", padding: "10px" }}
//       />

//       <br />
//       <button className="primary-btn" onClick={handleLogin}>
//         Login
//       </button>
//     </div>
//   );
// }

// export default Login;
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsLoggedIn, setRole }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (data.success) {
      setIsLoggedIn(true);
      setRole(data.role);

      if (data.role === "admin") navigate("/admin");
      else if (data.role === "psychologist") navigate("/psychologist");
      else navigate("/home");
    } else {
      alert("Invalid login");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Login</h2>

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

        <button className="primary-btn" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;
