import { useEffect, useState } from "react";
import {
  useParams,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { api } from "../services/api";

export default function EditAppointment() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [item, setItem] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/appointments/${appointmentId}`)
      .then((response) => {
        setItem({
          ...response.data,
          date: new Date(response.data.date).toISOString().slice(0, 16),
        });
      })
      .catch((err) => {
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
            "Could not load this appointment. It may not belong to your account."
        );
      });
  }, [appointmentId, location, navigate]);

  async function submit(e) {
    e.preventDefault();
    setError("");

    try {
      await api.put(`/appointments/${appointmentId}`, {
        date: item.date,
        reason: item.reason,
      });

      navigate("/appointments");
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("medicare_token");
        localStorage.removeItem("medicare_user");
        navigate("/login", { replace: true });
        return;
      }

      setError(err.response?.data?.message || "Update failed.");
    }
  }

  return (
    <section className="form">
      <p className="eyebrow">MANAGE YOUR VISIT</p>
      <h1>Edit Appointment</h1>

      {error && <p role="alert">{error}</p>}

      {item && (
        <form onSubmit={submit}>
          <label>
            Patient name
            <input value={item.patientName || ""} readOnly />
          </label>

          <label>
            Appointment date and time
            <input
              type="datetime-local"
              required
              value={item.date}
              onChange={(e) =>
                setItem({ ...item, date: e.target.value })
              }
            />
          </label>

          <label>
            Reason for visit
            <textarea
              value={item.reason || ""}
              onChange={(e) =>
                setItem({ ...item, reason: e.target.value })
              }
            />
          </label>

          <button className="button">Save Changes</button>
        </form>
      )}
    </section>
  );
}
