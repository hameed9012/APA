# ADA Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete Apex Driving Academy website — 5 pages, Supabase database, Discord webhook enrollment, all matching the brand design system exactly.

**Architecture:** Next.js 14 App Router with TypeScript strict. Supabase Postgres for user-generated data (licenses, enrollments, instructors) with RLS. Static reference data in `lib/data.ts`. One API route for enrollment (writes to DB + fires Discord webhook). All pages server-rendered where possible, client components only for interactive elements (navbar mobile menu, enrollment form, registry search).

**Tech Stack:** Next.js 14, TypeScript, Tailwind CSS, Shadcn/ui, Supabase (`@supabase/supabase-js`), pnpm, Vercel

---

## File Structure

```
ada-website/
├── app/
│   ├── globals.css             — Tailwind directives + base styles
│   ├── layout.tsx              — Root layout: Inter font, Navbar, Footer
│   ├── page.tsx                — Homepage (server component, fetches stats)
│   ├── about/
│   │   └── page.tsx            — About page (static)
│   ├── enroll/
│   │   └── page.tsx            — Enrollment page (client component for form)
│   ├── registry/
│   │   └── page.tsx            — License registry (client component for search)
│   ├── instructors/
│   │   └── page.tsx            — Instructors page (server component)
│   └── api/
│       └── enroll/
│           └── route.ts        — POST handler: validate, insert, webhook
├── components/
│   ├── LogoMark.tsx            — SVG circular seal (3 variants)
│   ├── Navbar.tsx              — Sticky nav (client component for mobile menu)
│   ├── Footer.tsx              — Site footer (server component)
│   ├── LicenseCard.tsx         — License mockup card (server component)
│   └── ui/                     — Shadcn components (Button, Input, Textarea, Select, Label)
├── lib/
│   ├── supabase.ts             — Browser + server Supabase clients
│   ├── supabase-schema.sql     — DDL + RLS policies
│   └── data.ts                 — Static typed data (modules, grades, ranks)
├── public/
├── tailwind.config.ts          — Brand color tokens
├── tsconfig.json               — strict: true
├── postcss.config.mjs
├── next.config.mjs
├── .env.local.example          — Template for env vars
├── .gitignore
└── package.json
```

---

### Task 1: Project Scaffold + Tailwind Brand Tokens

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.mjs`, `postcss.config.mjs`, `tailwind.config.ts`, `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `.env.local.example`, `.gitignore`

- [ ] **Step 1: Initialize Next.js project with pnpm**

```bash
cd "/c/Users/Hameed/Downloads/ADA setup2.0/ADAwebsite"
pnpx create-next-app@14 . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --use-pnpm
```

Expected: Project scaffolded with `app/` directory, `tailwind.config.ts`, `package.json`.

- [ ] **Step 2: Replace tailwind.config.ts with brand tokens**

Replace the contents of `tailwind.config.ts`:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0D1B3E",
        "navy-dk": "#060D1F",
        "navy-md": "#152A56",
        "navy-lt": "#223C6A",
        gold: "#C9A84C",
        "gold-dk": "#967729",
        "gold-lt": "#EDDBAF",
        cream: "#FAF7EF",
        steel: "#8FA9C8",
      },
    },
  },
  plugins: [],
};
export default config;
```

- [ ] **Step 3: Set up globals.css with Tailwind directives**

Replace `app/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  @apply bg-navy text-white;
}
```

- [ ] **Step 4: Set up root layout with Inter font**

Replace `app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Apex Driving Academy | PARP Civilian Operations",
  description:
    "Structured, instructor-led driving certification for PARP. Use your own vehicle. No cost. Just proper RP driving education.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
```

- [ ] **Step 5: Set up minimal homepage placeholder**

Replace `app/page.tsx`:

```tsx
export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-navy">
      <h1 className="text-6xl font-black text-white">
        ADA
      </h1>
    </main>
  );
}
```

- [ ] **Step 6: Create .env.local.example**

Create `.env.local.example`:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
DISCORD_WEBHOOK_URL=
```

- [ ] **Step 7: Verify the dev server runs**

```bash
cd "/c/Users/Hameed/Downloads/ADA setup2.0/ADAwebsite"
pnpm dev
```

Expected: Server starts on localhost:3000. Page shows "ADA" in large white text on navy background. Inter font loads. Kill the server after verifying.

- [ ] **Step 8: Initialize git and commit**

```bash
git init
git add -A
git commit -m "feat: scaffold Next.js 14 project with brand tokens and Inter font"
```

---

### Task 2: Supabase Setup + Schema

**Files:**
- Create: `lib/supabase.ts`, `lib/supabase-schema.sql`
- Modify: `package.json` (add dependency)

- [ ] **Step 1: Install Supabase client**

```bash
pnpm add @supabase/supabase-js
```

- [ ] **Step 2: Create Supabase client utilities**

Create `lib/supabase.ts`:

```ts
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Browser client — public reads only
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Server client — for API routes that need write access
export function createServerClient() {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  return createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
  });
}
```

- [ ] **Step 3: Create the SQL schema file**

Create `lib/supabase-schema.sql`:

