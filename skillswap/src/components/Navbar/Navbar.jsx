import "./Navbar.css";
import { NavLink, useNavigate } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setMenuOpen(false);
    navigate("/login");
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <h2>SkillSwap</h2>
      </div>

      {/* Hamburger Icon */}
      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Navigation Links */}
      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li>
          <NavLink to={ROUTES.HOME} onClick={closeMenu}>
            Home
          </NavLink>
        </li>

        {token && (
          <>
            <li>
              <NavLink to={ROUTES.DASHBOARD} onClick={closeMenu}>
                Dashboard
              </NavLink>
            </li>

            <li>
              <NavLink to={ROUTES.SEARCH} onClick={closeMenu}>
                Search
              </NavLink>
            </li>

            <li>
              <NavLink to={ROUTES.REQUESTS} onClick={closeMenu}>
                Requests
              </NavLink>
            </li>

            <li>
              <NavLink to={ROUTES.CHATS} onClick={closeMenu}>
                💬 Chats
              </NavLink>
            </li>

            <li>
              <NavLink to={ROUTES.PROFILE} onClick={closeMenu}>
                Profile
              </NavLink>
            </li>
          </>
        )}

        {/* Mobile Auth Buttons */}
        <div className="mobile-auth">
          {!token ? (
            <>
              <NavLink to={ROUTES.LOGIN} onClick={closeMenu}>
                <button className="login-btn">Login</button>
              </NavLink>

              <NavLink to={ROUTES.REGISTER} onClick={closeMenu}>
                <button className="register-btn">Register</button>
              </NavLink>
            </>
          ) : (
            <>
              <span className="mobile-user">
                {user?.name}
              </span>

              <button
                className="login-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </ul>

      {/* Desktop Auth Buttons */}
      <div className="auth-buttons">
        {!token ? (
          <>
            <NavLink to={ROUTES.LOGIN}>
              <button className="login-btn">
                Login
              </button>
            </NavLink>

            <NavLink to={ROUTES.REGISTER}>
              <button className="register-btn">
                Register
              </button>
            </NavLink>
          </>
        ) : (
          <>
            <span
              style={{
                marginRight: "15px",
                fontWeight: "600",
              }}
            >
              {user?.name}
            </span>

            <button
              className="login-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;