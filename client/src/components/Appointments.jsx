import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { api } from "../services/api";

export default function Appointments() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();

  async function load() {
    setLoading(true);
    setError("");

    try {
      // The API returns only appointments owned by the logged-in account.
      const response = await api.get("/appointments");
      setItems(response.data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("medicare_token");
        localStorage.removeItem("medicare_user");
        navigate("/login", {
          replace: true,
          state: { from: location },
        });
        return;
      }

      setError(
        err.response?.data?.message ||
          "Unable to load appointments. Check server connection."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // Load the signed-in patient's appointments when this page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function cancel(id) {
    if (!window.confirm("Cancel this appointment?")) {
      return;
    }

    try {
      await api.delete(`/appointments/${id}`);
      setItems((previous) =>
        previous.filter((appointment) => appointment._id !== id)
      );
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("medicare_token");
        localStorage.removeItem("medicare_user");
        navigate("/login", { replace: true });
        return;
      }

      setError(
        err.response?.data?.message || "Cancellation failed."
      );
    }
  }

  return (
    <>
      <div className="section-heading">
        <p className="eyebrow">YOUR VISITS</p>
        <h1>My Appointments</h1>
      </div>

      {error && <p role="alert">{error}</p>}

      {loading ? (
        <p className="muted">Loading your appointments...</p>
      ) : items.length === 0 && !error ? (
        <p className="muted">You do not have any appointments yet.</p>
      ) : (
        <div className="cards">
          {items.map((appointment) => (
            <article className="card" key={appointment._id}>
              <h3>{appointment.patientName}</h3>

              <p>
                Doctor: {appointment.doctor?.name || "Assigned doctor"}
              </p>

              <p>{new Date(appointment.date).toLocaleString()}</p>
              <p>Status: {appointment.status}</p>

              <div className="row">
                <Link
                  className="button"
                  to={`/appointments/${appointment._id}/edit`}
                >
                  Edit
                </Link>

                <button
                  type="button"
                  className="button"
                  onClick={() => cancel(appointment._id)}
                >
                  Cancel
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
