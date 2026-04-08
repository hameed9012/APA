import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "License Registry | Apex Driving Authority",
  description:
    "Search and verify ADA Driver's Licenses. Every license ever issued is publicly listed.",
};

export default function RegistryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
