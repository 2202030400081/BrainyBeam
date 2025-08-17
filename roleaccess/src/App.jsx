import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";

import AdminPage from "./pages/AdminPage";
import ManagerPage from "./pages/ManagerPage";
import UserPage from "./pages/UserPage";
import Unauthorized from "./pages/Unauthorized";

export default function App() {
  // Simulating logged-in user role (You can replace this with context/auth API)
  const [userRole, setUserRole] = useState("User"); // Change to "Admin" or "Manager"

  return (
    <Router>
      <nav style={{ display: "flex", gap: "20px", margin: "20px" }}>
        <Link to="/admin">Admin</Link>
        <Link to="/manager">Manager</Link>
        <Link to="/user">User</Link>
      </nav>

      <Routes>
        <Route
          path="/admin"
          element={
            <PrivateRoute allowedRoles={["Admin"]} userRole={userRole}>
              <AdminPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/manager"
          element={
            <PrivateRoute allowedRoles={["Admin", "Manager"]} userRole={userRole}>
              <ManagerPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/user"
          element={
            <PrivateRoute allowedRoles={["Admin", "Manager", "User"]} userRole={userRole}>
              <UserPage />
            </PrivateRoute>
          }
        />
        <Route path="/unauthorized" element={<Unauthorized />} />
      </Routes>
    </Router>
  );
}
