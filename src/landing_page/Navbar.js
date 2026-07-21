import React from "react";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom py-3 fixed-top">
      <div className="container">

        {/* Logo */}
        <a className="navbar-brand" href="#">
          <img
            src="images/logo.png"
            alt="Ascent Logo"
            height="40"
          />
        </a>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item mx-2">
              <a className="nav-link" href="#">
                Signup
              </a>
            </li>

            <li className="nav-item mx-2">
              <a className="nav-link" href="#">
                About
              </a>
            </li>

            <li className="nav-item mx-2">
              <a className="nav-link" href="#">
                Products
              </a>
            </li>

            <li className="nav-item mx-2">
              <a className="nav-link" href="#">
                Pricing
              </a>
            </li>

            <li className="nav-item mx-2">
              <a className="nav-link" href="#">
                Contact
              </a>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;