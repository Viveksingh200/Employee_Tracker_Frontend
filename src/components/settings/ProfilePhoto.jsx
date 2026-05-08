"use client";

import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import API from "@/services/api";
import { setUser } from "@/store/slices/authSlice.js";

export default function ProfilePhoto() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  const fileRef = useRef();
  const [preview, setPreview] = useState(null);

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "?";

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // local preview
    const reader = new FileReader();

    reader.onload = (ev) => {
      setPreview(ev.target.result);
    };

    reader.readAsDataURL(file);

    // upload
    const formData = new FormData();
    formData.append("photo", file);

    try {
      setMessage("");
      setError("");

      const res = await API.post("/users/upload-photo", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Uploaded:", res.data);

      dispatch(setUser(res.data.user));

      setPreview(`http://localhost:5000${res.data.profilePhoto}`);

      // ✅ success message
      setMessage(res.data.message || "Photo uploaded successfully");
    } catch (err) {
      console.error("Upload failed", err);

      // ❌ error message
      setError(err.response?.data?.message || "File is larger than 2MB");
    }
  };

  const handleRemove = () => {
    setPreview(null);

    if (fileRef.current) {
      fileRef.current.value = "";
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 mt-16">
      <div className="flex items-center gap-5">
        {/* Avatar */}
        <div className="relative shrink-0">
          {preview || user?.profilePhoto ? (
            <img
              src={preview || `http://localhost:5000${user.profilePhoto}`}
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover border"
            />
          ) : (
            <div className="w-20 h-20 rounded-full bg-teal-100 flex items-center justify-center text-teal-800 font-medium text-xl select-none">
              {initials}
            </div>
          )}

          {/* Camera Button */}
          <button
            type="button"
            onClick={() => fileRef.current.click()}
            className="absolute bottom-0 right-0 w-7 h-7 bg-teal-700 rounded-full flex items-center justify-center border-2 border-white hover:bg-teal-800 transition-colors"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
          </button>
        </div>

        {/* Info */}
        <div>
          <p className="text-sm font-medium text-gray-800 mb-1">
            Profile photo
          </p>

          <p className="text-xs text-gray-400 mb-3">JPG or PNG, max 2 MB</p>

          <div className="flex gap-2">
  <button
    type="button"
    onClick={() => fileRef.current.click()}
    className="px-3.5 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
  >
    Upload photo
  </button>

  {preview && (
    <button
      type="button"
      onClick={handleRemove}
      className="px-3.5 py-1.5 text-sm text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
    >
      Remove
    </button>
  )}
</div>

{message && (
  <p className="text-green-600 text-sm mt-2">
    {message}
  </p>
)}

{error && (
  <p className="text-red-600 text-sm mt-2">
    {error}
  </p>
)}
        </div>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}
