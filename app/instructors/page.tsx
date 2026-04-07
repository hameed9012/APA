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
      <section className="bg-navy py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-white font-black text-5xl mb-4">Our Instructors</h1>
          <p className="text-steel text-xl">
            Every ADA instructor is a program graduate.
          </p>
        </div>
      </section>

      {/* INSTRUCTOR GRID */}
      <section className="bg-cream py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayInstructors.map((inst) => {
              const colors = getRankColors(inst.rank);
              return (
                <div
                  key={inst.id}
                  className="bg-white border border-navy-lt rounded-none p-6 flex flex-col"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-navy-md flex items-center justify-center shrink-0">
                      <span className="text-gold font-black text-lg">
                        {getInitials(inst.roblox_username)}
                      </span>
                    </div>
                    <div>
                      <p className="text-navy font-bold">{inst.roblox_username}</p>
                      <span
                        className={`inline-block mt-1 text-xs font-semibold px-2 py-1 rounded-none border ${colors.border} ${colors.text}`}
                      >
                        {inst.rank}
                      </span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <p className="text-steel text-[11px] font-medium tracking-widest uppercase mb-1">
                      Certified Modules
                    </p>
                    <div className="flex gap-1">
                      {inst.certified_modules.map((m) => (
                        <span
                          key={m}
                          className="bg-navy text-gold text-[10px] font-bold px-1.5 py-0.5 rounded-none"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-steel text-sm mb-4">
                    {inst.sessions_logged} sessions logged
                  </p>

                  <div className="mt-auto pt-3 border-t border-gold">
                    <p className="text-steel text-xs">Available for sessions</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-white font-bold text-2xl mb-2">
            Certified by ADA. Trained by experience.
          </h2>
          <p className="text-steel text-sm mb-6">
            Want to join the instructor team? Graduate students may apply.
          </p>
          <Link
            href="#"
            className="border-[1.5px] border-gold text-gold font-semibold px-8 py-3 rounded-none hover:bg-gold hover:text-navy transition-colors inline-block"
          >
            View Instructor Applications
          </Link>
        </div>
      </section>
    </main>
  );
}
