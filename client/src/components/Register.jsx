import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { api } from "../services/api";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  async function submit(e) {
    e.preventDefault();
    setError("");

    try {
      const response = await api.post("/auth/register", {
        name,
        email,
        password,
      });

      localStorage.setItem("medicare_token", response.data.token);
      localStorage.setItem(
        "medicare_user",
        JSON.stringify(response.data.user)
      );

      const from = location.state?.from;
      const destination = from
        ? `${from.pathname || "/"}${from.search || ""}${from.hash || ""}`
        : "/profile";

      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    }
  }

  return (
    <section className="form auth-form">
      <p className="eyebrow">JOIN MEDICARE</p>
      <h1>Create Account</h1>

      {error && <p role="alert">{error}</p>}

      <form onSubmit={submit}>
        <label>
          Full name
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
          />
        </label>

        <label>
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            required
            minLength="8"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 8 characters"
          />
        </label>

        <button className="button">Register</button>
      </form>

      <p>
        Already have an account?{" "}
        <Link to="/login" state={location.state}>
          Login
        </Link>
      </p>
    </section>
  );
}
