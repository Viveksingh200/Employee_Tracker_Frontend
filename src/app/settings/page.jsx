"use client";

import ProfilePhoto from "@/components/settings/ProfilePhoto";
import ProfileForm from "@/components/settings/ProfileForm";
import SettingsTopbar from "@/components/settings/SettingsTopbar";

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-gray-50">

      <SettingsTopbar/>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-7 space-y-4 ">
        <ProfilePhoto />
        <ProfileForm />
      </div>

    </div>
  );
}