import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import AddExpense from "./pages/AddExpense";
import EditExpense from "./pages/EditExpense";
import Reports from "./pages/Reports";
import AdminDashboard from "./pages/AdminDashboard";
import AdminCategories from "./pages/AdminCategories";
import AdminReport from "./pages/AdminReport";

// Components
import Profile from "./components/Profile";

// Route Guards
import ProtectedRoute from "./components/ProtectedRoute";
import ProtectedAdmin from "./components/ProtectedAdmin";

export default function App() {
  return (
    <Router>
      <Routes>

        {/* ── PUBLIC ── anyone can visit */}
        <Route path="/"        element={<Login />} />
        <Route path="/login"   element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ── USER only ── must be logged in, admin gets redirected to /admin */}
        <Route path="/landing" element={<ProtectedRoute><Landing /></ProtectedRoute>} />
        <Route path="/home"    element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/add"     element={<ProtectedRoute><AddExpense /></ProtectedRoute>} />
        <Route path="/edit/:id" element={<ProtectedRoute><EditExpense /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

        {/* ── ADMIN only ── must be logged in with role=admin */}
        <Route path="/admin"            element={<ProtectedAdmin><AdminDashboard /></ProtectedAdmin>} />
        <Route path="/admin/categories" element={<ProtectedAdmin><AdminCategories /></ProtectedAdmin>} />
        <Route path="/admin/report"     element={<ProtectedAdmin><AdminReport /></ProtectedAdmin>} />

      </Routes>
    </Router>
  );
}