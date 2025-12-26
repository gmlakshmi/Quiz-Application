import React, { useState } from "react";

function Signup({ onSignup }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8080/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.toLowerCase().trim(), // FIXED: lowercase + trim
          password: form.password
        })
      });
      if (res.ok) {
        const user = await res.json();
        alert("Signup Success!");
        setForm({ name: "", email: "", password: "" });
        onSignup(user);
      } else {
        alert("Signup Failed - Email may already exist");
      }
    } catch (error) {
      alert("Signup Error - Check backend connection");
      console.error("Signup error:", error);
    }
  };

  return (
    <div>
      <h2 className="form-title">Signup</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="signup-name">Name</label>
        <input 
          name="name" 
          id="signup-name" 
          placeholder="Name" 
          value={form.name} 
          onChange={handleChange} 
          required 
        />
        <label htmlFor="signup-email">Email</label>
        <input 
          name="email" 
          id="signup-email" 
          type="email" 
          placeholder="Email" 
          value={form.email} 
          onChange={handleChange} 
          required 
        />
        <label htmlFor="signup-password">Password</label>
        <input 
          name="password" 
          id="signup-password" 
          type="password" 
          placeholder="Password" 
          value={form.password} 
          onChange={handleChange} 
          required 
        />
        <button type="submit">Signup</button>
      </form>
    </div>
  );
}

export default Signup;
