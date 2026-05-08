"use client";

import { useState } from "react";
import { Search, Upload, X, Bug } from "lucide-react";

export default function TestingBugsTopbar({
  title = "Bugs",
  subtitle = "Create bug → project goes back to PM, testing progress freezes.",
  onSearch,
  onImportClick,
}) {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40">
      {/* Glass Bar */}
      <div className="bg-white/80 backdrop-blur border-b border-teal-100 shadow-sm">
        <div className="w-full max-w-[1400px] mx-auto px-3 sm:px-4 md:px-6 py-3 sm:py-4">
          
          {/* Row 1 */}
          <div className="flex items-center justify-between gap-3">
            
            {/* LEFT */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-10 w-10 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0">
                <Bug size={18} className="text-teal-700" />
              </div>

              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-semibold text-teal-700 truncate">
                  {title}
                </h1>
                <p className="text-xs sm:text-sm text-teal-600 truncate">
                  {subtitle}
                </p>
              </div>
            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-2 sm:gap-3">

              {/* Desktop Search */}
              <div className="hidden md:flex items-center bg-teal-50 border border-teal-100 px-3 py-2 rounded-2xl w-72">
                <Search size={16} className="text-teal-600 mr-2" />
                <input
                  type="text"
                  placeholder="Search bugs..."
                  onChange={(e) => onSearch?.(e.target.value)}
                  className="bg-transparent outline-none text-sm w-full placeholder:text-teal-400"
                />
              </div>

              {/* Import Button */}
              <button
                onClick={onImportClick}
                className="hidden sm:inline-flex items-center gap-2 text-xs sm:text-sm px-3 py-2 rounded-xl bg-teal-600 text-white hover:bg-teal-700 transition shadow-sm"
              >
                <Upload size={14} />
                Import CSV
              </button>

              {/* Badge */}
              <div className="text-[10px] sm:text-xs px-2.5 sm:px-3 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-100 font-semibold whitespace-nowrap">
                Testing Manager Only
              </div>

              {/* Mobile Search Toggle */}
              <button
                type="button"
                onClick={() => setMobileSearchOpen((s) => !s)}
                className="md:hidden h-9 w-9 flex items-center justify-center rounded-xl border border-teal-200 bg-white"
              >
                {mobileSearchOpen ? (
                  <X size={16} className="text-teal-700" />
                ) : (
                  <Search size={16} className="text-teal-700" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          {mobileSearchOpen && (
            <div className="md:hidden mt-3 flex items-center bg-teal-50 border border-teal-100 px-3 py-2 rounded-xl">
              <Search size={16} className="text-teal-600 mr-2" />
              <input
                type="text"
                placeholder="Search bugs..."
                onChange={(e) => onSearch?.(e.target.value)}
                className="bg-transparent outline-none text-sm w-full placeholder:text-teal-400"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}