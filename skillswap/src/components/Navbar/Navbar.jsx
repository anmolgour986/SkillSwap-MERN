import "./Navbar.css";
import { NavLink, useNavigate } from "react-router-dom";
import { ROUTES } from "../../constants/routes";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <h2>SkillSwap</h2>
      </div>

      <ul className="nav-links">
        <li>
          <NavLink to={ROUTES.HOME}>
            Home
          </NavLink>
        </li>

        {token && (
          <>
            <li>
              <NavLink to={ROUTES.DASHBOARD}>
                Dashboard
              </NavLink>
            </li>

            <li>
              <NavLink to={ROUTES.SEARCH}>
                Search
              </NavLink>
            </li>

            <li>
              <NavLink to={ROUTES.REQUESTS}>
                Requests
              </NavLink>
            </li>

            {/* NEW */}
            <li>
              <NavLink to={ROUTES.CHATS}>
                💬 Chats
              </NavLink>
            </li>

            <li>
              <NavLink to={ROUTES.PROFILE}>
                Profile
              </NavLink>
            </li>
          </>
        )}
      </ul>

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