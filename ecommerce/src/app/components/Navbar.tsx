"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  FaSearch,
  FaUserCircle,
  FaHeart,
  FaCamera,
  FaTrash,
} from "react-icons/fa";

export default function Navbar() {
  const [showSearch, setShowSearch] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);
  const [profilePic, setProfilePic] = useState(null);

  // Load profile picture from localStorage on mount
  useEffect(() => {
    const savedProfilePic = localStorage.getItem("profilePic");
    if (savedProfilePic) {
      setProfilePic(savedProfilePic);
    }
  }, []);

  // Save profile picture to localStorage
  const handleFileInput = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64Image = reader.result;
        setProfilePic(base64Image);
        localStorage.setItem("profilePic", base64Image); // Save to localStorage
      };
      reader.readAsDataURL(file);
    }
  };

  // Delete profile picture
  const handleDeletePhoto = () => {
    setProfilePic(null);
    localStorage.removeItem("profilePic");
  };

  // Close search input when clicking outside
  const handleClickOutside = (e) => {
    if (!e.target.closest(".search-container")) {
      setShowSearch(false);
    }
  };

  useEffect(() => {
    if (showSearch) {
      document.addEventListener("click", handleClickOutside);
    } else {
      document.removeEventListener("click", handleClickOutside);
    }

    return () => document.removeEventListener("click", handleClickOutside);
  }, [showSearch]);

  return (
    <div>
      {/* Upper Section */}
      <div className="flex justify-between items-center py-4 px-6 border-b bg-gray-100 shadow-sm">
        {/* Left - Logo */}
        <div className="flex items-center">
          <h4 className="text-2xl font-bold text-blue-600">🛒</h4>
        </div>

        {/* Center - Website Name */}
        <div className="text-center">
          <h2 className="text-5xl font-bold text-green-500">My E-Commerce</h2>
        </div>

        {/* Right - Icons */}
        <div className="flex items-center gap-4">
          {/* Search Icon */}
          <div className="relative search-container">
            <FaSearch
              size={22}
              className="text-green-600 cursor-pointer"
              onClick={() => setShowSearch(!showSearch)}
              aria-label="Search"
            />
            {showSearch && (
              <input
                type="text"
                placeholder="Search..."
                className="absolute top-0 right-0 w-52 p-2 border text-green-700 rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-green-700"
              />
            )}
          </div>

          {/* Favorite Icon */}
          <Link href="/favourite">
            <FaHeart
              size={22}
              className="text-green-600 cursor-pointer"
              aria-label="Favourites"
            />
          </Link>

          {/* Account Button */}
          <button
            onClick={() => setShowDrawer(!showDrawer)}
            className="flex items-center gap-2 p-2 bg-gray-200 rounded-md shadow hover:bg-gray-300"
            aria-label="Profile"
          >
            <FaUserCircle size={26} className="text-green-600" />
            <span className="text-green-600">Profile</span>
          </button>
        </div>
      </div>

      {/* Side Drawer */}
      {showDrawer && (
        <div className="fixed top-14 right-5 h-2/5 w-1/3 sm:w-1/4 xs:w-full rounded-lg border-2 border-green-600 bg-gray-100 shadow-lg z-50">
          <div className="flex flex-col mt-4 items-center p-6">
            {/* Profile Picture */}
            <div className="relative w-32 h-32 rounded-full overflow-hidden border-2 border-green-600">
              {profilePic ? (
                <img
                  src={profilePic}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <FaUserCircle size={128} className="text-gray-300" />
              )}
              {/* Camera Icon */}
              <label
                htmlFor="file-input"
                className="absolute bottom-2 right-2 bg-gray-200 p-2 rounded-full shadow cursor-pointer hover:bg-gray-300"
                aria-label="Upload Photo"
              >
                <FaCamera size={18} className="text-green-600" />
              </label>
              <input
                id="file-input"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileInput}
              />
            </div>

            {/* Delete Photo Button */}
            {profilePic && (
              <button
                onClick={handleDeletePhoto}
                className="mt-4 flex items-center gap-2 px-4 py-2 border-2 border-green-500 bg-gray-100 text-green-500 rounded-md shadow hover:bg-green-600 hover:text-gray-100"
              >
                <FaTrash size={16} />
                <span>Delete Photo</span>
              </button>
            )}

            {/* User Name */}
            <h3 className="mt-4 text-xl font-semibold text-green-600">
              John Doe
            </h3>
          </div>

          {/* Close Button */}
          <button
            onClick={() => setShowDrawer(false)}
            className="absolute top-4 right-4 text-green-500 hover:text-green-700"
            aria-label="Close Drawer"
          >
            ✖
          </button>
        </div>
      )}
    </div>
  );
}
