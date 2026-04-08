import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { getRankColors, getInitials } from "@/lib/data";
import type { Instructor } from "@/lib/data";

export const revalidate = 60;

async function getInstructors(): Promise<Instructor[]> {
  try {
    const { data } = await supabase
      .from("instructors")
      .select("*")
      .eq("active", true)
      .order("joined_at", { ascending: true });
    return (data as Instructor[]) ?? [];
  } catch {
    return [];
  }
}

export default async function InstructorsPage() {
  const instructors = await getInstructors();

  const displayInstructors =
    instructors.length > 0
      ? instructors
      : [
          {
            id: "placeholder-1",
            roblox_username: "Director",
            discord_username: "",
            rank: "Director",
            certified_modules: ["M1", "M2", "M3", "FINAL"],
            sessions_logged: 0,
            joined_at: new Date().toISOString(),
            active: true,
          },
          {
            id: "placeholder-2",
            roblox_username: "Co-Director",
            discord_username: "",
            rank: "Co-Director",
            certified_modules: ["M1", "M2", "M3", "FINAL"],
            sessions_logged: 0,
            joined_at: new Date().toISOString(),
            active: true,
          },
        ];

  return (
    <main>
      {/* HEADER */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-hero-radial" />
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="badge-blue mb-6 inline-block">Our Team</span>
          <h1 className="text-white font-display font-extrabold text-5xl md:text-6xl mb-6">
            Our Instructors
          </h1>
          <p className="text-steel text-xl max-w-xl mx-auto">
            Every ADA instructor is a program graduate.
          </p>
        </div>
      </section>

      {/* INSTRUCTOR GRID */}
      <section className="bg-navy-800 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayInstructors.map((inst) => {
              const colors = getRankColors(inst.rank);
              return (
                <div
                  key={inst.id}
                  className="glass-card rounded-2xl p-6 flex flex-col"
                >
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                      <span className="stat-number font-bold text-lg">
                        {getInitials(inst.roblox_username)}
                      </span>
                    </div>
                    <div>
                      <p className="text-white font-display font-bold">{inst.roblox_username}</p>
                      <span
                        className={`inline-block mt-1 text-[10px] font-display font-bold tracking-wider uppercase px-2.5 py-1 rounded-lg border ${colors.border} ${colors.text}`}
                        style={{ borderColor: `${inst.rank === "Director" || inst.rank === "Co-Director" ? "rgba(212,168,67,0.3)" : "rgba(74,154,219,0.3)"}` }}
                      >
                        {inst.rank}
                      </span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-steel/60 font-display text-[9px] tracking-[0.15em] uppercase mb-2">
                      Certified Modules
                    </p>
                    <div className="flex gap-1.5">
                      {inst.certified_modules.map((m) => (
                        <span key={m} className="badge-gray !text-[9px] !px-1.5 !py-0.5">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto pt-4 border-t border-surface-border flex items-center justify-between">
                    <p className="text-steel text-xs">
                      <span className="stat-number font-bold text-sm">{inst.sessions_logged}</span>{" "}
                      sessions logged
                    </p>
                    <span className="badge-green !text-[9px]">Active</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-navy-900 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-hero-radial" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-white font-display font-extrabold text-3xl mb-3">
            Certified by ADA. Trained by experience.
          </h2>
          <p className="text-steel text-sm mb-8">
            Want to join the instructor team? Graduate students may apply.
          </p>
          <Link href="/enroll" className="btn-outline">
            View Instructor Applications
          </Link>
        </div>
      </section>
    </main>
  );
}
