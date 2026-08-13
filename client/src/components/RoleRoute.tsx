import { Navigate, Outlet } from "react-router-dom";
import { dashboardPath, useAuth } from "../context/AuthContext";
import type { Role } from "../types";

export default function RoleRoute({ allowedRoles }: { allowedRoles: Role[] }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (!allowedRoles.includes(user.role)) return <Navigate to={dashboardPath(user.role)} replace />;
  return <Outlet />;
}
