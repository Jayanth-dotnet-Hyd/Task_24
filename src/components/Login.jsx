import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});   

  const navigate = useNavigate();

  function OnLogin() {
    const e = {}; 

    
    if (email.trim() === "") {
      e.email = "Email is required";
    }

   
    if (password.length < 6) {
      e.password = "Password must be at least 6 characters";
    }

    
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }

   
    localStorage.setItem("token", "true");
    navigate("/dashboard");
  }

  return (
    <>
      <h1>Login Page</h1>

      <div>
        <input
          type="email"
          value={email}
          placeholder="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
      </div>

      <div>
        <input
          type="password"
          value={password}
          placeholder="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        
        {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
      </div>

      <button onClick={OnLogin}>Login</button>
    </>
  );
}

export default Login;
