// Simple placeholder store (replace later with real auth + API)
export function getAuth() {
  try {
    const raw = localStorage.getItem("taakulo_auth");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setAuth(data) {
  localStorage.setItem("taakulo_auth", JSON.stringify(data));
}

export function clearAuth() {
  localStorage.removeItem("taakulo_auth");
}
