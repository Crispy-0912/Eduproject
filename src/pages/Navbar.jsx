import "../styles/navbar.css";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="navbar">
      <h2 className="brand">Educonnekt</h2>
      <div className="nav-search">
        <i className="fa-solid fa-magnifying-glass"></i>
        <input type="text" placeholder="Search" />
      </div>

      <div className="nav-items">
        <NavLink
          to="/home"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          🏠 Home
        </NavLink>

        <NavLink
          to="/network"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          👥 Network
        </NavLink>

        <NavLink
          to="/messages"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          💬 Messages
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          👤 Profile
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
