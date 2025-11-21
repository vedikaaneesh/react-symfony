import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import ProfilePage from "./ProfilePage";
import "./Welcome.css";

export default function Welcome() {
  return (
    <div className="welcome-layout">
      <Header />

      <div className="main-body">
        <Sidebar />

        <div className="content-area">
          <Routes>
            <Route index element={<ProfilePage/>} />
            <Route path="profile" element={<ProfilePage/>} />
            <Route path="privacy" element={<div>Privacy</div>} />
            <Route path="messages" element={<div>Messages</div>} />
            <Route path="connections" element={<div>Connections</div>} />
            <Route path="settings" element={<div>Settings</div>} />
        </Routes>

        </div>
      </div>

      <Footer />
    </div>
  );
}
