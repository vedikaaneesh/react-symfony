import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Signup from "./components/Signup";
import Login from "./components/Login";
import Welcome from "./components/Welcome";  
import Protected from "./components/ProtectedRoute";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        
        <Route
          path="/welcome/*"
          element={
            <Protected>
              <Welcome />
            </Protected>
          }
        />
      </Routes>
    </Router>
  );
}
