import React, { useState, useEffect, useRef } from "react";
import api from "../api/axios";
import "./ProfilePage.css";

export default function ProfilePage() {
  const [image, setImage] = useState(null);
  const token = localStorage.getItem("token");

  // 👉 REF to reset file input
  const fileInputRef = useRef(null);

  // -----------------------------
  // LOAD EXISTING IMAGE
  // -----------------------------
  useEffect(() => {
    api
      .get("/api/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const data = res.data;

        if (data.profileImage) {
          const url = `http://127.0.0.1:8000/uploads/profile_images/${data.profileImage}`;
          setImage(url);

          localStorage.setItem("profileImage", url);
          window.dispatchEvent(new Event("profile-updated"));
        }
      })
      .catch((err) => console.error("Error loading profile:", err));
  }, [token]);

  // -----------------------------
  // UPLOAD PHOTO
  // -----------------------------
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // 🎯 Instant preview
    setImage(URL.createObjectURL(file));

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await api.post("/api/profile/upload", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      const data = res.data;

      if (data.image) {
        const backendUrl = `http://127.0.0.1:8000/uploads/profile_images/${data.image}`;

        localStorage.setItem("profileImage", backendUrl);
        window.dispatchEvent(new Event("profile-updated"));
      }

      // 🔥 Reset the input so same image can be uploaded again later
      if (fileInputRef.current) fileInputRef.current.value = "";

    } catch (err) {
      console.error("Upload failed:", err);
    }
  };

  // -----------------------------
  // REMOVE PHOTO
  // -----------------------------
  const handleRemovePhoto = async () => {
    try {
      await api.delete("/api/profile/remove-photo", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setImage(null);

      // 🔥 RESET FILE INPUT after removing photo
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      localStorage.removeItem("profileImage");
      window.dispatchEvent(new Event("profile-updated"));

    } catch (err) {
      console.error("Failed to remove photo:", err);
    }
  };

  return (
    <div className="profile-container">
      {/* LEFT CARD */}
      <div className="profile-card">
        <h3>Profile Picture</h3>

        <div className="profile-pic-wrapper">
          {image ? (
            <img src={image} className="profile-pic" alt="Profile" />
          ) : (
            <div className="profile-placeholder">👤</div>
          )}
        </div>

        <input
          ref={fileInputRef}         // 🔥 Connect input to ref
          type="file"
          accept="image/*"
          id="upload"
          onChange={handleImageUpload}
          style={{ display: "none" }}
        />

        <label htmlFor="upload" className="upload-btn">Upload Photo</label>

        <button className="remove-btn" onClick={handleRemovePhoto}>
          Remove Photo
        </button>

        <p className="file-info">Max size: 3MB. JPG, PNG.</p>
      </div>

      {/* RIGHT CARD — Dummy Info */}
      <div className="info-card">
        <h3>Basic Information</h3>

        <input className="input" type="text" placeholder="John" />
        <input className="input" type="text" placeholder="Doe" />
        <input className="input" type="email" placeholder="john@example.com" />

        <h3 className="bio-label">Bio</h3>
        <textarea className="textarea" placeholder="Tell us about yourself..." />

        <div className="btn-row">
          <button className="save-btn">Save Changes</button>
          <button className="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>
  );
}
