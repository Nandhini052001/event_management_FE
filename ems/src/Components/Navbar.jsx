import React from "react";
import { Link } from "react-router-dom";
import { FaCalendarAlt, FaUsers, FaSignOutAlt,FaDashcube } from "react-icons/fa"; // Icons

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-gradient shadow-sm"
         style={{ backgroundColor: "linear-gradient(90deg, #1e3c72, #2a5298)" }}>
      <div className="container-fluid">
    
        <Link className="navbar-brand fw-bold fs-4 d-flex align-items-center text-primary" to="/">
          <FaCalendarAlt className="me-2" />
          Event Management
        </Link>

       
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link d-flex align-items-center text-black" to="/Dashboard">
                <FaDashcube className="me-2" />
                Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link d-flex align-items-center text-black" to="/Events">
                <FaCalendarAlt className="me-2" />
                Events
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link d-flex align-items-center text-black" to="/Attendees">
                <FaUsers className="me-2" />
                Attendees
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link d-flex align-items-center text-danger fw-bold"
                to="/"
              >
                <FaSignOutAlt className="me-2" />
                Logout
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
