import {
  NavLink,
  Routes,
  Route,
  useNavigate,
  Navigate,
  useLocation,
} from "react-router-dom";
import { useState } from "react";

import medicareLogo from "./Pic/Blue Heart ECG App Icon.png";
import "./styles.css";

// Import components
import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/Register";
import Doctors from "./components/Doctors";
import DoctorDetails from "./components/DoctorDetails";
import BookingConfirmation from "./components/BookingConfirmation";
import Appointments from "./components/Appointments";
import EditAppointment from "./components/EditAppointment";
import Clinics from "./components/Clinics";
import Profile from "./components/Profile";

// Redirect visitors to login before rendering private pages.
function ProtectedRoute({ children }) {
  const location = useLocation();
  const token = localStorage.getItem("medicare_token");

  if (!token) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return children;
}

// Search component
function SearchBox() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    const searchValue = q.trim();

    if (searchValue) {
      navigate(`/doctors?search=${encodeURIComponent(searchValue)}`);
    } else {
      navigate("/doctors");
    }
  };

  return (
    <form className="search-box" onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Search doctors..."
        aria-label="Search doctors"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      <button type="submit" className="button">
        Search
      </button>
    </form>
  );
}

// Navigation component
function Navigation() {
  // useLocation makes the menu re-check localStorage after login/logout navigation.
  useLocation();
  const isLoggedIn = Boolean(localStorage.getItem("medicare_token"));

  return (
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/doctors">Doctors</NavLink>
      <NavLink to="/clinics">Clinics</NavLink>
      {isLoggedIn && (
        <>
          <NavLink to="/appointments">My Appointments</NavLink>
          <NavLink to="/profile">Profile</NavLink>
        </>
      )}
      {!isLoggedIn && (
        <>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Register</NavLink>
        </>
      )}
    </nav>
  );
}

// Main application component
export default function App() {
  return (
    <>
      <header>
        <NavLink className="brand" to="/">
          <img
            src={medicareLogo}
            alt="MediCare Logo"
            className="navbar-logo"
          />
          <span>MediCare</span>
        </NavLink>

        <Navigation />
        <SearchBox />
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route
            path="/doctors/:doctorId"
            element={<DoctorDetails />}
          />

          <Route
            path="/booking-confirmation"
            element={
              <ProtectedRoute>
                <BookingConfirmation />
              </ProtectedRoute>
            }
          />

          <Route
            path="/appointments"
            element={
              <ProtectedRoute>
                <Appointments />
              </ProtectedRoute>
            }
          />

          <Route
            path="/appointments/:appointmentId/edit"
            element={
              <ProtectedRoute>
                <EditAppointment />
              </ProtectedRoute>
            }
          />

          <Route path="/clinics" element={<Clinics />} />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<h2>Page not found!</h2>} />
        </Routes>
      </main>

      <footer>
        <p>MediCare Clinic Appointment System</p>
      </footer>
    </>
  );
}
