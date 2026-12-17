import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

// Guard for pages that need a login.
// Use it around one page, or as a "layout route" around many pages (see App.jsx).
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <main className="p-6">Loading...</main>;

  if (!user) {
    // Send them to the login page, and remember where they wanted to go
    return <Navigate to="/login" state={{ from: location.pathname + location.search }} replace />;
  }
  return children ?? <Outlet />;
}