import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import AddExpense from "./pages/AddExpense";
import EditExpense from "./pages/EditExpense";
import Reports from "./pages/Reports";
import Landing from "./pages/Landing";

export default function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="/home" element={<Home />} />
        <Route path="/add" element={<AddExpense />} />

        {/* 🔥 مهم: هذا هو الصح */}
        <Route path="/edit/:id" element={<EditExpense />} />

        <Route path="/reports" element={<Reports />} />

      </Routes>
    </Router>
  );
}