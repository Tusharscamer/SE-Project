import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import CitizenDashboard from "../pages/CitizenDashboard";
import StaffDashboard from "../pages/StaffDashboard";
import AdminDashboard from "../pages/AdminDashboard";
import RequestDetail from "../pages/RequestDetail";
import NewRequest from "../pages/NewRequest";
import PaymentPage from "../pages/PaymentPage";

export default function AppRouter() {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/" />}
        />
        <Route
          path="/register"
          element={!user ? <Register /> : <Navigate to="/" />}
        />

        {/* Protected routes */}
        <Route
          path="/citizen"
          element={user?.role === "citizen" ? <CitizenDashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/staff"
          element={["clerk", "inspector"].includes(user?.role) ? <StaffDashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/admin"
          element={user?.role === "admin" ? <AdminDashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/requests/new"
          element={user ? <NewRequest /> : <Navigate to="/login" />}
        />
        <Route
          path="/requests/:id"
          element={user ? <RequestDetail /> : <Navigate to="/login" />}
        />
        <Route
          path="/payments/:id"
          element={user ? <PaymentPage /> : <Navigate to="/login" />}
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
