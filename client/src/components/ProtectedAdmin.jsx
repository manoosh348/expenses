// Athari Al-Aghbari
import { Navigate } from "react-router-dom";

export default function ProtectedAdmin({ children }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  // Not logged in at all → go to login
  if (!token || !user) {
    return <Navigate to="/login" />;
  }

  // Logged in but not admin → go to user landing
  if (user.role !== "admin") {
    return <Navigate to="/landing" />;
  }

  // Is admin → allow access
  return children;
}