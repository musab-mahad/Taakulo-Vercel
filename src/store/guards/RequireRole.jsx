// src/routes/guards/RequireRole.jsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isAuthed, hasRole } from "../../store/auth.js";

export default function RequireRole({ allow = [] }) {
  const loc = useLocation();

  if (!isAuthed())
    return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  if (!hasRole(allow)) return <Navigate to="/" replace />;

  return <Outlet />;
}
