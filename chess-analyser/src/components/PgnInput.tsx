type Props = {
  pgn: string;
  onChange: (value: string) => void;
};

export default function PgnInput({ pgn, onChange }: Props) {
  return (
    <div className="mb-4">
      <label
        className="form-label mb-1"
        style={{ color: "var(--text-secondary)" }}
      >
        PGN text
      </label>

      <textarea
        className="form-control"
        rows={8}
        value={pgn}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste PGN here"
        style={{
          backgroundColor: "var(--bg-input)",
          color: "var(--text-primary)",
          border: "1px solid var(--border-subtle)",
          fontFamily: "monospace",
        }}
      />
    </div>
  );
}
