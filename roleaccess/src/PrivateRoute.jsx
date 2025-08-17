import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children, allowedRoles, userRole }) => {
  // If user's role is in allowedRoles → grant access
  if (allowedRoles.includes(userRole)) {
    return children;
  } else {
    return <Navigate to="/unauthorized" replace />;
  }
};

export default PrivateRoute;
