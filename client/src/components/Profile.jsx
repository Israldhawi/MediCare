
import { useEffect, useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  // State
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Load user profile from the server
  useEffect(() => {
    api
      .get("/auth/profile")
      .then((response) => {
        setUser({
          ...response.data,
          dateOfBirth:
            response.data.dateOfBirth?.slice(0, 10) || "",
        });
      })
      .catch(() => {
        setError("Please login to view your profile.");
      });
  }, []);

  // Update profile information
  async function submit(e) {
    e.preventDefault();
    setError("");

    try {
      const response = await api.put(
        "/auth/profile",
        user
      );

      localStorage.setItem(
        "medicare_user",
        JSON.stringify(response.data)
      );

      // Return to the home page after the server confirms the update.
      navigate("/", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message || "Update failed."
      );
    }
  }

  // Logout user
  function logout() {
    localStorage.removeItem("medicare_token");
    localStorage.removeItem("medicare_user");

    navigate("/login");
  }

  // Component UI
  return (
    <section className="form">
      <p className="eyebrow">
        ACCOUNT SETTINGS
      </p>

      <h1>My Profile</h1>

      {error && (
        <p role="alert">
          {error}
        </p>
      )}

      {user && (
        <form onSubmit={submit}>
          <label>
            Full name

            <input
              required
              value={user.name || ""}
              onChange={(e) =>
                setUser({
                  ...user,
                  name: e.target.value,
                })
              }
            />
          </label>

          <label>
            Email

            <input
              type="email"
              readOnly
              value={user.email || ""}
            />
          </label>

          <label>
            Phone number

            <input
              type="tel"
              value={user.phone || ""}
              onChange={(e) =>
                setUser({
                  ...user,
                  phone: e.target.value,
                })
              }
            />
          </label>

          <label>
            Date of birth

            <input
              type="date"
              value={user.dateOfBirth || ""}
              onChange={(e) =>
                setUser({
                  ...user,
                  dateOfBirth: e.target.value,
                })
              }
            />
          </label>

          <button className="button">
            Update Profile
          </button>

          <button
            type="button"
            className="button"
            onClick={logout}
          >
            Logout
          </button>
        </form>
      )}
    </section>
  );
}
