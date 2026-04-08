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
      dmvCases: dmvRes.count ?? 0,
    };
  } catch {
    return { graduates: 0, students: 0, instructors: 0, dmvCases: 0 };
  }
}

export default async function Home() {
  const stats = await getStats();

  const statItems = [
    { value: stats.graduates, label: "Licensed Drivers" },
    { value: stats.students, label: "Active Students" },
    { value: stats.instructors, label: "Instructors" },
    { value: stats.dmvCases, label: "DMV Cases" },
  ];

  return (
    <main>
      {/* ============================================================
          HERO
          ============================================================ */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 bg-hero-radial" />
        <div className="absolute inset-0 dot-grid opacity-40" />

        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-gold/3 rounded-full blur-[80px] animate-float" style={{ animationDelay: "3s" }} />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-surface-border bg-surface mb-8 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse-soft" />
            <span className="text-steel text-xs font-body font-medium tracking-wide">
              PARP Civilian Operations &mdash; Now Open
            </span>
          </div>

          <h1 className="text-white font-display font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.9] mb-6 animate-fade-up stagger-1">
            The Road
            <br />
            <span className="stat-number">Starts Here</span>
          </h1>

          <p className="text-steel text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up stagger-2">
            Apex Driving Authority is PARP&apos;s official civilian licensing
            organization. Get certified through the Academy or walk in to the
            DMV &mdash; either way, you leave with a real ADA credential.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up stagger-3">
            <Link href="/enroll" className="btn-primary">
              Enroll as a Student
            </Link>
            <Link href="/about" className="btn-outline">
              Learn About ADA
            </Link>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy-800 to-transparent" />
      </section>

      {/* ============================================================
          STATS
          ============================================================ */}
      <section className="relative bg-navy-800 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="glass-card rounded-2xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {statItems.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="stat-number text-4xl md:text-5xl mb-2">{stat.value}</p>
                  <p className="text-steel text-xs font-display font-semibold tracking-[0.15em] uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          TWO WAYS TO GET LICENSED
          ============================================================ */}
      <section className="relative bg-navy-800 py-24">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="badge-gold mb-4 inline-block">Get Licensed</span>
            <h2 className="text-white font-display font-extrabold text-4xl md:text-5xl mb-4">
              Two Paths, One License
            </h2>
            <p className="text-steel text-lg max-w-xl mx-auto">
              Choose the path that fits you. Same credential either way.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* The Academy */}
            <div className="glass-card rounded-2xl p-8 flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                </div>
                <h3 className="text-white font-display font-bold text-2xl">The Academy</h3>
              </div>
              <ul className="space-y-3 flex-1">
                {[
                  "Complete our structured 4-module program",
                  "Learn from a certified ADA instructor",
                  "Your own vehicle, your own pace",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    <span className="text-steel text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/enroll"
                className="btn-primary text-center mt-8"
              >
                Enroll in the Academy
              </Link>
            </div>

            {/* The DMV */}
            <div className="glass-card rounded-2xl p-8 flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold">
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <path d="M7 8h10M7 12h6M7 16h8" />
                  </svg>
                </div>
                <h3 className="text-white font-display font-bold text-2xl">The DMV</h3>
              </div>
              <ul className="space-y-3 flex-1">
                {[
                  "Already know how to drive?",
                  "Walk in and sit a direct practical test",
                  "Same license, no school program required",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    <span className="text-steel text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/dmv"
                className="btn-outline text-center mt-8"
              >
                Visit the DMV
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          THE LICENSE
          ============================================================ */}
      <section className="relative bg-navy-900 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-hero-radial opacity-50" />
        <div className="relative max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="flex justify-center">
            <LicenseCard />
          </div>
          <div>
            <span className="badge-gold mb-4 inline-block">Your Credential</span>
            <h2 className="text-white font-display font-extrabold text-4xl md:text-5xl mb-6">
              Your ADA
              <br />
              Driver&apos;s License
            </h2>
            <p className="text-steel text-base leading-relaxed mb-8">
              Complete all four modules and pass the final assessment to receive
              your official ADA Driver&apos;s License &mdash; verifiable in the
              public registry.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                "Unique license number tracked in the registry",
                "Graded assessment with Distinction, Pass, or Conditional tiers",
                "Fully verifiable by any PARP community member",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-gold">
                      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-steel text-sm">{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/enroll" className="btn-primary">
              Start the Program
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          INSTRUCTORS PREVIEW
          ============================================================ */}
      <section className="relative bg-navy-800 py-24">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="badge-blue mb-4 inline-block">Our Team</span>
            <h2 className="text-white font-display font-extrabold text-4xl md:text-5xl mb-4">
              ADA Certified Instructors
            </h2>
            <p className="text-steel text-lg max-w-xl mx-auto">
              Every ADA instructor has graduated the program themselves.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Director", initials: "DR", rank: "Director" },
              { name: "Co-Director", initials: "CD", rank: "Co-Director" },
              { name: "Instructor", initials: "IN", rank: "Instructor" },
            ].map((inst) => (
              <div
                key={inst.name}
                className="glass-card rounded-2xl p-6 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-4">
                  <span className="stat-number font-bold text-xl">{inst.initials}</span>
                </div>
                <p className="text-white font-display font-bold text-lg">{inst.name}</p>
                <span className="badge-gold mt-2">{inst.rank}</span>
              </div>
            ))}
          </div>

          <p className="text-center mt-10">
            <Link href="/instructors" className="text-gold font-body font-medium hover:underline text-sm">
              View all instructors &rarr;
            </Link>
          </p>
        </div>
      </section>

      {/* ============================================================
          CTA
          ============================================================ */}
      <section className="relative bg-navy-900 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-hero-radial" />
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-white font-display font-extrabold text-4xl md:text-5xl mb-6">
            Ready to Hit the Road?
          </h2>
          <p className="text-steel text-lg mb-10">
            Join hundreds of PARP players who&apos;ve earned their ADA credential.
            No cost, no gimmicks &mdash; just proper driving standards.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/enroll" className="btn-primary">
              Start Your Journey
            </Link>
            <Link href="/registry" className="btn-outline">
              Browse the Registry
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
