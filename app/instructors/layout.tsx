import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Instructors | Apex Driving Academy",
  description:
    "Meet the ADA instructor team. Every instructor is a program graduate certified to lead training sessions.",
};

export default function InstructorsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
