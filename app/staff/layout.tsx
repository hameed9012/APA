import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Staff Panel | Apex Driving Authority",
  description: "Instructor moderation panel — sessions, stats, and student management.",
};

export default function StaffLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
