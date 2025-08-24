import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedDashboard from "./ProtectedDashboard";
import ProtectedProfile from "./ProtectedProfile";
import Login from "./Login";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedDashboard />} />
        <Route path="/profile" element={<ProtectedProfile />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
