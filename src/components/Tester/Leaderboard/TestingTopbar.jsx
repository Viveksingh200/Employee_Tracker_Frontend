"use client";

import { useState } from "react";
import { Search, X, Sparkles } from "lucide-react";

export default function TestingTopbar({
  title = "Testing Manager",
  subtitle = "",
  showBadge = true,
  showUpdated = true,
  onSearch,
}) {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40">
      {/* Premium glass + teal theme */}
      <div className="bg-white/85 backdrop-blur border-b border-teal-100 shadow-[0_1px_0_0_rgba(0,0,0,0.04)]">
        <div className="w-full max-w-[1400px] mx-auto px-3 sm:px-4 md:px-6 py-3 sm:py-4">
          {/* Row 1 */}
          <div className="flex items-center justify-between gap-3">
            {/* Left */}
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center">
                  <Sparkles size={16} className="text-teal-700" />
                </div>

                <h1 className="text-base sm:text-lg font-extrabold text-teal-700 truncate">
                  {title}
                </h1>
              </div>

              <p className="text-xs sm:text-sm text-teal-600 truncate mt-1">
                {subtitle}
              </p>
            </div>

            {/* Right */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Desktop Search */}
              <div className="hidden md:flex items-center bg-teal-50/70 border border-teal-200 px-3 py-2 rounded-2xl w-80 hover:bg-teal-50 transition">
                <Search size={16} className="text-teal-600 mr-2" />
                <input
                  type="text"
                  placeholder="Search testers..."
                  onChange={(e) => onSearch?.(e.target.value)}
                  className="bg-transparent outline-none text-sm w-full placeholder:text-teal-400"
                />
                <span className="ml-2 text-[10px] text-teal-600 border border-teal-200 bg-white rounded-md px-1.5 py-0.5">
                  ⌘K
                </span>
              </div>

              {/* Updated chip */}
              {showUpdated ? (
                <span className="hidden sm:inline-flex text-xs px-3 py-1 rounded-full bg-white border border-teal-100 text-teal-700">
                  
                </span>
              ) : null}

              {/* Badge */}
              {showBadge ? (
                <span className="text-[10px] sm:text-xs px-2.5 sm:px-3 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200 font-semibold whitespace-nowrap">
                  Testing Manager Only
                </span>
              ) : null}

              {/* Mobile Search Toggle */}
              <button
                type="button"
                onClick={() => setMobileSearchOpen((s) => !s)}
                className="md:hidden h-9 w-9 flex items-center justify-center rounded-2xl border border-teal-200 bg-white hover:bg-teal-50 transition"
                aria-label="Toggle search"
              >
                {mobileSearchOpen ? (
                  <X size={16} className="text-teal-700" />
                ) : (
                  <Search size={16} className="text-teal-700" />
                )}
              </button>
            </div>
          </div>

          {/* Row 2 (Mobile Search Input) */}
          {mobileSearchOpen ? (
            <div className="md:hidden mt-3 flex items-center bg-teal-50/70 border border-teal-200 px-3 py-2 rounded-2xl">
              <Search size={16} className="text-teal-600 mr-2" />
              <input
                type="text"
                placeholder="Search testers..."
                onChange={(e) => onSearch?.(e.target.value)}
                className="bg-transparent outline-none text-sm w-full placeholder:text-teal-400"
              />
              <button
                type="button"
                onClick={() => setMobileSearchOpen(false)}
                className="ml-2 text-[11px] px-2 py-1 rounded-lg bg-white border border-teal-200 text-teal-700"
              >
                Close
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}