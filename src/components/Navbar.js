import React from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo"> RateMyStore</h1>
      <div>
        {/* <Link to="/dashboard">Dashboard</Link> */}
        <div> <Link to="/" className="logout-btn">Logout</Link></div>

      </div>
    </nav>
  );
}

export default Navbar;