```sql
-- Apex Driving Academy — Supabase Schema
-- Run this in the Supabase SQL Editor to set up all tables and RLS policies.

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ============================================================
-- LICENSES
-- ============================================================
create table public.licenses (
  id uuid primary key default uuid_generate_v4(),
  license_number text unique not null,
  roblox_username text not null,
  discord_username text not null,
  grade text not null check (grade in ('Distinction', 'Pass', 'Conditional Pass', 'Resit')),
  score integer not null check (score >= 0 and score <= 100),
  issue_date timestamptz not null default now(),
  expiry_date timestamptz,
  status text not null default 'active' check (status in ('active', 'suspended', 'revoked')),
  assessed_by text not null,
  modules_completed text[] not null default '{}'
);

alter table public.licenses enable row level security;

create policy "Licenses are publicly readable"
  on public.licenses for select
  using (true);

-- ============================================================
-- ENROLLMENTS
-- ============================================================
create table public.enrollments (
  id uuid primary key default uuid_generate_v4(),
  roblox_username text not null,
  discord_username text not null,
  read_rules boolean not null default false,
  reason text not null,
  sessions_per_week text not null,
  preferred_times text not null,
  heard_about text,
  submitted_at timestamptz not null default now(),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  notes text
);

alter table public.enrollments enable row level security;

-- No anon access to enrollments — writes happen via service role in API route

-- ============================================================
-- INSTRUCTORS
-- ============================================================
create table public.instructors (
  id uuid primary key default uuid_generate_v4(),
  roblox_username text not null,
  discord_username text not null,
  rank text not null check (rank in ('Director', 'Co-Director', 'Senior Instructor', 'Instructor', 'Trainee Instructor', 'Graduate')),
  certified_modules text[] not null default '{}',
  sessions_logged integer not null default 0,
  joined_at timestamptz not null default now(),
  active boolean not null default true
);

alter table public.instructors enable row level security;

create policy "Instructors are publicly readable"
  on public.instructors for select
  using (true);
```

- [ ] **Step 4: Commit**

```bash
git add lib/supabase.ts lib/supabase-schema.sql package.json pnpm-lock.yaml
git commit -m "feat: add Supabase client and database schema with RLS"
```

---

### Task 3: Static Data + TypeScript Types

**Files:**
- Create: `lib/data.ts`

- [ ] **Step 1: Create lib/data.ts with all static reference data**

```ts
// ============================================================
// Types
// ============================================================

export interface Module {
  number: string;
  name: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  difficultyColor: string; // Tailwind bg class
}

export interface GradeBand {
  grade: string;
  emoji: string;
  scoreRange: string;
  description: string;
}

export interface RankDefinition {
  name: string;
  color: string; // hex color for circle
  borderColor: string; // Tailwind border class
  textColor: string; // Tailwind text class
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
    name: "Instructor",
    color: "#4A9ADB",
    borderColor: "border-[#4A9ADB]",
    textColor: "text-[#4A9ADB]",
    description: "Certified to lead all standard training modules.",
    order: 4,
  },
  {
    name: "Trainee Instructor",
    color: "#2A78C0",
    borderColor: "border-[#2A78C0]",
    textColor: "text-[#2A78C0]",
    description: "Graduate in training to become a full instructor. Shadows sessions.",
    order: 5,
  },
  {
    name: "Graduate",
    color: "#4ADB8A",
    borderColor: "border-[#4ADB8A]",
    textColor: "text-[#4ADB8A]",
    description: "Completed all modules and holds an ADA Driver\u2019s License.",
    order: 6,
  },
  {
    name: "Student",
    color: "#8FA9C8",
    borderColor: "border-steel",
    textColor: "text-steel",
    description: "Currently enrolled and progressing through the program.",
    order: 7,
  },
];

// ============================================================
// Rank color mapping (for instructor cards)
// ============================================================

export function getRankColors(rank: string): { border: string; text: string } {
  const found = ranks.find((r) => r.name === rank);
  return found
    ? { border: found.borderColor, text: found.textColor }
    : { border: "border-steel", text: "text-steel" };
}

// ============================================================
// Helper: get initials from username
// ============================================================

export function getInitials(username: string): string {
  return username
    .split(/[\s_]+/)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}
```

- [ ] **Step 2: Commit**

```bash
git add lib/data.ts
git commit -m "feat: add static reference data and TypeScript types"
```

---

### Task 4: Shadcn/ui Setup

**Files:**
- Create: `components/ui/button.tsx`, `components/ui/input.tsx`, `components/ui/textarea.tsx`, `components/ui/label.tsx`, `lib/utils.ts`, `components.json`

- [ ] **Step 1: Install Shadcn/ui dependencies and init**

```bash
pnpm add class-variance-authority clsx tailwind-merge lucide-react
pnpx shadcn-ui@latest init
```

When prompted:
- Style: Default
- Base color: Slate
- CSS variables: No
- tailwind.config: `tailwind.config.ts`
- Components: `components/ui`
- Utils: `lib/utils.ts`

- [ ] **Step 2: Install required Shadcn components**

```bash
pnpx shadcn-ui@latest add button input textarea label
```

- [ ] **Step 3: Verify build still works**

```bash
pnpm build
```

Expected: Build succeeds with no errors.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add Shadcn/ui with Button, Input, Textarea, Label components"
```

---

### Task 5: LogoMark Component

**Files:**
- Create: `components/LogoMark.tsx`

- [ ] **Step 1: Create the LogoMark SVG component**

Create `components/LogoMark.tsx`:

```tsx
interface LogoMarkProps {
  variant?: "dark" | "light" | "reversed";
  size?: number;
}

