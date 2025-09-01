import React from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/login"); // go to login page
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Registration Page</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" /><br /><br />
        <input type="email" placeholder="Email" /><br /><br />
        <input type="password" placeholder="Password" /><br /><br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
