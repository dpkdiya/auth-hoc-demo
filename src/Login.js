import React from "react";
import { useNavigate } from "react-router-dom";
export default function Login() {
  const nav = useNavigate();
  function handleLogin() {
    localStorage.setItem("token", "demo-token");
    nav("/dashboard");
  }
  return (
    <div>
      <h2>Login Page</h2>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
