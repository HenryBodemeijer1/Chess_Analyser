import { NavLink } from "react-router-dom";

const footerLinks = [
  { label: "Home", path: "/" },
  { label: "Analysis", path: "/analysis" },
  { label: "About", path: "/about" },
];

export default function Footer() {
  return (
    <footer
      className="mt-auto"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderTop: "1px solid var(--border-subtle)",
      }}
    >
      <div className="container py-4">
        <div className="row align-items-center">
          {/* Left */}
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <span style={{ color: "var(--text-muted)" }}>
              © {new Date().getFullYear()} Chess PGN Analyser
            </span>
          </div>

          {/* Right */}
          <div className="col-md-6 text-center text-md-end">
            <nav className="d-inline-flex gap-3">
              {footerLinks.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.path}
                  className="text-decoration-none"
                  style={({ isActive }) => ({
                    color: isActive
                      ? "var(--accent)"
                      : "var(--text-secondary)",
                    fontWeight: isActive ? 500 : 400,
                    transition: "color 0.2s ease",
                  })}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
