const KEY = "taakulo_auth_v1";
const EVT = "taakulo_auth_changed_v1";

const isBrowser = () => typeof window !== "undefined";

export type AuthState = null | {
  user?: {
    name?: string;
    email?: string;
    role?: string;
  };
  [key: string]: any;
};

export function getAuth(): AuthState {
  if (!isBrowser()) return null;
  try {
    return JSON.parse(localStorage.getItem(KEY) || "null");
  } catch {
    return null;
  }
}

export function setAuth(auth: AuthState) {
  if (!isBrowser()) return;
  localStorage.setItem(KEY, JSON.stringify(auth));
  window.dispatchEvent(new Event(EVT));
}

export function clearAuth() {
  if (!isBrowser()) return;
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(EVT));
}

export function onAuthChange(cb: (next: AuthState) => void): () => void {
  if (!isBrowser()) return () => {};

  function handler() {
    cb(getAuth());
  }

  window.addEventListener(EVT, handler);
  window.addEventListener("storage", handler);

  return () => {
    window.removeEventListener(EVT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function isAuthed() {
  return !!getAuth();
}

export function hasRole(allow: string[] = []) {
  const auth = getAuth();
  const role = auth?.user?.role;
  if (!role) return false;
  return allow.includes(role);
}

export function mockLogin({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  const e = String(email || "")
    .trim()
    .toLowerCase();
  const p = String(password || "");

  if (e === "admin@taakulo.so" && p === "HL84gNRIN0") {
    const auth = { user: { name: "Admin", email: e, role: "ADMIN" } };
    setAuth(auth);
    return auth;
  }

  if (!e.includes("@") || p.length < 4) {
    throw new Error("Invalid email or password.");
  }

  const base = e.split("@")[0] || "user";
  const name = base.slice(0, 1).toUpperCase() + base.slice(1);

  const auth = { user: { name, email: e, role: "ORGANIZER" } };
  setAuth(auth);
  return auth;
}

export function mockSignup(payload: any) {
  const e = String(payload?.email || "")
    .trim()
    .toLowerCase();
  const p = String(payload?.password || "");

  const name =
    String(payload?.name || "").trim() ||
    String(payload?.fullName || "").trim() ||
    `${String(payload?.firstName || "").trim()} ${String(payload?.lastName || "").trim()}`.trim();

  if (!name) throw new Error("Name is required.");
  if (!e.includes("@")) throw new Error("Valid email is required.");
  if (p.length < 4) throw new Error("Password must be at least 4 characters.");

  const auth = {
    user: {
      name,
      email: e,
      role: payload?.role || "ORGANIZER",
      username:
        payload?.username ||
        (e.split("@")[0] || "user").replace(/[^a-z0-9_]/gi, ""),
    },
  };

  setAuth(auth);
  return auth;
}
