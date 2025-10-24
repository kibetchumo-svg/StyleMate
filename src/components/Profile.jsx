import React, { useEffect, useState } from "react";
import { FaCamera } from "react-icons/fa";

function Profile() {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    bio: "",
    profilePic: "",
  });
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState("");

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("user"));
    if (loggedInUser) {
      setUser(loggedInUser);
      setFormData({
        name: loggedInUser.name || "",
        email: loggedInUser.email || "",
        phone: loggedInUser.phone || "",
        bio: loggedInUser.bio || "",
        profilePic: loggedInUser.profilePic || "",
      });
      setPreview(loggedInUser.profilePic || "");
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreview(reader.result);
        setFormData({ ...formData, profilePic: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!user) return;

    fetch(`http://localhost:3005/users/${user.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((updatedUser) => {
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setMessage("✅ Profile updated successfully!");
        setTimeout(() => setMessage(""), 3000);
      })
      .catch(() => setMessage("❌ Failed to update profile."));
  };

  if (!user)
    return (
      <div className="text-center mt-5">
        <h4>⚠️ Please log in to view your profile</h4>
        <button
          onClick={() => (window.location.href = "/login")}
          className="btn btn-outline-primary mt-3"
        >
          Go to Login
        </button>
      </div>
    );

  return (
    <div className="profile-card mx-auto mt-4 shadow-lg p-4 rounded-4">
      {/* Cover + Avatar */}
      <div className="profile-header position-relative text-center mb-4">
        <div className="cover-photo bg-primary rounded-top-4" />
        <div className="profile-pic-wrapper position-absolute top-100 start-50 translate-middle">
          <div className="profile-pic position-relative">
            <img
              src={preview || "https://via.placeholder.com/120"}
              alt="Profile"
              className="rounded-circle border border-3 border-white shadow"
              style={{ width: "120px", height: "120px", objectFit: "cover" }}
            />
            <label
              htmlFor="profilePic"
              className="camera-icon position-absolute bottom-0 end-0 bg-white rounded-circle p-2 shadow-sm"
              style={{ cursor: "pointer" }}
            >
              <FaCamera size={16} />
              <input
                type="file"
                id="profilePic"
                accept="image/*"
                onChange={handleImageChange}
                style={{ display: "none" }}
              />
            </label>
          </div>
        </div>
      </div>

      <form onSubmit={handleUpdate} className="mt-5">
        <div className="mb-3">
          <label className="form-label fw-semibold">Full Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={formData.email}
            disabled
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Phone</label>
          <input
            type="text"
            name="phone"
            className="form-control"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Bio</label>
          <textarea
            name="bio"
            className="form-control"
            rows="3"
            value={formData.bio}
            onChange={handleChange}
            placeholder="Tell us something about yourself..."
          />
        </div>

        <button className="btn btn-primary w-100 rounded-3" type="submit">
          Save Changes
        </button>

        {message && (
          <p className="text-center mt-3" style={{ color: "green" }}>
            {message}
          </p>
        )}
      </form>
    </div>
  );
}

export default Profile;
