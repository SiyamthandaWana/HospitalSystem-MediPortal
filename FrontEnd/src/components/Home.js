import React from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import "../index.css";

const Home = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-logo">🏥 MediPortal</div>
        <div className="navbar-links">
          <Link to="/admin" className="nav-link">Users</Link>
          <Link to="/doctor" className="nav-link">Visits</Link>
          <Link to="/assistant" className="nav-link">Patients</Link>
          <button onClick={handleSignOut} className="signout-btn">Sign Out</button>
        </div>
      </nav>

      {/* Body content */}
      <body className="hero-body">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>MediPortal</h1>
          <p>Seamlessly uniting doctors, administrators, and assistants under one secure digital roof — simplifying hospital management and enhancing patient care.</p>
          <p><strong>“Where Technology Heals.”</strong></p>       
        </div>
      </body>
    </>
  );
};

export default Home;
