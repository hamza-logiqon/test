import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  console.log("ProtectedRoute rendered");
  const token = localStorage.getItem("token");
  console.log("ProtectedRoute token:", token);
  // localStorage.removeItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
