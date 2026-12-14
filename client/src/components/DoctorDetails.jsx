
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../services/api";

export default function DoctorDetails() {
  // Get doctor ID from URL parameters
  const { doctorId } = useParams();

  // State
  const [doctor, setDoctor] = useState(null);
  const [error, setError] = useState("");

  // Load doctor details from the server
  useEffect(() => {
    api
      .get(`/doctors/${doctorId}`)
      .then((response) => {
        setDoctor(response.data);
      })
      .catch(() => {
        setError(
          "Doctor details are unavailable. The API needs a doctor-by-ID endpoint."
        );
      });
  }, [doctorId]);

  // Component UI
  return (
    <section className="card">
      {error && (
        <p>{error}</p>
      )}

      {doctor ? (
        <>
          <div className="avatar">
            ✚
          </div>

          <h1>{doctor.name}</h1>

          <p>{doctor.specialty}</p>

          <p>
            Experience:{" "}
            {doctor.experience || "Not specified"}
          </p>

          <p>
            Consultation fee:{" "}
            {doctor.consultationFee || "Not specified"}
          </p>

          <p>
            Clinic:{" "}
            {doctor.clinic || "Not specified"}
          </p>

          <Link
            className="button"
            to={`/booking-confirmation?doctor=${doctor._id}`}
          >
            Book Appointment
          </Link>
        </>
      ) : (
        !error && (
          <p>Loading doctor details…</p>
        )
      )}
    </section>
  );
}
