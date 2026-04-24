const API_BASE = import.meta.env.VITE_API_BASE as string;

export async function analysePGNText(
  pgn: string,
  options?: Record<string, unknown>
) {
  const body = {
    pgn_text: pgn,
    ...options,
  };

  const response = await fetch(`${API_BASE}/analyse`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error("Text analysis failed");
  }

  return response.json();
}

export async function analysePGNFile(
  file: File,
  options?: Record<string, unknown>
) {
  const formData = new FormData();

  formData.append("file", file);

  if (options) {
    formData.append("request", JSON.stringify(options));
  }

  const response = await fetch(`${API_BASE}/analyse-file`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("File analysis failed");
  }

  return response.json();
}
