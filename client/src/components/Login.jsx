import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { api } from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  async function submit(e) {
    e.preventDefault();
    setError("");

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("medicare_token", response.data.token);
      localStorage.setItem(
        "medicare_user",
        JSON.stringify(response.data.user)
      );

      // Return to the private page the visitor originally requested.
      const from = location.state?.from;
      const destination = from
        ? `${from.pathname || "/"}${from.search || ""}${from.hash || ""}`
        : "/profile";

      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Login failed.");
    }
  }

  return (
    <section className="form auth-form">
      <p className="eyebrow">WELCOME BACK</p>
      <h1>Login</h1>

      {error && <p role="alert">{error}</p>}

      <form onSubmit={submit}>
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
          />
        </label>

        <button className="button">Login</button>
      </form>

      <p>
        New to MediCare?{" "}
        <Link to="/register" state={location.state}>
          Create an account
        </Link>
      </p>
    </section>
  );
}
