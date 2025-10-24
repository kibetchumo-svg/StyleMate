import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [showSignup, setShowSignup] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:3005/users")
      .then((res) => res.json())
      .then((users) => {
        const user = users.find(
          (u) =>
            u.email.trim().toLowerCase() === formData.email.trim().toLowerCase() &&
            u.password === formData.password
        );

        if (user) {
          setMessage("✅ Login successful! Redirecting...");
          setShowSignup(false);
          localStorage.setItem("user", JSON.stringify(user)); // ✅ Save user info

          setTimeout(() => navigate("/app"), 1500);
        } else {
          setMessage("❌ Invalid credentials. Please try again.");
          setShowSignup(true);
        }
      })
      .catch(() => {
        setMessage("⚠️ Error connecting to the server.");
        setShowSignup(false);
      });
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h2 className="text-center mb-4">Login</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input
            type="password"
            name="password"
            className="form-control"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button className="btn btn-success w-100" type="submit">
          Login
        </button>
      </form>

      {message && (
        <p className="text-center mt-3" style={{ color: "green" }}>
          {message}
        </p>
      )}

      {showSignup && (
        <p className="text-center mt-2">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            style={{
              color: "blue",
              cursor: "pointer",
              textDecoration: "underline",
            }}
          >
            Sign up here
          </span>
        </p>
      )}
    </div>
  );
}

export default Login;
