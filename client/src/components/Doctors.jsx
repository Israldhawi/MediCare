
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api } from "../services/api";

// Import doctor pictures
import image1 from "../Pic/image1.png";
import image2 from "../Pic/image2.png";
import image3 from "../Pic/image3.png";
import image4 from "../Pic/image4.png";

// Connect each doctor with their picture
const doctorImages = {
  "Dr. Sarah Ahmed": image1,
  "Dr. Omar Khalid": image2,
  "Dr. Lina Hassan": image3,
  "Dr. Faisal Nasser": image4,
};

const defaultImage = image1;

export default function Doctors() {
  const [params] = useSearchParams();

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Get doctors from the database
  useEffect(() => {
    setLoading(true);
    setError("");

    api
      .get("/doctors", {
        params: {
          search: params.get("search") || "",
        },
      })
      .then((response) => {
        setDoctors(response.data);
      })
      .catch((err) => {
        console.error(err);
        setError(
          "Unable to load doctors. Please check that the server is running."
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, [params]);

  return (
    <section className="doctors-section">

      {/* Page heading */}
      <div className="section-heading">
        <p className="eyebrow">OUR SPECIALISTS</p>
        <h1>Find a Doctor</h1>
        <p>
          Meet our experienced doctors and choose the right specialist
          for your healthcare needs.
        </p>
      </div>

      {/* Loading */}
      {loading && <p>Loading doctors...</p>}

      {/* Error */}
      {error && <p className="error-message">{error}</p>}

      {/* Doctor cards */}
      {!loading && !error && doctors.length > 0 && (
        <div className="cards">

          {doctors.map((doctor) => {
            const image =
              doctor.imageUrl ||
              doctorImages[doctor.name] ||
              defaultImage;

            return (
              <article className="card doctor-card" key={doctor._id}>

                {/* Doctor picture */}
                <Link
                  to={`/doctors/${doctor._id}`}
                  className="doctor-photo-link"
                >
                  <img
                    src={image}
                    alt={doctor.name}
                    className="doctor-photo"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = defaultImage;
                    }}
                  />
                </Link>

                {/* Doctor information */}
                <div className="doctor-information">

                  <h3>{doctor.name}</h3>

                  <p className="doctor-specialty">
                    {doctor.specialty}
                  </p>

                  <p>
                    <strong>Experience:</strong>{" "}
                    {doctor.experience || "Not specified"}
                  </p>

                  <p>
                    <strong>Location:</strong>{" "}
                    {doctor.location ||
                      doctor.clinic ||
                      "Not specified"}
                  </p>

                  <p>
                    <strong>Consultation Fee:</strong>{" "}
                    {doctor.consultationFee
                      ? `${doctor.consultationFee} OMR`
                      : "Not specified"}
                  </p>

                  {/* Doctor details button */}
                  <Link
                    to={`/doctors/${doctor._id}`}
                    className="button"
                  >
                    View Details
                  </Link>

                </div>
              </article>
            );
          })}

        </div>
      )}

      {/* No doctors */}
      {!loading && !error && doctors.length === 0 && (
        <div className="card empty-state">
          <h3>No doctors found</h3>
          <p>Try another search or check again later.</p>

          <Link to="/doctors" className="button">
            Show All Doctors
          </Link>
        </div>
      )}

    </section>
  );
}
