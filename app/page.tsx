import Link from "next/link";
import { supabase } from "@/lib/supabase";
import LicenseCard from "@/components/LicenseCard";

export const revalidate = 60;

async function getStats() {
  try {
    const [licensesRes, studentsRes, instructorsRes, dmvRes] = await Promise.all([
      supabase.from("licenses").select("*", { count: "exact", head: true }).eq("status", "active"),
      supabase.from("enrollments").select("*", { count: "exact", head: true }).eq("status", "approved"),
      supabase.from("instructors").select("*", { count: "exact", head: true }).eq("active", true),
      supabase.from("dmv_cases").select("*", { count: "exact", head: true }),
    ]);
    return {
      graduates: licensesRes.count ?? 0,
      students: studentsRes.count ?? 0,
      instructors: instructorsRes.count ?? 0,
      modules: 0,
      dmvCases: dmvRes.count ?? 0,
    };
  } catch {
    return { graduates: 0, students: 0, instructors: 0, modules: 0, dmvCases: 0 };
  }
}

export default async function Home() {
  const stats = await getStats();

  const statItems = [
    { value: stats.graduates, label: "Licensed Graduates" },
    { value: stats.students, label: "Active Students" },
    { value: stats.instructors, label: "Certified Instructors" },
    { value: stats.modules, label: "Modules Completed" },
    { value: stats.dmvCases, label: "DMV Cases Processed" },
  ];

  return (
    <main>
      {/* HERO */}
      <section className="relative bg-navy min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 opacity-[0.06]">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="diag" width="20" height="20" patternUnits="userSpaceOnUse">
                <line x1="0" y1="20" x2="20" y2="0" stroke="#152A56" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#diag)" />
          </svg>
        </div>

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <p className="text-steel text-[11px] font-medium tracking-[3px] uppercase mb-6">
            PARP Civilian Operations
          </p>
          <h1 className="text-white font-black text-6xl md:text-7xl leading-none mb-6">
            The Road Starts Here
          </h1>
          <p className="text-steel text-lg max-w-lg mx-auto mb-10">
            Apex Driving Authority is PARP&apos;s official civilian licensing organization.
            Get certified through the Academy or walk in to the DMV — either way, you leave
            with a real ADA credential.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/enroll"
              className="bg-gold text-navy font-semibold px-8 py-3 rounded-none hover:bg-gold-dk transition-colors"
            >
              Enroll as a Student
            </Link>
            <Link
              href="/about"
              className="border-[1.5px] border-gold text-gold font-semibold px-8 py-3 rounded-none hover:bg-gold hover:text-navy transition-colors"
            >
              Learn About ADA
            </Link>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold" />
      </section>

      {/* STATS BAR */}
      <section className="bg-navy-md py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-center">
          {statItems.map((stat, i) => (
            <div key={stat.label} className="flex items-center">
              {i > 0 && (
                <div className="w-[1.5px] h-12 bg-gold mx-4 md:mx-8 hidden sm:block" />
              )}
              <div className="text-center px-3 py-2">
                <p className="text-white font-black text-4xl">{stat.value}</p>
                <p className="text-steel text-[11px] font-medium tracking-widest uppercase mt-1">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TWO WAYS TO GET LICENSED */}
      <section className="bg-cream py-24">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-gold text-[11px] font-medium tracking-[3px] uppercase mb-3">
            Get Licensed
          </p>
          <h2 className="text-navy font-bold text-4xl mb-3">
            Two Ways to Get Licensed
          </h2>
          <p className="text-steel text-base mb-12">
            Choose the path that fits you. Same license either way.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* The Academy */}
            <div className="bg-white border border-navy-lt rounded-none p-8 flex flex-col">
              <h3 className="text-navy font-bold text-2xl mb-4">The Academy</h3>
              <ul className="space-y-3 flex-1">
                {[
                  "Complete our structured 4-module program",
                  "Learn from a certified ADA instructor",
                  "Your own vehicle, your own pace",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-gold font-bold mt-0.5">&mdash;</span>
                    <span className="text-steel text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/enroll"
                className="bg-gold text-navy font-semibold px-8 py-3 rounded-none hover:bg-gold-dk transition-colors text-center mt-6"
              >
                Enroll in the Academy
              </Link>
            </div>

            {/* The DMV */}
            <div className="bg-white border border-navy-lt rounded-none p-8 flex flex-col">
              <h3 className="text-navy font-bold text-2xl mb-4">The DMV</h3>
              <ul className="space-y-3 flex-1">
                {[
                  "Already know how to drive?",
                  "Walk in and sit a direct practical test",
                  "Same license, no school program required",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-gold font-bold mt-0.5">&mdash;</span>
                    <span className="text-steel text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/dmv"
                className="border-[1.5px] border-gold text-gold font-semibold px-8 py-3 rounded-none hover:bg-gold hover:text-navy transition-colors text-center mt-6"
              >
                Visit the DMV
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* THE LICENSE */}
      <section className="bg-navy py-24">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <LicenseCard />
          </div>
          <div>
            <h2 className="text-white font-bold text-4xl mb-4">
              Your ADA Driver&apos;s License
            </h2>
            <p className="text-steel text-base mb-6">
              Complete all four modules and pass the final assessment to receive your
              official ADA Driver&apos;s License — verifiable in the public registry.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Unique license number tracked in the registry",
                "Graded assessment with Distinction, Pass, or Conditional tiers",
                "Fully verifiable by any PARP community member",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-gold font-bold mt-0.5">&mdash;</span>
                  <span className="text-steel text-sm">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/enroll"
              className="bg-gold text-navy font-semibold px-8 py-3 rounded-none hover:bg-gold-dk transition-colors inline-block"
            >
              Start the Program
            </Link>
          </div>
        </div>
      </section>

      {/* INSTRUCTORS PREVIEW */}
      <section className="bg-cream py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-navy font-bold text-4xl mb-12 text-center">
            Taught by ADA Certified Instructors
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Director", initials: "DR", rank: "Director", sessions: 0 },
              { name: "Co-Director", initials: "CD", rank: "Co-Director", sessions: 0 },
              { name: "Instructor", initials: "IN", rank: "Instructor", sessions: 0 },
            ].map((inst) => (
              <div
                key={inst.name}
                className="bg-white border border-navy-lt rounded-none p-6 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-navy-md flex items-center justify-center mb-3">
                  <span className="text-gold font-black text-lg">{inst.initials}</span>
                </div>
                <p className="text-navy font-bold">{inst.name}</p>
                <span
                  className={`mt-2 text-xs font-semibold px-2 py-1 rounded-none border ${
                    inst.rank === "Director" || inst.rank === "Co-Director"
                      ? "border-gold text-gold"
                      : "border-[#4A9ADB] text-[#4A9ADB]"
                  }`}
                >
                  {inst.rank}
                </span>
                <p className="text-steel text-sm mt-3">{inst.sessions} sessions</p>
              </div>
            ))}
          </div>
          <p className="text-center mt-8">
            <Link href="/instructors" className="text-gold font-medium hover:underline text-sm">
              Want to teach? Graduates may apply.
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
