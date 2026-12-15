import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AppContext } from "../Context/AppContext";

const getHomePathForRole = (role) => {
  switch (role) {
    case "PROVIDER":
      return "/provider/dashboard";
    case "ADMIN":
      return "/admin/dashboard";
    case "FARMER":
    default:
      return "/";
  }
};

const RoleBasedRoute = ({ allowedRoles = [], children }) => {
  const { user } = useContext(AppContext);
  const token = localStorage.getItem("token");

  if (!user || !token) {
    return <Navigate to="/login" replace />;
  }

  const userRole = user.role || localStorage.getItem("role");
  if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
    return <Navigate to={getHomePathForRole(userRole)} replace />;
  }

  return children;
};

export default RoleBasedRoute;
