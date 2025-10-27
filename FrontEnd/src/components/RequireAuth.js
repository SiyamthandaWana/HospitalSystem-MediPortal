import { useLocation, Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const RequireAuth = ({ allowedRoles }) => {
  const { auth } = useAuth(); // get auth from context
  const location = useLocation();

  // Debugging logs to check why access might fail
  console.log("RequireAuth - auth:", auth);
  console.log("RequireAuth - auth.roles:", auth?.roles);
  console.log("RequireAuth - allowedRoles:", allowedRoles);

  // Wait for auth to load
  if (auth === null) return <div>Loading...</div>;

  // Normalize roles to ensure no extra spaces
  const normalizedRoles = auth?.roles?.map(role => role.trim()) || [];

  // Check if user has at least one allowed role
  const hasAccess = normalizedRoles.some(role => allowedRoles.includes(role));

  if (hasAccess) {
    return <Outlet />;
  }

  // Logged in but does not have required role
  if (auth?.user) {
    return <Navigate to="/unauthorized" state={{ from: location }} replace />;
  }

  // Not logged in
  return <Navigate to="/login" state={{ from: location }} replace />;
};

export default RequireAuth;