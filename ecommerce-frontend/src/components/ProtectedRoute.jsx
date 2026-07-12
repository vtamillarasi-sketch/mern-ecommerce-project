import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

// Wraps a route element. Redirects to /login if not authenticated.
// Pass adminOnly to additionally require role === "admin".
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, token } = useSelector((state) => state.auth);

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }
  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/" replace />;
  }
  return children;
};

export default ProtectedRoute;
