import RoleLayout from "@/components/layout/RoleLayout";

export default function EmployeeLayout({ children }) {
  return <RoleLayout role="employee">{children}</RoleLayout>;
}