import { useState } from "react";
import apiClient from "../api/client";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleRegister(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await apiClient.post("/auth/register", {
        name,
        email,
        password,
      });

      // Save token
      localStorage.setItem("token", res.data.token);

      alert("Account created");
      navigate("/home");
    } catch (err) {
      setError("Email already exists");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <h1>Register</h1>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button disabled={loading}>
          {loading ? "Loading..." : "Create account"}
        </button>
      </form>

      <p onClick={() => navigate("/login")} className="link">
        Already have an account? Login
      </p>
    </div>
  );
}