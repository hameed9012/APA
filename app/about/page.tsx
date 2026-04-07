import type { Metadata } from "next";
import { gradeBands, ranks } from "@/lib/data";

export const metadata: Metadata = {
  title: "About ADA | Apex Driving Academy",
  description:
    "Learn about ADA's mission, how sessions work, our grading system, and rank structure.",
};

export default function AboutPage() {
  return (
    <main>
      {/* HEADER */}
      <section className="bg-navy py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-white font-black text-5xl mb-4">About ADA</h1>
          <p className="text-steel text-xl">
            We exist because the driving standard on PARP is a genuine hazard.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="bg-cream py-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-navy font-bold text-3xl mb-4">Our Mission</h2>
            <p className="text-navy text-base leading-relaxed">
              Apex Driving Academy was founded to raise the bar for road safety within PARP.
              Too many drivers treat the roads as a playground — weaving through traffic,
              ignoring signals, and causing needless collisions. ADA provides a structured,
              instructor-led program that teaches real driving discipline using live roads and
              your own vehicle. No cost, no gimmicks — just proper education from certified
              instructors who have been through the program themselves.
            </p>
          </div>
          <div className="border-l-4 border-gold pl-6">
            <blockquote className="text-gold font-black text-2xl leading-snug">
              &ldquo;An ADA license isn&apos;t just proof you passed — it&apos;s proof you
              actually care about how you drive.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* HOW SESSIONS WORK */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-navy font-bold text-3xl mb-10 text-center">
            How Sessions Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                letter: "V",
                title: "Your Vehicle",
                desc: "Bring your own car. ADA doesn't supply vehicles — you drive what you know. This keeps sessions practical and realistic.",
              },
              {
                letter: "R",
                title: "Live Roads",
                desc: "All lessons take place on PARP's open roads with real traffic. No private tracks, no shortcuts. You learn by doing.",
              },
              {
                letter: "I",
                title: "Certified Instructors",
                desc: "Every ADA instructor has graduated the program themselves. They know the curriculum because they've completed it.",
              },
            ].map((card) => (
              <div
                key={card.letter}
                className="border border-navy-lt rounded-none p-6"
              >
                <div className="w-12 h-12 bg-navy flex items-center justify-center mb-4">
                  <span className="text-gold font-black text-xl">{card.letter}</span>
                </div>
                <h3 className="text-navy font-bold text-lg mb-2">{card.title}</h3>
                <p className="text-steel text-sm">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GRADING SYSTEM */}
      <section className="bg-navy py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-white font-bold text-3xl mb-10 text-center">
            Assessment Grading
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-navy-lt">
                  <th className="text-steel text-xs font-medium tracking-widest uppercase py-3 pr-4">
                    Grade
                  </th>
                  <th className="text-steel text-xs font-medium tracking-widest uppercase py-3 pr-4">
                    Score
                  </th>
                  <th className="text-steel text-xs font-medium tracking-widest uppercase py-3">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody>
                {gradeBands.map((band, i) => (
                  <tr
                    key={band.grade}
                    className={i % 2 === 0 ? "bg-navy" : "bg-navy-md"}
                  >
                    <td className="text-gold font-semibold py-4 pr-4">
                      {band.emoji} {band.grade}
                    </td>
                    <td className="text-white py-4 pr-4">{band.scoreRange}</td>
                    <td className="text-steel py-4">{band.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* RANK STRUCTURE */}
      <section className="bg-cream py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-navy font-bold text-3xl mb-10 text-center">
            Rank Structure
          </h2>
          <div className="divide-y divide-navy-lt">
            {ranks.map((rank) => (
              <div key={rank.name} className="flex items-center gap-4 py-4">
                <div
                  className="w-4 h-4 rounded-full shrink-0"
                  style={{ backgroundColor: rank.color }}
                />
                <div>
                  <p className="text-navy font-bold">{rank.name}</p>
                  <p className="text-steel text-sm">{rank.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
