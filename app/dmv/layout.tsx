import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DMV | Apex Driving Authority",
  description:
    "ADA Department of Motor Vehicles. Walk-in testing, license renewals, replacements, public verification, and suspension proceedings.",
};

export default function DmvLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
