import React, { useEffect, useState } from "react";
import "./Header.css";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const [profileImg, setProfileImg] = useState(localStorage.getItem("profileImage"));

  // Listen for profile change events
  useEffect(() => {
    const updatePhoto = () => {
      setProfileImg(localStorage.getItem("profileImage"));
    };

    window.addEventListener("profile-updated", updatePhoto);
    return () => window.removeEventListener("profile-updated", updatePhoto);
  }, []);

  // LOGOUT HANDLER
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("profileImage");

    window.dispatchEvent(new Event("profile-updated")); // reset header photo

    navigate("/login"); // redirect
  };

  return (
    <header className="header">
      <h2 className="logo">AzureConnect</h2>

      <div className="user-section">
        {profileImg ? (
          <img src={profileImg} className="header-profile-pic" alt="profile" />
        ) : (
          <div className="user-icon">U</div>
        )}

        <span className="logout" onClick={handleLogout}>Logout</span>
      </div>
    </header>
  );
}