export default function LogoMark({ variant = "dark", size = 240 }: LogoMarkProps) {
  const colors = {
    dark: { bg: "none", innerBg: "#0D1B3E", ring: "#C9A84C", text: "#C9A84C" },
    light: { bg: "#FFFFFF", innerBg: "#0D1B3E", ring: "#C9A84C", text: "#C9A84C" },
    reversed: { bg: "none", innerBg: "#C9A84C", ring: "#0D1B3E", text: "#0D1B3E" },
  }[variant];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Apex Driving Academy seal"
    >
      {/* Background circle for light variant */}
      {variant === "light" && <circle cx="120" cy="120" r="120" fill={colors.bg} />}

      {/* Outer ring */}
      <circle cx="120" cy="120" r="100" fill="none" stroke={colors.ring} strokeWidth="8" />

      {/* Gap ring — hides space between outer and inner rings */}
      <circle cx="120" cy="120" r="92" fill="none" stroke={colors.innerBg} strokeWidth="4" />

      {/* Inner ring */}
      <circle cx="120" cy="120" r="90" fill="none" stroke={colors.ring} strokeWidth="2" />

      {/* Inner fill */}
      <circle cx="120" cy="120" r="89" fill={colors.innerBg} />

      {/* Arc text path */}
      <defs>
        <path id="arcPath" d="M 40,120 A 80,80 0 0,1 200,120" fill="none" />
      </defs>

      <text fill={colors.text} fontSize="9" fontWeight="600" letterSpacing="3">
        <textPath href="#arcPath" startOffset="50%" textAnchor="middle">
          APEX DRIVING ACADEMY &#xB7; CIVILIAN OPERATIONS &#xB7;
        </textPath>
      </text>

      {/* ADA text */}
      <text
        x="120"
        y="130"
        textAnchor="middle"
        fill={colors.text}
        fontSize="58"
        fontWeight="900"
        fontFamily="var(--font-inter), Inter, sans-serif"
      >
        ADA
      </text>

      {/* EST. PARP text */}
      <text
        x="120"
        y="155"
        textAnchor="middle"
        fill={colors.text}
        fontSize="10"
        fontWeight="600"
        fontFamily="var(--font-inter), Inter, sans-serif"
        letterSpacing="4"
      >
        EST. PARP
      </text>
    </svg>
  );
}
```

- [ ] **Step 2: Smoke-test by rendering in homepage**

Temporarily update `app/page.tsx`:

```tsx
import LogoMark from "@/components/LogoMark";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center gap-8 bg-navy">
      <LogoMark variant="dark" size={200} />
      <LogoMark variant="light" size={200} />
      <LogoMark variant="reversed" size={200} />
    </main>
  );
}
```

Run `pnpm dev` and verify all three variants render correctly at localhost:3000.

- [ ] **Step 3: Commit**

```bash
git add components/LogoMark.tsx app/page.tsx
git commit -m "feat: add LogoMark SVG component with dark/light/reversed variants"
```

---

### Task 6: Navbar Component

**Files:**
- Create: `components/Navbar.tsx`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Create the Navbar component**

Create `components/Navbar.tsx`:

```tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoMark from "./LogoMark";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/enroll", label: "Enroll" },
  { href: "/registry", label: "Registry" },
  { href: "/instructors", label: "Instructors" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-navy h-[72px] flex items-center px-6 lg:px-12">
      {/* Left: Logo + Brand */}
      <Link href="/" className="flex items-center gap-3 shrink-0">
        <LogoMark variant="dark" size={40} />
        <div className="w-[1.5px] h-10 bg-gold" />
        <div className="flex flex-col">
          <span className="text-white font-black text-2xl leading-none">APEX</span>
          <span className="text-gold font-semibold text-[10px] tracking-widest">
            DRIVING ACADEMY
          </span>
        </div>
      </Link>

      {/* Center: Desktop Nav Links */}
      <div className="hidden md:flex items-center gap-8 mx-auto">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`text-sm font-medium transition-colors ${
              pathname === link.href ? "text-gold" : "text-steel hover:text-gold"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Right: CTA */}
      <Link
        href="/enroll"
        className="hidden md:block bg-gold text-navy font-semibold px-6 py-2 rounded-none hover:bg-gold-dk transition-colors shrink-0"
      >
        Enroll Now
      </Link>

      {/* Mobile: Hamburger */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="md:hidden ml-auto text-white p-2"
        aria-label="Toggle menu"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {mobileOpen ? (
            <path d="M6 6l12 12M6 18L18 6" />
          ) : (
            <path d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile: Dropdown */}
      {mobileOpen && (
        <div className="absolute top-[72px] left-0 right-0 bg-navy border-t border-navy-lt md:hidden">
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-sm font-medium transition-colors ${
                  pathname === link.href ? "text-gold" : "text-steel hover:text-gold"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/enroll"
              onClick={() => setMobileOpen(false)}
              className="bg-gold text-navy font-semibold px-6 py-2 rounded-none text-center hover:bg-gold-dk transition-colors mt-2"
            >
              Enroll Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
```

- [ ] **Step 2: Add Navbar to root layout**

Update `app/layout.tsx` — add import and render Navbar inside body before `{children}`:

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Apex Driving Academy | PARP Civilian Operations",
  description:
    "Structured, instructor-led driving certification for PARP. Use your own vehicle. No cost. Just proper RP driving education.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Verify navbar renders and mobile menu works**

Run `pnpm dev`. Check:
- Navbar is sticky at top, navy background, 72px height
- Logo mark + brand text on left
- Nav links centered, gold on active page
- "Enroll Now" button on right
- Resize to mobile: hamburger appears, menu toggles

- [ ] **Step 4: Commit**

```bash
git add components/Navbar.tsx app/layout.tsx
git commit -m "feat: add sticky Navbar with mobile hamburger menu"
```

---

### Task 7: Footer Component

**Files:**
- Create: `components/Footer.tsx`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Create the Footer component**

Create `components/Footer.tsx`:

```tsx
import Link from "next/link";
import LogoMark from "./LogoMark";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/enroll", label: "Enroll" },
  { href: "/registry", label: "Registry" },
  { href: "/instructors", label: "Instructors" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-dk">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Col 1: Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <LogoMark variant="dark" size={48} />
              <div className="flex flex-col">
                <span className="text-white font-black text-lg leading-none">APEX</span>
                <span className="text-gold font-semibold text-[10px] tracking-widest">
                  DRIVING ACADEMY
                </span>
              </div>
            </div>
            <p className="text-steel italic text-sm">
              Drive with purpose. Teach with precision.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-steel text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Community */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4">Community</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href="#"
                  className="text-steel text-sm hover:text-gold transition-colors"
                >
                  Discord
                </a>
              </li>
              <li>
                <span className="text-steel text-sm">PARP Server</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t-[1.5px] border-gold">
        <p className="text-center text-steel text-[11px] py-6 px-6">
          Apex Driving Academy &middot; PARP Civilian Operations &middot; Drive with purpose.
          Teach with precision.
        </p>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Add Footer to root layout**

Update `app/layout.tsx` — add Footer import and render after `{children}`:

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Apex Driving Academy | PARP Civilian Operations",
  description:
    "Structured, instructor-led driving certification for PARP. Use your own vehicle. No cost. Just proper RP driving education.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Verify footer renders**

Run `pnpm dev`. Check: three-column layout, gold bottom rule, correct text.

- [ ] **Step 4: Commit**

```bash
git add components/Footer.tsx app/layout.tsx
git commit -m "feat: add Footer component with brand, quick links, and community"
```

---

### Task 8: LicenseCard Component

**Files:**
- Create: `components/LicenseCard.tsx`

- [ ] **Step 1: Create the LicenseCard mockup component**

Create `components/LicenseCard.tsx`:

```tsx
import LogoMark from "./LogoMark";

export default function LicenseCard() {
  return (
    <div className="w-full max-w-[380px] border-2 border-gold bg-navy-md rounded-none overflow-hidden">
      {/* Gold header bar */}
      <div className="bg-gold px-4 py-2 flex items-center justify-between">
        <div>
          <p className="text-navy font-bold text-sm">DRIVER&apos;S LICENSE</p>
          <p className="text-navy text-[9px] font-medium tracking-wider">
            CIVILIAN OPERATIONS &middot; PARP
          </p>
        </div>
        <LogoMark variant="reversed" size={36} />
      </div>

      {/* Body */}
      <div className="p-4 flex gap-4">
        {/* Photo placeholder */}
        <div className="w-20 h-24 bg-navy-lt border border-navy-lt flex items-center justify-center shrink-0">
          <span className="text-steel text-[10px] font-medium">PHOTO</span>
        </div>

        {/* Fields */}
        <div className="flex flex-col gap-1.5 text-[11px] w-full">
          <div>
            <span className="text-steel">Name</span>
            <p className="text-white font-semibold">John Doe</p>
          </div>
          <div>
            <span className="text-steel">License No.</span>
            <p className="text-gold font-semibold">ADA-0001</p>
          </div>
          <div className="flex gap-4">
            <div>
              <span className="text-steel">Issue Date</span>
              <p className="text-white font-medium">01/01/2026</p>
            </div>
            <div>
              <span className="text-steel">Class</span>
              <p className="text-white font-medium">Standard</p>
            </div>
          </div>
          <div>
            <span className="text-steel">Assessed By</span>
            <p className="text-white font-medium">Instructor Name</p>
          </div>
          <div>
            <span className="text-steel">Modules</span>
            <div className="flex gap-1 mt-0.5">
              {["M1", "M2", "M3", "FINAL"].map((m) => (
                <span
                  key={m}
                  className="bg-gold text-navy text-[9px] font-bold px-1.5 py-0.5 rounded-none"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-navy-dk px-4 py-2 flex justify-between text-[10px]">
        <div>
          <span className="text-steel">Issued By</span>
          <p className="text-white font-medium">Apex Driving Academy</p>
        </div>
        <div className="text-right">
          <span className="text-steel">Grade</span>
          <p className="text-gold font-bold">Distinction</p>
        </div>
        <div className="text-right">
          <span className="text-steel">Score</span>
          <p className="text-white font-bold">95%</p>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/LicenseCard.tsx
git commit -m "feat: add LicenseCard mockup component"
```

---

### Task 9: Homepage

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Build the complete homepage**

Replace `app/page.tsx`:

```tsx
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { modules } from "@/lib/data";
import LogoMark from "@/components/LogoMark";
import LicenseCard from "@/components/LicenseCard";

export const revalidate = 60; // revalidate stats every 60 seconds

async function getStats() {
  const [licensesRes, studentsRes, instructorsRes] = await Promise.all([
    supabase.from("licenses").select("*", { count: "exact", head: true }).eq("status", "active"),
    supabase.from("enrollments").select("*", { count: "exact", head: true }).eq("status", "approved"),
    supabase.from("instructors").select("*", { count: "exact", head: true }).eq("active", true),
  ]);

  return {
    graduates: licensesRes.count ?? 0,
    students: studentsRes.count ?? 0,
    instructors: instructorsRes.count ?? 0,
    modules: 0, // tracked separately if needed
  };
}

export default async function Home() {
  const stats = await getStats();

  const statItems = [
    { value: stats.graduates, label: "Licensed Graduates" },
    { value: stats.students, label: "Active Students" },
    { value: stats.instructors, label: "Certified Instructors" },
    { value: stats.modules, label: "Modules Completed" },
  ];

  return (
    <main>
      {/* ============================================================ */}
      {/* HERO */}
      {/* ============================================================ */}
      <section className="relative bg-navy min-h-screen flex items-center justify-center">
        {/* Diagonal line texture */}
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
            The Standard for Road Safety
          </h1>
          <p className="text-steel text-lg max-w-lg mx-auto mb-10">
            Apex Driving Academy offers structured, instructor-led driving certification for
            PARP. Use your own vehicle. No cost. Just proper RP driving education.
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

        {/* Bottom gold rule */}
        <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold" />
      </section>

      {/* ============================================================ */}
      {/* STATS BAR */}
      {/* ============================================================ */}
      <section className="bg-navy-md py-8">
        <div className="max-w-5xl mx-auto px-6 flex flex-wrap items-center justify-center">
          {statItems.map((stat, i) => (
            <div key={stat.label} className="flex items-center">
              {i > 0 && (
                <div className="w-[1.5px] h-12 bg-gold mx-6 md:mx-10 hidden sm:block" />
              )}
              <div className="text-center px-4 py-2">
                <p className="text-white font-black text-4xl">{stat.value}</p>
                <p className="text-steel text-[11px] font-medium tracking-widest uppercase mt-1">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* HOW IT WORKS */}
      {/* ============================================================ */}
      <section className="bg-cream py-24">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-gold text-[11px] font-medium tracking-[3px] uppercase mb-3">
            The Program
          </p>
          <h2 className="text-navy font-bold text-4xl mb-3">
            From enrollment to certification
          </h2>
          <p className="text-steel text-base mb-12">
            Four structured modules. Your own vehicle. Your own pace.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {modules.map((mod) => (
              <div
                key={mod.number}
                className="bg-white border border-navy-lt rounded-none p-6 flex flex-col"
              >
                <p className="text-gold text-[11px] font-black tracking-widest mb-3">
                  {mod.number}
                </p>
                <h3 className="text-navy font-bold text-base mb-2">{mod.name}</h3>
                <p className="text-steel text-sm flex-1">{mod.description}</p>
                <div className="mt-4">
                  <span
                    className={`${mod.difficultyColor} text-white text-xs font-semibold px-2 py-1 rounded-none`}
                  >
                    {mod.difficulty}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="text-steel italic text-sm text-center mt-8">
            Students progress at their own pace. There are no time limits.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* THE LICENSE */}
      {/* ============================================================ */}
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

      {/* ============================================================ */}
      {/* INSTRUCTORS PREVIEW */}
      {/* ============================================================ */}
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
```

- [ ] **Step 2: Verify homepage renders all sections**

Run `pnpm dev`. Check each section: hero with texture, stats bar, module cards, license card, instructor preview. Note: if Supabase env vars are not set yet, stats will show 0 (the fallback). This is expected.

- [ ] **Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: build complete homepage with hero, stats, modules, license, instructors"
```

---

### Task 10: About Page

**Files:**
- Create: `app/about/page.tsx`

- [ ] **Step 1: Create the About page**

Create `app/about/page.tsx`:

```tsx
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
      {/* ============================================================ */}
      {/* HEADER */}
      {/* ============================================================ */}
      <section className="bg-navy py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-white font-black text-5xl mb-4">About ADA</h1>
          <p className="text-steel text-xl">
            We exist because the driving standard on PARP is a genuine hazard.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* MISSION */}
      {/* ============================================================ */}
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

      {/* ============================================================ */}
      {/* HOW SESSIONS WORK */}
      {/* ============================================================ */}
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

      {/* ============================================================ */}
      {/* GRADING SYSTEM */}
      {/* ============================================================ */}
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

      {/* ============================================================ */}
      {/* RANK STRUCTURE */}
      {/* ============================================================ */}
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
```

- [ ] **Step 2: Verify about page renders**

Run `pnpm dev`, navigate to `/about`. Check all five sections render correctly.

- [ ] **Step 3: Commit**

```bash
git add app/about/page.tsx
git commit -m "feat: build About page with mission, sessions, grading, ranks"
```

---

### Task 11: Enrollment API Route

**Files:**
- Create: `app/api/enroll/route.ts`

- [ ] **Step 1: Create the enrollment API route**

Create `app/api/enroll/route.ts`:

```ts
import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";

interface EnrollmentBody {
  roblox_username: string;
  discord_username: string;
  read_rules: boolean;
  reason: string;
  sessions_per_week: string;
  preferred_times: string;
  heard_about?: string;
}

export async function POST(request: NextRequest) {
  let body: EnrollmentBody;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  // Validate required fields
  const { roblox_username, discord_username, read_rules, reason, sessions_per_week, preferred_times } = body;

  if (!roblox_username || !discord_username || !reason || !sessions_per_week || !preferred_times) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (!read_rules) {
    return NextResponse.json({ error: "You must read the ADA rules before enrolling" }, { status: 400 });
  }

  // Insert into Supabase
  const supabase = createServerClient();
  const { error: dbError } = await supabase.from("enrollments").insert({
    roblox_username: roblox_username.trim(),
    discord_username: discord_username.trim(),
    read_rules,
    reason: reason.trim(),
    sessions_per_week,
    preferred_times,
    heard_about: body.heard_about?.trim() || null,
  });

  if (dbError) {
    console.error("Supabase insert error:", dbError);
    return NextResponse.json({ error: "Failed to save enrollment" }, { status: 500 });
  }

  // Fire Discord webhook
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          embeds: [
            {
              title: "New ADA Enrollment Application",
              color: 0xc9a84c,
              fields: [
                { name: "Roblox Username", value: roblox_username, inline: true },
                { name: "Discord Username", value: discord_username, inline: true },
                { name: "Sessions/Week", value: sessions_per_week, inline: true },
                { name: "Preferred Times", value: preferred_times, inline: true },
                { name: "Reason", value: reason },
                ...(body.heard_about
                  ? [{ name: "Heard About ADA", value: body.heard_about }]
                  : []),
              ],
              timestamp: new Date().toISOString(),
            },
          ],
        }),
      });
    } catch (webhookError) {
      // Log but don't fail the request — enrollment is already saved
      console.error("Discord webhook error:", webhookError);
    }
  }

  return NextResponse.json({ success: true });
}
```

- [ ] **Step 2: Commit**

```bash
git add app/api/enroll/route.ts
git commit -m "feat: add enrollment API route with Supabase insert and Discord webhook"
```

---

### Task 12: Enrollment Page

**Files:**
- Create: `app/enroll/page.tsx`

- [ ] **Step 1: Create the Enrollment page**

Create `app/enroll/page.tsx`:

```tsx
"use client";

import { useState, FormEvent } from "react";
import type { Metadata } from "next";

// Metadata must be exported from a server component, so we set it via head
// For client components, we use the document title approach or a layout.
// We'll handle metadata in a separate layout or via generateMetadata in a parent.

const requirements = [
  "Read and understood the ADA rules",
  "Active PARP player",
  "Available for at least one session per week",
  "No active bans in PARP",
];

interface FormData {
  roblox_username: string;
  discord_username: string;
  read_rules: string;
  reason: string;
  sessions_per_week: string;
  preferred_times: string;
  heard_about: string;
}

export default function EnrollPage() {
  const [form, setForm] = useState<FormData>({
    roblox_username: "",
    discord_username: "",
    read_rules: "",
    reason: "",
    sessions_per_week: "",
    preferred_times: "",
    heard_about: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function update(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          read_rules: form.read_rules === "yes",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      {/* HEADER */}
      <section className="bg-navy py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-white font-black text-5xl mb-4">Join ADA</h1>
          <p className="text-steel text-xl">
            Enrollment is open. Use your own vehicle. No cost. Just show up and drive.
          </p>
        </div>
      </section>

      {/* FORM SECTION */}
      <section className="bg-cream py-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Requirements */}
          <div>
            <h2 className="text-navy font-bold text-2xl mb-6">Requirements</h2>
            <ul className="space-y-4">
              {requirements.map((req) => (
                <li key={req} className="flex items-start gap-3">
                  <span className="text-gold font-bold text-lg">&#10003;</span>
                  <span className="text-navy text-sm">{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="bg-white border border-navy rounded-none p-8">
            {submitted ? (
              <div className="border-2 border-green-600 rounded-none p-6">
                <h3 className="text-green-700 font-bold text-lg mb-2">
                  Application Received
                </h3>
                <p className="text-navy text-sm">
                  A staff member will review your application and assign your Student role
                  within 24 hours. You will be contacted via Discord.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Roblox Username */}
                <div>
                  <label className="text-navy text-sm font-semibold block mb-1">
                    Roblox Username
                  </label>
                  <input
                    type="text"
                    required
                    value={form.roblox_username}
                    onChange={(e) => update("roblox_username", e.target.value)}
                    className="w-full border border-navy rounded-none px-3 py-2 text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>

                {/* Discord Username */}
                <div>
                  <label className="text-navy text-sm font-semibold block mb-1">
                    Discord Username
                  </label>
                  <input
                    type="text"
                    required
                    value={form.discord_username}
                    onChange={(e) => update("discord_username", e.target.value)}
                    className="w-full border border-navy rounded-none px-3 py-2 text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>

                {/* Read Rules */}
                <div>
                  <label className="text-navy text-sm font-semibold block mb-2">
                    Have you read the ADA rules?
                  </label>
                  <div className="flex gap-6">
                    {["yes", "no"].map((val) => (
                      <label key={val} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="read_rules"
                          value={val}
                          checked={form.read_rules === val}
                          onChange={(e) => update("read_rules", e.target.value)}
                          className="accent-gold"
                          required
                        />
                        <span className="text-navy text-sm capitalize">{val === "yes" ? "Yes" : "No"}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Reason */}
                <div>
                  <label className="text-navy text-sm font-semibold block mb-1">
                    Why do you want to join ADA?
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.reason}
                    onChange={(e) => update("reason", e.target.value)}
                    className="w-full border border-navy rounded-none px-3 py-2 text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold resize-none"
                  />
                </div>

                {/* Sessions per week */}
                <div>
                  <label className="text-navy text-sm font-semibold block mb-1">
                    Sessions per week you can commit to
                  </label>
                  <select
                    required
                    value={form.sessions_per_week}
                    onChange={(e) => update("sessions_per_week", e.target.value)}
                    className="w-full border border-navy rounded-none px-3 py-2 text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold bg-white"
                  >
                    <option value="">Select...</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4+">4+</option>
                  </select>
                </div>

                {/* Preferred times */}
                <div>
                  <label className="text-navy text-sm font-semibold block mb-1">
                    Preferred lesson times
                  </label>
                  <select
                    required
                    value={form.preferred_times}
                    onChange={(e) => update("preferred_times", e.target.value)}
                    className="w-full border border-navy rounded-none px-3 py-2 text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold bg-white"
                  >
                    <option value="">Select...</option>
                    <option value="Evenings">Evenings</option>
                    <option value="Weekends">Weekends</option>
                    <option value="Flexible">Flexible</option>
                    <option value="Any">Any</option>
                  </select>
                </div>

                {/* Heard about */}
                <div>
                  <label className="text-navy text-sm font-semibold block mb-1">
                    How did you hear about ADA?{" "}
                    <span className="text-steel font-normal">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={form.heard_about}
                    onChange={(e) => update("heard_about", e.target.value)}
                    className="w-full border border-navy rounded-none px-3 py-2 text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>

                {error && (
                  <p className="text-red-600 text-sm font-medium">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gold text-navy font-semibold py-3 rounded-none hover:bg-gold-dk transition-colors disabled:opacity-50"
                >
                  {submitting ? "Submitting..." : "Submit Enrollment Application"}
                </button>

                <p className="text-steel text-xs text-center">
                  Applications are reviewed within 24 hours.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* WHAT HAPPENS NEXT */}
      <section className="bg-navy py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
            {[
              {
                step: "1",
                title: "Application Reviewed",
                desc: "Staff review within 24 hours",
              },
              {
                step: "2",
                title: "Student Role Assigned",
                desc: "Access unlocked to lesson booking",
              },
              {
                step: "3",
                title: "Book Your First Lesson",
                desc: "Schedule Module 1",
              },
            ].map((item, i) => (
              <div key={item.step} className="flex items-center gap-4 flex-1">
                {i > 0 && (
                  <div className="hidden md:block w-12 h-[1.5px] bg-gold shrink-0" />
                )}
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-gold font-black text-sm">{item.step}</span>
                    <h3 className="text-white font-bold text-sm">{item.title}</h3>
                  </div>
                  <p className="text-steel text-xs">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
```

- [ ] **Step 2: Create metadata layout for enroll page**

Create `app/enroll/layout.tsx`:

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Join ADA | Apex Driving Academy",
  description:
    "Enroll in Apex Driving Academy. Use your own vehicle. No cost. Structured driving certification for PARP.",
};

export default function EnrollLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
```

- [ ] **Step 3: Verify the enrollment page and form work**

Run `pnpm dev`, navigate to `/enroll`. Check: requirements checklist, all form fields render, form validation works (try submitting empty). Note: actual submission will fail without Supabase env vars — the UI error handling should display gracefully.

- [ ] **Step 4: Commit**

```bash
git add app/enroll/page.tsx app/enroll/layout.tsx
git commit -m "feat: build Enrollment page with form, validation, and success state"
```

---

### Task 13: License Registry Page

**Files:**
- Create: `app/registry/page.tsx`, `app/registry/layout.tsx`

- [ ] **Step 1: Create the Registry page**

Create `app/registry/page.tsx`:

```tsx
"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import type { License } from "@/lib/data";

export default function RegistryPage() {
  const [search, setSearch] = useState("");
  const [licenses, setLicenses] = useState<License[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    fetchLicenses();
  }, []);

  async function fetchLicenses(query?: string) {
    setLoading(true);
    let req = supabase
      .from("licenses")
      .select("*", { count: "exact" })
      .order("issue_date", { ascending: false });

    if (query && query.trim()) {
      req = req.or(
        `license_number.ilike.%${query.trim()}%,roblox_username.ilike.%${query.trim()}%`
      );
    }

    const { data, count } = await req;
    setLicenses((data as License[]) ?? []);
    setTotalCount(count ?? 0);
    setLoading(false);
  }

  function handleSearch() {
    fetchLicenses(search);
  }

  function gradeColor(grade: string): string {
    if (grade === "Distinction") return "text-gold";
    if (grade === "Pass") return "text-green-500";
    return "text-steel";
  }

  function statusBadge(status: string) {
    const styles: Record<string, string> = {
      active: "bg-green-600 text-white",
      suspended: "bg-red-600 text-white",
      revoked: "bg-gray-500 text-white",
    };
    return (
      <span
        className={`text-xs font-semibold px-2 py-0.5 rounded-none ${styles[status] ?? "bg-gray-500 text-white"}`}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  }

  return (
    <main>
      {/* HEADER */}
      <section className="bg-navy py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-white font-black text-5xl mb-4">License Registry</h1>
          <p className="text-steel text-xl">
            Every ADA Driver&apos;s License ever issued. Fully verifiable.
          </p>
        </div>
      </section>

      {/* SEARCH + TABLE */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          {/* Search bar */}
          <div className="flex gap-0 mb-8">
            <input
              type="text"
              placeholder="Search by name or license number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="flex-1 border border-navy rounded-none px-4 py-3 text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold"
            />
            <button
              onClick={handleSearch}
              className="bg-gold text-navy font-semibold px-6 py-3 rounded-none hover:bg-gold-dk transition-colors"
            >
              Search
            </button>
          </div>

          {loading ? (
            <p className="text-steel text-center py-12">Loading...</p>
          ) : licenses.length === 0 ? (
            /* Empty state */
            <div className="text-center py-16">
              <p className="text-navy font-black text-7xl">{totalCount}</p>
              <p className="text-steel text-sm mt-2">Licenses Issued</p>
              <p className="text-steel text-xs mt-4">
                The registry grows as students complete the program.
              </p>
            </div>
          ) : (
            /* Table */
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b-2 border-navy-lt">
                    <th className="text-navy text-xs font-semibold tracking-widest uppercase py-3 pr-4">
                      License No.
                    </th>
                    <th className="text-navy text-xs font-semibold tracking-widest uppercase py-3 pr-4">
                      Holder
                    </th>
                    <th className="text-navy text-xs font-semibold tracking-widest uppercase py-3 pr-4">
                      Grade
                    </th>
                    <th className="text-navy text-xs font-semibold tracking-widest uppercase py-3 pr-4">
                      Issue Date
                    </th>
                    <th className="text-navy text-xs font-semibold tracking-widest uppercase py-3 pr-4">
                      Modules
                    </th>
                    <th className="text-navy text-xs font-semibold tracking-widest uppercase py-3">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {licenses.map((lic) => (
                    <tr
                      key={lic.id}
                      className="border-b border-navy-lt hover:bg-gold-lt transition-colors"
                    >
                      <td className="text-gold font-semibold py-3 pr-4 text-sm">
                        {lic.license_number}
                      </td>
                      <td className="text-navy py-3 pr-4 text-sm">
                        {lic.roblox_username}
                      </td>
                      <td className={`font-semibold py-3 pr-4 text-sm ${gradeColor(lic.grade)}`}>
                        {lic.grade}
                      </td>
                      <td className="text-navy py-3 pr-4 text-sm">
                        {new Date(lic.issue_date).toLocaleDateString()}
                      </td>
                      <td className="py-3 pr-4">
                        <div className="flex gap-1">
                          {lic.modules_completed.map((m) => (
                            <span
                              key={m}
                              className="bg-navy text-gold text-[10px] font-bold px-1.5 py-0.5 rounded-none"
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-3">{statusBadge(lic.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
```

- [ ] **Step 2: Create metadata layout for registry**

Create `app/registry/layout.tsx`:

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "License Registry | Apex Driving Academy",
  description:
    "Search and verify ADA Driver's Licenses. Every license ever issued is publicly listed.",
};

export default function RegistryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
```

- [ ] **Step 3: Verify registry page renders**

Run `pnpm dev`, navigate to `/registry`. Should show empty state with "0" and search bar. Search functionality depends on Supabase connection.

- [ ] **Step 4: Commit**

```bash
git add app/registry/page.tsx app/registry/layout.tsx
git commit -m "feat: build License Registry page with search and empty state"
```

---

### Task 14: Instructors Page

**Files:**
- Create: `app/instructors/page.tsx`, `app/instructors/layout.tsx`

- [ ] **Step 1: Create the Instructors page**

Create `app/instructors/page.tsx`:

```tsx
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { getRankColors, getInitials } from "@/lib/data";
import type { Instructor } from "@/lib/data";

export const revalidate = 60;

async function getInstructors(): Promise<Instructor[]> {
  const { data } = await supabase
    .from("instructors")
    .select("*")
    .eq("active", true)
    .order("joined_at", { ascending: true });
  return (data as Instructor[]) ?? [];
}

export default async function InstructorsPage() {
  const instructors = await getInstructors();

  // Fallback placeholder instructors if database is empty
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
                  {/* Avatar */}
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

                  {/* Certified modules */}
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

                  {/* Sessions */}
                  <p className="text-steel text-sm mb-4">
                    {inst.sessions_logged} sessions logged
                  </p>

                  {/* Bottom */}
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
```

- [ ] **Step 2: Create metadata layout for instructors**

Create `app/instructors/layout.tsx`:

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Instructors | Apex Driving Academy",
  description:
    "Meet the ADA instructor team. Every instructor is a program graduate certified to lead training sessions.",
};

export default function InstructorsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
```

- [ ] **Step 3: Verify instructors page renders**

Run `pnpm dev`, navigate to `/instructors`. Should show placeholder Director and Co-Director cards with proper rank badges and module chips.

- [ ] **Step 4: Commit**

```bash
git add app/instructors/page.tsx app/instructors/layout.tsx
git commit -m "feat: build Instructors page with grid and placeholder data"
```

---

### Task 15: Final Build Verification + Cleanup

**Files:**
- Possibly modify: any file with build errors

- [ ] **Step 1: Run production build**

```bash
pnpm build
```

Expected: Build completes successfully with no errors. If there are errors, fix them.

- [ ] **Step 2: Verify all routes work**

```bash
pnpm start
```

Navigate to each route and verify:
- `/` — all 5 homepage sections render
- `/about` — all 5 about sections render
- `/enroll` — form renders, validation works, success state displays
- `/registry` — search bar + empty state render
- `/instructors` — grid with placeholder cards renders

Check mobile responsiveness on each page (resize browser to ~375px width).

- [ ] **Step 3: Verify navbar active states**

Click through each nav link. The active page link should be gold, others steel.

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "chore: final build verification and cleanup"
```
