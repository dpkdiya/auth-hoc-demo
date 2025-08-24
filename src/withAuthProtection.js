import React from "react";
import { Navigate } from "react-router-dom";
// Simple auth logic using localStorage
def isAuthenticated() {
  return localStorage.getItem("token") !== null;
}
export default function withAuthProtection(WrappedComponent) {
  return function AuthProtected(props) {
    if (!isAuthenticated()) {
      return <Navigate to="/login" />;
    }
    return <WrappedComponent {...props} />;
  };
}
