import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Student Dashboard | Apex Driving Authority",
  description: "Request sessions and track your progress.",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
