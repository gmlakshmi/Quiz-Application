import React, { useState } from "react";

function Login({ onLogin }) {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8080/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email.toLowerCase().trim(), // FIXED: lowercase + trim
          password: form.password
        })
      });
      if (res.ok) {
        const user = await res.json();
        alert("Login Success!");
        setForm({ email: "", password: "" });
        onLogin(user);
      } else {
        alert("Login Failed - Invalid email or password");
        console.log("Login failed with status:", res.status);
      }
    } catch (error) {
      alert("Login Error - Check backend connection");
      console.error("Login error:", error);
    }
  };

  return (
    <div>
      <h2 className="form-title">Login</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="login-email">Email</label>
        <input 
          name="email" 
          id="login-email" 
          type="email" 
          placeholder="Email" 
          value={form.email} 
          onChange={handleChange} 
          required 
        />
        <label htmlFor="login-password">Password</label>
        <input 
          name="password" 
          id="login-password" 
          type="password" 
          placeholder="Password" 
          value={form.password} 
          onChange={handleChange} 
          required 
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
