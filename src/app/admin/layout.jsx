import RoleLayout from "@/components/layout/RoleLayout";

export default function AdminLayout({ children }) {
  return <RoleLayout role="admin">{children}</RoleLayout>;
}