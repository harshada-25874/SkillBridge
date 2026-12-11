import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const [userType, setUserType] = useState(
    localStorage.getItem("userType") || ""
  );

  useEffect(() => {
    setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    setUserType(localStorage.getItem("userType") || "");
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userType");
    localStorage.removeItem("skillbridgeUser");
    localStorage.removeItem("skillbridgeRemember");

    setIsLoggedIn(false);
    setUserType("");

    navigate("/");
  };

  return (
    <nav className="navbar">

      {/* LOGO */}
      <Link to="/" className="navbar-logo">
        SkillBridge
      </Link>

      <div className="navbar-links">

        {/* COMMON LINKS */}
        <Link to="/">Home</Link>

          {/*

        <Link to="/jobs">Jobs</Link>

        <Link to="/internships">Internships</Link>
        */}



   




        {/* ================= STUDENT ================= */}

        {/* ================= STUDENT ================= */}

{isLoggedIn && userType === "student" && (
  <>
    <Link to="/student-dashboard">
      Dashboard
    </Link>

    <button
      onClick={handleLogout}
      className="logout-btn"
    >
      Logout
    </button>
  </>
)}

        {/* ================= COMPANY ================= */}

        {isLoggedIn && userType === "company" && (
          <>
            <Link to="/company-dashboard">
              Dashboard
            </Link>

            <button
              onClick={handleLogout}
              className="logout-btn"
            >
              Logout
            </button>
          </>
        )}


        {/* ================= ADMIN ================= */}

        {isLoggedIn && userType === "admin" && (
          <>
            <Link to="/admin-dashboard">
              Admin Dashboard
            </Link>

            <button
              onClick={handleLogout}
              className="logout-btn"
            >
              Logout
            </button>
          </>
        )}

        
        {isLoggedIn && (
          <Link to="/notifications"
      className="notification-nav-btn">
      🔔
     </Link>
    )}


        {/* ================= NOT LOGGED IN ================= */}

        {!isLoggedIn && (
          <Link
            to="/login"
            className="login-btn"
          >
            Login
          </Link>
        )}

      </div>
    </nav>
  );
};

export default Navbar;