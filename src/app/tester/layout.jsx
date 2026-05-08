import RoleLayout from "@/components/layout/RoleLayout";

export default function TestingManagerLayout({ children }) {
  return <RoleLayout role="tester">{children}</RoleLayout>;
}