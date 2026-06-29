import { NavLink } from "react-router-dom";
import { appConfig } from "../../config";
import "./Navbar.css";

const NAV_ITEMS = [
  { path: "/", label: "Home" },
  { path: "/squares", label: "Squares" },
  { path: "/cubes", label: "Cubes" },
  { path: "/factorials", label: "Factorials" },
  { path: "/tables", label: "Tables" },
  { path: "/hybrid", label: "Hybrid" },
  { path: "/alphabet", label: "Alphabet" },
];

export default function Navbar() {
  return (
    <nav
      className="navbar glass-navbar"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="navbar-inner">
        <NavLink
          to="/"
          className="navbar-logo"
          aria-label={`${appConfig.appName} Home`}
        >
          <span className="navbar-logo-icon" aria-hidden="true">
            🧮
          </span>
          <span className="navbar-logo-text text-gradient">
            {appConfig.appName}
          </span>
        </NavLink>

        <div className="navbar-links">
          {NAV_ITEMS.map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `navbar-link${isActive ? " active" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
