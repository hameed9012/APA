import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enroll | Apex Driving Authority",
  description:
    "Enroll in Apex Driving Authority. Use your own vehicle. No cost. Structured driving certification for PARP.",
};

export default function EnrollLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
