"use client";

import { useState } from "react";
import { Search, X, Sparkles } from "lucide-react";

export default function TestingProjectsTopbar() {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40">
      <div className="w-full max-w-[1400px] mx-auto">
        <div className="relative overflow-hidden bg-white px-4 py-4 shadow-[0_12px_40px_rgba(20,184,166,0.10)] backdrop-blur-xl sm:px-5">
          <div className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-teal-100/70 blur-3xl" />
          <div className="absolute -bottom-10 left-10 h-24 w-24 rounded-full bg-cyan-100/60 blur-3xl" />

          <div className="relative flex items-center justify-between gap-3">
            {/* Left */}
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-teal-200/80 bg-gradient-to-br from-teal-50 to-cyan-50 shadow-sm">
                  <Sparkles size={17} className="text-teal-700" />
                </div>

                <div className="min-w-0">
                  <h1 className="truncate text-base font-black tracking-tight text-slate-800 sm:text-xl">
                    Testing Projects
                  </h1>
                  <p className="mt-0.5 truncate text-[11px] sm:text-sm text-slate-500">
                    4-Phase Testing • 25% per Phase • Bugs Freeze Progress
                  </p>
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Desktop Search */}
              <div className="hidden md:flex items-center w-80 rounded-2xl border border-teal-200/80 bg-gradient-to-r from-teal-50/90 to-white px-3.5 py-2.5 shadow-sm transition hover:shadow-md">
                <Search size={16} className="mr-2 text-teal-600" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                />
                <span className="ml-2 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 shadow-sm">
                  ⌘K
                </span>
              </div>

              {/* Badge */}
              <div className="hidden sm:inline-flex whitespace-nowrap rounded-full border border-teal-200 bg-gradient-to-r from-teal-50 to-white px-3.5 py-1.5 text-xs font-bold text-teal-700 shadow-sm">
                Testing Manager Only
              </div>

              {/* Mobile Toggle */}
              <button
                type="button"
                onClick={() => setMobileSearchOpen((s) => !s)}
                className="md:hidden flex h-10 w-10 items-center justify-center rounded-2xl border border-teal-200 bg-white/90 shadow-sm transition hover:-translate-y-0.5 hover:bg-teal-50"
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

          {/* Mobile Search */}
          {mobileSearchOpen && (
            <div className="relative mt-4 md:hidden">
              <div className="flex items-center rounded-2xl border border-teal-200/80 bg-gradient-to-r from-teal-50/90 to-white px-3 py-2.5 shadow-sm">
                <Search size={16} className="mr-2 text-teal-600" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setMobileSearchOpen(false)}
                  className="ml-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 shadow-sm"
                >
                  Close
                </button>
              </div>

              <div className="mt-3 sm:hidden inline-flex whitespace-nowrap rounded-full border border-teal-200 bg-gradient-to-r from-teal-50 to-white px-3 py-1.5 text-[11px] font-bold text-teal-700 shadow-sm">
                Testing Manager Only
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}