import { NavLink } from "react-router-dom";

interface Props {
  show: boolean;
  onClose: () => void;
}

export default function LoginRequiredPopup({ show, onClose }: Props) {
  if (!show) return null;

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{
        backgroundColor: "rgba(0,0,0,0.5)",
        zIndex: 999,
      }}
    >
      <div
        className="p-4 rounded shadow"
        style={{
          backgroundColor: "var(--bg-surface)",
          border: "1px solid var(--border-subtle)",
          maxWidth: "400px",
          width: "100%",
        }}
      >
        <h5 style={{ color: "var(--text-primary)" }}>
          Login required
        </h5>

        <p style={{ color: "var(--text-secondary)" }}>
          You need to be logged in to analyse a game.
        </p>

        <div className="d-flex justify-content-end gap-2 mt-3">
          <button
            onClick={onClose}
            className="btn btn-sm btn-outline-light"
            style={{ color: "var(--text-primary)!important" }}
          >
            Close
          </button>

          <NavLink to="/login" className="btn btn-primary">
            Login
          </NavLink>
        </div>
      </div>
    </div>
  );
}