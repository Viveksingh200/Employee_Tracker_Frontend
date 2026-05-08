"use client";

import RoleLayout from "@/components/layout/RoleLayout";
import { useSelector } from "react-redux";

export default function SettingsLayout({ children }) {
  const user = useSelector((state) => state.auth.user);

  if (!user) return null;

  return <RoleLayout role={user.role}>{children}</RoleLayout>;
}