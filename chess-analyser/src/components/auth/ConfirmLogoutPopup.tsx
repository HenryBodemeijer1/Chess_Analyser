interface Props {
  show: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmLogoutPopup({
  show,
  onConfirm,
  onCancel,
}: Props) {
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
          Confirm logout
        </h5>

        <p style={{ color: "var(--text-secondary)" }}>
          Are you sure you want to log out?
        </p>

        <div className="d-flex justify-content-end gap-2 mt-3">
          <button
            onClick={onCancel}
            className="btn btn-sm btn-outline-light"
            style={{ color: "var(--text-primary)!important" }}
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="btn btn-danger"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}