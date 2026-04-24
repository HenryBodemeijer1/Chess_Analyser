type Props = {
  onSelect: (file: File | null) => void;
};

export default function FileUpload({ onSelect }: Props) {
  return (
    <div className="mb-4">
      <label
        className="form-label mb-1"
        style={{ color: "var(--text-secondary)" }}
      >
        Or upload a PGN file
      </label>

      <input
        type="file"
        accept=".pgn"
        className="form-control"
        onChange={(e) => onSelect(e.target.files?.[0] ?? null)}
        style={{
          backgroundColor: "var(--bg-input)",
          color: "var(--text-primary)",
          border: "1px solid var(--border-subtle)",
        }}
      />
    </div>
  );
}
