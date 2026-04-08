import type { Metadata } from "next";
import { gradeBands, ranks } from "@/lib/data";

export const metadata: Metadata = {
  title: "About ADA | Apex Driving Authority",
  description:
    "Learn about ADA's mission, the Academy, the DMV, grading system, and rank structure.",
};

export default function AboutPage() {
  return (
    <main>
      {/* HEADER */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-hero-radial" />
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="badge-gold mb-6 inline-block">About Us</span>
          <h1 className="text-white font-display font-extrabold text-5xl md:text-6xl mb-6">
            About ADA
          </h1>
          <p className="text-steel text-xl max-w-2xl mx-auto leading-relaxed">
            We exist because the driving standard on PARP is a genuine hazard.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="relative bg-navy-800 py-24">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="badge-gold mb-4 inline-block">Our Purpose</span>
            <h2 className="text-white font-display font-extrabold text-4xl mb-6">Our Mission</h2>
            <p className="text-steel text-base leading-relaxed">
              Apex Driving Authority was founded to raise the bar for road safety
              within PARP. Too many drivers treat the roads as a playground &mdash;
              weaving through traffic, ignoring signals, and causing needless
              collisions. ADA provides structured certification through two paths:
              the Academy school program and the DMV walk-in testing system. No
              cost, no gimmicks &mdash; just proper standards from a team that
              cares about how people drive.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-8">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-gold mb-4">
              <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21z" fill="currentColor" opacity="0.3" />
              <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 5.25v2.75z" fill="currentColor" opacity="0.3" />
            </svg>
            <blockquote className="stat-number font-display font-bold text-2xl leading-snug">
              An ADA license isn&apos;t just proof you passed &mdash; it&apos;s
              proof you actually care about how you drive.
            </blockquote>
          </div>
        </div>
      </section>

      {/* TWO FUNCTIONS */}
      <section className="relative bg-navy-900 py-24">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-white font-display font-extrabold text-4xl md:text-5xl mb-4">
              One Organization. Two Functions.
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card rounded-2xl p-8">
              <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <h3 className="text-white font-display font-bold text-xl mb-3">The Academy</h3>
              <p className="text-steel text-sm mb-6">
                A structured driving school with instructor-led lessons and graded assessments.
              </p>
              <ul className="space-y-3">
                {[
                  "4 structured modules from basics to final assessment",
                  "Certified instructor-led sessions",
                  "Use your own vehicle on live roads",
                  "Graded final assessment with tiered results",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    <span className="text-steel text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card rounded-2xl p-8">
              <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M7 8h10M7 12h6M7 16h8" />
                </svg>
              </div>
              <h3 className="text-white font-display font-bold text-xl mb-3">The DMV</h3>
              <p className="text-steel text-sm mb-6">
                The licensing authority that handles everything beyond the school program.
              </p>
              <ul className="space-y-3">
                {[
                  "Walk-in practical tests for experienced drivers",
                  "License renewals before 60-day expiry",
                  "Public license lookup and verification",
                  "Suspension and revocation proceedings",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    <span className="text-steel text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* HOW SESSIONS WORK */}
      <section className="bg-navy-800 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="badge-blue mb-4 inline-block">The Process</span>
            <h2 className="text-white font-display font-extrabold text-4xl mb-4">
              How Sessions Work
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold">
                    <path d="M7 17m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M17 17m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0" />
                    <path d="M5 17H3v-6l2-5h9l4 5h1a2 2 0 0 1 2 2v4h-2" />
                    <path d="M9 17h6" />
                  </svg>
                ),
                title: "Your Vehicle",
                desc: "Bring your own car. ADA doesn't supply vehicles \u2014 you drive what you know.",
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                ),
                title: "Live Roads",
                desc: "All lessons take place on PARP's open roads with real traffic. No shortcuts.",
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                ),
                title: "Certified Instructors",
                desc: "Every ADA instructor has graduated the program themselves.",
              },
            ].map((card) => (
              <div key={card.title} className="glass-card rounded-2xl p-8">
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-6">
                  {card.icon}
                </div>
                <h3 className="text-white font-display font-bold text-lg mb-3">{card.title}</h3>
                <p className="text-steel text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GRADING SYSTEM */}
      <section className="bg-navy-900 py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="badge-gold mb-4 inline-block">Standards</span>
            <h2 className="text-white font-display font-extrabold text-4xl mb-4">
              Assessment Grading
            </h2>
          </div>
          <div className="glass-card rounded-2xl overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-surface-border">
                  <th className="table-header pl-6">Grade</th>
                  <th className="table-header">Score</th>
                  <th className="table-header">Description</th>
                </tr>
              </thead>
              <tbody>
                {gradeBands.map((band, i) => (
                  <tr
                    key={band.grade}
                    className={`border-b border-surface-border/50 ${
                      i % 2 === 0 ? "" : "bg-surface/30"
                    }`}
                  >
                    <td className="stat-number font-semibold py-4 pl-6 pr-4 text-sm">
                      {band.emoji} {band.grade}
                    </td>
                    <td className="text-white py-4 pr-4 text-sm font-body">{band.scoreRange}</td>
                    <td className="text-steel py-4 text-sm font-body">{band.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* RANK STRUCTURE */}
      <section className="bg-navy-800 py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="badge-blue mb-4 inline-block">Hierarchy</span>
            <h2 className="text-white font-display font-extrabold text-4xl mb-4">
              Rank Structure
            </h2>
          </div>
          <div className="space-y-3">
            {ranks.map((rank) => (
              <div
                key={rank.name}
                className="glass-card rounded-xl px-6 py-4 flex items-center gap-4"
              >
                <div
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: rank.color, boxShadow: `0 0 8px ${rank.color}40` }}
                />
                <div className="flex-1">
                  <p className="text-white font-display font-bold text-sm">{rank.name}</p>
                  <p className="text-steel text-xs">{rank.description}</p>
                </div>
                <span className="text-steel/40 font-display text-xs">#{rank.order}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
