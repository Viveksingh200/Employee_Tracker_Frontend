
"use client";


import { useState } from "react";

export default function ModulesTopbar() {
  return (

    <div className="bg-white px-8 py-4 rounded-b-md shadow-sm sticky top-0 z-50">

      {/* 🔥 FLEX LAYOUT */}  
      <div className="flex items-center justify-between ">

        {/* LEFT — TITLE */}
        <h1 className="text-2xl font-semibold text-gray-800">
          Daily Work Logs
        </h1>

        {/* RIGHT — PROFILE (Extreme Right) */}
        <div className="flex items-center gap-3 ml-auto">

          <div className="text-right">
            <p className="text-sm font-semibold text-gray-800">
              Rahul Mehta
            </p>
            <p className="text-xs text-gray-500">
              Developer
            </p>
          </div>

          <img
            src="https://i.pravatar.cc/40?img=12"
            alt="profile"
            className="w-10 h-10 rounded-full object-cover"
          />

        </div>

      </div>

    </div>
  );
}
