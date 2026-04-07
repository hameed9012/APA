import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Join ADA | Apex Driving Academy",
  description:
    "Enroll in Apex Driving Academy. Use your own vehicle. No cost. Structured driving certification for PARP.",
};

export default function EnrollLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
