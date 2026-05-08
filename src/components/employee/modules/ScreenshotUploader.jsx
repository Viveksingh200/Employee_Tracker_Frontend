"use client";
import { useState } from "react";

export default function ScreenshotUploader() {
  const [image, setImage] = useState(null);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="mt-4">
      <label className="block mb-2 text-sm font-medium text-gray-700">
        Upload Screenshot
      </label>

      <input type="file" onChange={handleUpload} />

      {image && (
        <div className="mt-3">
          <img
            src={image}
            alt="Preview"
            className="w-64 rounded-lg border"
          />
        </div>
      )}
    </div>
  );
}