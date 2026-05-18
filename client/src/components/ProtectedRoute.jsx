// Athari Al-Aghbari
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!token || !user) return <Navigate to="/login" />;

  // Admin trying to access user pages → send to admin
  if (user.role === "admin") return <Navigate to="/admin" />;

  return children;
}