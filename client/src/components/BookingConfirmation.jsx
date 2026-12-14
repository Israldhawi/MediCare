import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { api } from "../services/api";

export default function BookingConfirmation() {
  const [params] = useSearchParams();
  const doctorId = params.get("doctor");

  const [doctor, setDoctor] = useState(null);
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(null);

  // Registration/login stores the profile summary in localStorage.
  const savedUser = JSON.parse(
    localStorage.getItem("medicare_user") || "null"
  );

  useEffect(() => {
    if (!doctorId) {
      setError("Please choose a doctor before booking.");
      return;
    }

    api
      .get(`/doctors/${doctorId}`)
      .then((response) => setDoctor(response.data))
      .catch(() => setError("Doctor could not be loaded."));
  }, [doctorId]);

  async function submit(e) {
    e.preventDefault();
    setError("");

    try {
      // The backend assigns this appointment to the authenticated user
      // and reads the patient's name/email from that user's account.
      const response = await api.post("/appointments", {
        doctor: doctorId,
        date,
        reason,
      });

      setSuccess(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed.");
    }
  }

  if (success) {
    return (
      <section className="form">
        <div className="avatar">✓</div>
        <p className="eyebrow">BOOKING CONFIRMED</p>
        <h1>Appointment request saved</h1>

        <p>Doctor: {success.doctor?.name || doctor?.name}</p>
        <p>Date: {new Date(success.date).toLocaleString()}</p>
        <p>Status: {success.status}</p>

        <Link className="button" to="/appointments">
          My Appointments
        </Link>
      </section>
    );
  }

  return (
    <section className="form">
      <p className="eyebrow">BOOK YOUR VISIT</p>
      <h1>Booking Confirmation</h1>

      {doctor && (
        <p>
          Doctor: <b>{doctor.name}</b> — {doctor.specialty}
        </p>
      )}

      {error && <p role="alert">{error}</p>}

      <form onSubmit={submit}>
        <label>
          Patient name
          <input required readOnly value={savedUser?.name || ""} />
        </label>

        <label>
          Email
          <input
            type="email"
            required
            readOnly
            value={savedUser?.email || ""}
          />
        </label>

        <label>
          Date and time
          <input
            type="datetime-local"
            required
            min={new Date(Date.now() + 60000)
              .toISOString()
              .slice(0, 16)}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>

        <label>
          Reason for visit
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Reason for consultation"
          />
        </label>

        <button className="button" disabled={!doctorId || !doctor}>
          Confirm Booking
        </button>
      </form>
    </section>
  );
}
