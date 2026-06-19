import { Link, useLocation } from "react-router-dom";
import { FaTasks, FaMoon, FaSun } from "react-icons/fa";
import { useState, useEffect } from "react";

function Header({ darkMode, setDarkMode }) {
  const [open, setOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location]);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container">

        {/* Logo */}

        <Link className="navbar-brand fw-bold" to="/">
          <FaTasks className="me-2" />
          Assignment Tracker
        </Link>

        {/* Mobile Toggle */}

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}

        <div
          className={`collapse navbar-collapse ${
            open ? "show" : ""
          }`}
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/"
                onClick={() => setOpen(false)}
              >
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/assignments"
                onClick={() => setOpen(false)}
              >
                Assignments
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/about"
                onClick={() => setOpen(false)}
              >
                About
              </Link>
            </li>

            {/* Dark Mode */}

            <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
              <button
                className="btn btn-light btn-sm"
                onClick={() =>
                  setDarkMode(!darkMode)
                }
              >
                {darkMode ? (
                  <FaSun />
                ) : (
                  <FaMoon />
                )}
              </button>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Header;