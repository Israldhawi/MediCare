
import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function Clinics() {
  const [clinics, setClinics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [coords, setCoords] = useState(null);
  const [locationError, setLocationError] = useState("");

  // Load clinics from MongoDB
  useEffect(() => {
    let active = true;

    async function fetchClinics() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/clinics");

        if (active) {
          setClinics(response.data);
        }
      } catch (err) {
        if (active) {
          setError(
            "Unable to load clinics. Please check your server connection."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchClinics();

    return () => {
      active = false;
    };
  }, []);

  // Get user's current location
  function getLocation() {
    setLocationError("");

    if (!navigator.geolocation) {
      setLocationError(
        "Your browser does not support location services."
      );
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => {
        setLocationError(
          "Location permission denied. Please allow location access."
        );
      }
    );
  }

  // Calculate distance between user and clinic
  function calculateDistance(clinic) {
    if (!coords || !clinic.location?.coordinates) {
      return null;
    }

    const [lng, lat] = clinic.location.coordinates;

    if (lat === 0 && lng === 0) {
      return null;
    }

    const toRadians = (value) => (value * Math.PI) / 180;

    const dLat = toRadians(lat - coords.lat);
    const dLng = toRadians(lng - coords.lng);

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRadians(coords.lat)) *
        Math.cos(toRadians(lat)) *
        Math.sin(dLng / 2) ** 2;

    return (
      6371 *
      2 *
      Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    );
  }

  return (
    <section className="clinics-page">

      {/* Page heading */}
      <div className="section-heading">
        <p className="eyebrow">MEDICARE LOCATIONS</p>

        <h1>Our Clinics</h1>

        <p className="muted">
          Find a clinic near you and get the healthcare services
          you need.
        </p>

        <button
          type="button"
          className="button"
          onClick={getLocation}
        >
          Find Clinics Near Me
        </button>

        {locationError && (
          <p className="error-message">{locationError}</p>
        )}

        {coords && (
          <p className="success-message">
            Your location has been detected successfully.
          </p>
        )}
      </div>

      {/* Loading */}
      {loading && <p>Loading clinics...</p>}

      {/* Error */}
      {error && <p className="error-message">{error}</p>}

      {/* Clinics list */}
      {!loading && !error && clinics.length > 0 && (
        <div className="cards">

          {clinics.map((clinic) => {
            const clinicDistance = calculateDistance(clinic);

            return (
              <article className="card clinic-card" key={clinic._id}>

                {/* Clinic icon */}
                <div className="clinic-icon">
                  <span>✚</span>
                </div>

                {/* Clinic information */}
                <h3>{clinic.name}</h3>

                <p>
                  <strong>Address:</strong>
                  <br />
                  {clinic.address}
                </p>

                <p>
                  <strong>Phone:</strong>
                  <br />
                  {clinic.phone}
                </p>

                {/* Opening status */}
                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    className={
                      clinic.isOpen
                        ? "clinic-open"
                        : "clinic-closed"
                    }
                  >
                    {clinic.isOpen ? "Open" : "Closed"}
                  </span>
                </p>

                {/* Distance */}
                {clinicDistance !== null && (
                  <p>
                    <strong>Distance:</strong>{" "}
                    {clinicDistance.toFixed(1)} km away
                  </p>
                )}

                {/* Google Maps link */}
                <a
                  className="button"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    clinic.address
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Location
                </a>

              </article>
            );
          })}

        </div>
      )}

      {/* No clinics */}
      {!loading && !error && clinics.length === 0 && (
        <div className="card empty-state">
          <h3>No Clinics Available</h3>
          <p>There are currently no clinics registered.</p>
        </div>
      )}

    </section>
  );
}
