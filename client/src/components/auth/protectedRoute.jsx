import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
function ProtectedRoute({ children }) {
  const { isLoggedin } = useSelector((state) => state.account);
  if (!isLoggedin) {
    return <Navigate to={"/login"} replace />;
  }
  return children;
}

export default ProtectedRoute;
