import React, { useState } from "react";
import "./Register.css";

const Register = () => {
  const [userName, setUserName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const register = async (e) => {
    e.preventDefault();
    setError("");

    let register_url = window.location.origin + "/djangoapp/register";

    const res = await fetch(register_url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userName: userName,
        firstName: firstName,
        lastName: lastName,
        email: email,
        password: password,
      }),
    });

    const json = await res.json();
    if (json.status) {
      sessionStorage.setItem("username", json.userName);
      window.location.href = window.location.origin;
    } else if (json.error) {
      setError(json.error);
    }
  };

  return (
    <div className="register_container" style={{ maxWidth: "450px", margin: "40px auto", padding: "24px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h2 style={{ marginBottom: "20px", textAlign: "center" }}>Sign Up</h2>
      {error && <div style={{ color: "red", marginBottom: "12px" }}>{error}</div>}
      <form onSubmit={register}>
        <div style={{ marginBottom: "14px" }}>
          <label htmlFor="username" style={{ display: "block", marginBottom: "6px" }}>Username</label>
          <input
            id="username"
            type="text"
            name="username"
            placeholder="Enter Username"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "14px" }}>
          <label htmlFor="firstName" style={{ display: "block", marginBottom: "6px" }}>First Name</label>
          <input
            id="firstName"
            type="text"
            name="first_name"
            placeholder="Enter First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "14px" }}>
          <label htmlFor="lastName" style={{ display: "block", marginBottom: "6px" }}>Last Name</label>
          <input
            id="lastName"
            type="text"
            name="last_name"
            placeholder="Enter Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "14px" }}>
          <label htmlFor="email" style={{ display: "block", marginBottom: "6px" }}>Email</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "18px" }}>
          <label htmlFor="password" style={{ display: "block", marginBottom: "6px" }}>Password</label>
          <input
            id="password"
            type="password"
            name="psw"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <button
          type="submit"
          style={{ width: "100%", padding: "10px", backgroundColor: "#0d6efd", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
