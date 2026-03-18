import React, { useEffect, useState } from "react";
import axios from "axios";
import { getToken } from "../../utils/auth";

const CustomerProfile = () => {
  const [profile, setProfile] = useState({ name: "", email: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await axios.get("https://bakery-management-system-mq4i.onrender.com/api/auth/me", {
          headers: { "x-auth-token": getToken() },
        });
        setProfile({ name: res.data.name, email: res.data.email });
      } catch {
        setError("Failed to load profile");
      }
    }
    fetchProfile();
  }, []);

  const onChange = (e) => setProfile({ ...profile, [e.target.name]: e.target.value });

  const updateProfile = async (e) => {
    e.preventDefault();
    try {
      await axios.put("https://bakery-management-system-mq4i.onrender.com/api/auth/me", profile, {
        headers: { "x-auth-token": getToken() },
      });
      setMessage("Profile updated");
      setError("");
    } catch {
      setError("Update failed");
      setMessage("");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow max-w-md mx-auto">
      <h2 className="text-2xl mb-4">Profile</h2>
      {message && <p className="text-green-600">{message}</p>}
      {error && <p className="text-red-600">{error}</p>}
      <form onSubmit={updateProfile} className="space-y-4">
        <input
          className="border p-2 w-full"
          name="name"
          value={profile.name}
          onChange={onChange}
          placeholder="Name"
          required
        />
        <input
          className="border p-2 w-full"
          name="email"
          value={profile.email}
          onChange={onChange}
          placeholder="Email"
          required
        />
        <button type="submit" className="bg-blue-600 text-white py-2 rounded w-full">
          Update
        </button>
      </form>
    </div>
  );
};

export default CustomerProfile;
