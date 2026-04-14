function getDefaultApiBase() {
  if (typeof window === "undefined") {
    return "http://localhost:3001/api";
  }

  return `${window.location.protocol}//${window.location.hostname}:3001/api`;
}

const API_BASE = import.meta.env.VITE_API_URL || getDefaultApiBase();

async function readResponse(response) {
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.error || "Request failed");
  }

  return payload;
}

export async function apiGet(path) {
  const response = await fetch(`${API_BASE}${path}`);
  return readResponse(response);
}

export async function apiPost(path, body) {
  const response = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  return readResponse(response);
}
