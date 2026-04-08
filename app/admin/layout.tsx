import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Panel | Apex Driving Authority",
  description: "Director & Co-Director enrollment review panel.",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
