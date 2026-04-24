import { NavLink } from "react-router-dom";
import ConfirmLogoutPopup from "../auth/ConfirmLogoutPopup";
import { useAuth } from "../../context/AuthContext";
import { useMessages } from "../../context/useMessages";
import { useState } from "react";
import { ChevronDown, Bell } from "lucide-react";

type NavItem = {
  label: string;
  path: string;
};

const navItems: NavItem[] = [
  { label: "Home", path: "/" },
  { label: "Analyse", path: "/analysis" },
  { label: "Analyzed Games", path: "/analyzed-games" }, // temporary, should be a detail page of a result on the results page
  { label: "About", path: "/about" },
];

export default function Header() {
  const { user, logout } = useAuth();
  const { messages } = useMessages();
  const unreadCount = messages.filter((m) => !m.read).length;

  const [showLogoutPopup, setShowLogoutPopup] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <><header
      className="sticky-top"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      <div className="container py-3 d-flex align-items-center justify-content-between position-relative">
        {/* Navigation */}
        <nav className="d-flex gap-4">
          {/* Logo */}
          <div
            className="translate-middle-x fw-bold"
            style={{ color: "var(--text-primary)" }}
          >
            ♟ Chess Analyser
          </div>

          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) => `nav-link-custom ${isActive ? "active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}

          {/* Protected nav item */}
          {user && (
            <NavLink
              to="/results"
              className={({ isActive }) => `nav-link-custom ${isActive ? "active" : ""}`}
            >
              Results
            </NavLink>
          )}
        </nav>

        {/* Actions */}
        <div className="d-flex gap-2 align-items-center">
          {user ? (
            <div className="dropdown">
              <div
                className="dropdown-toggler d-flex align-items-center gap-2"
                style={{ color: "var(--text-secondary)" }}
                data-bs-toggle="dropdown"
                aria-expanded={isOpen}
                onClick={() => setIsOpen(!isOpen)}
              >
                Hi, {user.name || user.email}

                <ChevronDown
                  size={16}
                  style={{
                    transition: "transform 0.2s ease",
                    transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                  }} />
              </div>

              <ul
                className="dropdown-menu dropdown-menu-end"
                onClick={() => setIsOpen(false)}
                style={{
                  backgroundColor: "var(--bg-surface)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <li>
                  <NavLink
                    to="/profile"
                    className="dropdown-item"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Profile
                  </NavLink>
                  {user && (
                    <NavLink
                      to="/messages"
                      className="dropdown-item"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Messages <Bell size={20} />

                      {unreadCount > 0 && (
                        <span
                          className="translate-middle badge rounded-pill"
                          style={{
                            backgroundColor: "red",
                            fontSize: "0.65rem",
                          }}
                        >
                          {unreadCount}
                        </span>
                      )}
                    </NavLink>
                  )}
                </li>

                <li><hr className="dropdown-divider" style={{ borderColor: "var(--border-subtle)" }} /></li>

                <li>
                  <button
                    onClick={() => {
                      setShowLogoutPopup(true);
                      setIsOpen(false);
                    } }
                    className="dropdown-item"
                    style={{ color: "var(--danger)" }}
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <>
              <NavLink to="/login" className="btn btn-sm btn-outline-light">
                Login
              </NavLink>
              <NavLink to="/register" className="btn btn-sm btn-primary">
                Register
              </NavLink>
            </>
          )}
        </div>
      </div>
    </header>

    <ConfirmLogoutPopup
      show={showLogoutPopup}
      onCancel={() => setShowLogoutPopup(false)}
      onConfirm={() => {
        logout();
        setShowLogoutPopup(false);
      }} 
    /> 
    </>
  );
}


