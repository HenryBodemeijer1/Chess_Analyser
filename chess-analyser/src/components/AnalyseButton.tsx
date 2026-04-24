interface Props {
  onClick: () => void | Promise<void>;
  loading: boolean;
  disabled?: boolean;
}

export default function AnalyseButton({
  onClick,
  loading,
  disabled = false,
}: Props) {
  return (
    <button
      onClick={onClick}
      disabled={loading || disabled}
      className="btn px-4 py-2 fw-medium"
      style={{
        backgroundColor: "var(--accent)",
        color: "#fff",
        border: "none",
        opacity: loading || disabled ? 0.6 : 1,
      }}
    >
      {loading ? "Analysing…" : "Analyse"}
    </button>
  );
}
