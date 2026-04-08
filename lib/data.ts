// ============================================================
// Types
// ============================================================

export interface Module {
  number: string;
  name: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  difficultyColor: string;
}

export interface GradeBand {
  grade: string;
  emoji: string;
  scoreRange: string;
  description: string;
}

export interface RankDefinition {
  name: string;
  color: string;
  borderColor: string;
  textColor: string;
  description: string;
  order: number;
}

export interface License {
  id: string;
  license_number: string;
  roblox_username: string;
  discord_username: string;
  grade: string;
  score: number;
  issue_date: string;
  expiry_date: string | null;
  status: "active" | "suspended" | "revoked";
  assessed_by: string;
  modules_completed: string[];
  license_type?: "academy" | "walkin";
}

export interface Instructor {
  id: string;
  roblox_username: string;
  discord_username: string;
  rank: string;
  certified_modules: string[];
  sessions_logged: number;
  joined_at: string;
  active: boolean;
}

// ============================================================
// Modules
// ============================================================

export const modules: Module[] = [
  {
    number: "01",
    name: "Basic Controls",
    description:
      "Learn vehicle fundamentals — starting, stopping, steering, and signalling in a controlled environment.",
    difficulty: "Beginner",
    difficultyColor: "bg-green-600",
  },
  {
    number: "02",
    name: "Highway",
    description:
      "Master highway driving — merging, lane discipline, speed management, and safe overtaking.",
    difficulty: "Intermediate",
    difficultyColor: "bg-amber-500",
  },
  {
    number: "03",
    name: "Urban Driving",
    description:
      "Navigate city roads — intersections, pedestrians, traffic signals, and complex junctions.",
    difficulty: "Intermediate",
    difficultyColor: "bg-amber-500",
  },
  {
    number: "04",
    name: "Final Assessment",
    description:
      "Complete a full assessed drive covering all modules. Graded by a certified instructor.",
    difficulty: "Advanced",
    difficultyColor: "bg-red-600",
  },
];

// ============================================================
// Grading Bands
// ============================================================

export const gradeBands: GradeBand[] = [
  {
    grade: "Distinction",
    emoji: "\uD83C\uDFC5",
    scoreRange: "90 \u2013 100%",
    description: "Exceptional performance",
  },
  {
    grade: "Pass",
    emoji: "\u2705",
    scoreRange: "70 \u2013 89%",
    description: "Competent driver, license issued",
  },
  {
    grade: "Conditional Pass",
    emoji: "\uD83D\uDCCB",
    scoreRange: "50 \u2013 69%",
    description: "Remedial lesson offered",
  },
  {
    grade: "Resit",
    emoji: "\u274C",
    scoreRange: "Below 50%",
    description: "24-hour cooldown, full reattempt",
  },
];

// ============================================================
// Rank Definitions
// ============================================================

export const ranks: RankDefinition[] = [
  {
    name: "Director",
    color: "#C9A84C",
    borderColor: "border-gold",
    textColor: "text-gold",
    description: "Oversees all ADA operations, curriculum, and instructor standards.",
    order: 1,
  },
  {
    name: "Co-Director",
    color: "#C9A84C",
    borderColor: "border-gold",
    textColor: "text-gold",
    description: "Supports the Director and manages day-to-day instructor coordination.",
    order: 2,
  },
  {
    name: "Senior Instructor",
    color: "#7ABDE6",
    borderColor: "border-[#7ABDE6]",
    textColor: "text-[#7ABDE6]",
    description: "Experienced instructor authorized to conduct final assessments.",
    order: 3,
  },
  {
    name: "DMV Senior Officer",
    color: "#E6C87A",
    borderColor: "border-[#E6C87A]",
    textColor: "text-[#E6C87A]",
    description: "Suspensions, revocations, appeal reviews.",
    order: 4,
  },
  {
    name: "DMV Officer",
    color: "#C9A84C",
    borderColor: "border-gold",
    textColor: "text-gold",
    description: "Walk-in tests, renewals, replacements, lookups.",
    order: 5,
  },
  {
    name: "Instructor",
    color: "#4A9ADB",
    borderColor: "border-[#4A9ADB]",
    textColor: "text-[#4A9ADB]",
    description: "Certified to lead all standard training modules.",
    order: 6,
  },
  {
    name: "Trainee Instructor",
    color: "#2A78C0",
    borderColor: "border-[#2A78C0]",
    textColor: "text-[#2A78C0]",
    description: "Graduate in training to become a full instructor. Shadows sessions.",
    order: 7,
  },
  {
    name: "Graduate",
    color: "#4ADB8A",
    borderColor: "border-[#4ADB8A]",
    textColor: "text-[#4ADB8A]",
    description: "Completed all modules and holds an ADA Driver\u2019s License.",
    order: 8,
  },
  {
    name: "Student",
    color: "#8FA9C8",
    borderColor: "border-steel",
    textColor: "text-steel",
    description: "Currently enrolled and progressing through the program.",
    order: 9,
  },
];

// ============================================================
// Helpers
// ============================================================

export function getRankColors(rank: string): { border: string; text: string } {
  const found = ranks.find((r) => r.name === rank);
  return found
    ? { border: found.borderColor, text: found.textColor }
    : { border: "border-steel", text: "text-steel" };
}

export function getInitials(username: string): string {
  return username
    .split(/[\s_]+/)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}
