"use client";
import { useSelector } from "react-redux";
import { User, Calendar, Award } from "lucide-react";

export default function PageHeader() {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="bg-white rounded-3xl p-8 text-gray-900 shadow-2xl border border-gray-200">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        
        {/* Left Section - Welcome Message */}
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Project Dashboard
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl">
            Manage and track all your projects, modules, and team performance in one place
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
          </div>
        </div>

        {/* Right Section - User Profile Card */}
        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <User className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <p className="text-xl font-semibold text-gray-900">
                {user?.name || 'Guest User'}
              </p>
              <p className="text-gray-600 text-sm font-medium">
                {user?.role || 'No Role'}
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Project Manager
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}