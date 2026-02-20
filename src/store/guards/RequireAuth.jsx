// src/routes/guards/RequireAuth.jsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isAuthed } from "../../store/auth.js";

export default function RequireAuth() {
  const loc = useLocation();
  if (!isAuthed())
    return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  return <Outlet />;
}
