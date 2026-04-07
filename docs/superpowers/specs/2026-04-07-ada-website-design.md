# Apex Driving Academy (ADA) Website — Design Spec

## Overview

A professional website for Apex Driving Academy, a driving instruction organization inside the PARP Roblox roleplay server. The site presents as a real institution — government driving authority crossed with a premium private academy. Not a gaming fan page.

## Stack

- Next.js 14 (App Router), TypeScript (strict), Tailwind CSS, Shadcn/ui
- Supabase (Postgres) for all user-generated data
- pnpm package manager, deploy-ready for Vercel
- Discord webhook for enrollment notifications

## Brand Tokens

```ts
// tailwind.config.ts — extend colors
colors: {
  navy:      '#0D1B3E',   // primary background
  'navy-dk': '#060D1F',   // footer, darkest surfaces
  'navy-md': '#152A56',   // cards, elevated sections
  'navy-lt': '#223C6A',   // borders, dividers
  gold:      '#C9A84C',   // primary accent, CTAs
  'gold-dk': '#967729',   // hover on gold
  'gold-lt': '#EDDBAF',   // soft gold backgrounds
  cream:     '#FAF7EF',   // light section backgrounds
  steel:     '#8FA9C8',   // muted text, captions
}
```

**Typography**: Inter (next/font/google). Weights: 400, 500, 600, 700, 800, 900. "APEX" always weight 900. "DRIVING ACADEMY" always weight 600 with tracking-widest. No other font family anywhere.

**Design rules**:
- Flat design. No gradients, no shadows, no blur, no glassmorphism
- All buttons and cards: rounded-none (sharp corners) — only exception is the circular ADA mark
- Gold 1.5px horizontal rules as section dividers
- Sections strictly alternate: dark (navy) -> light (cream/white) -> dark
- Sticky navbar on all pages, identical footer on all pages
- Fully mobile responsive

## Database (Supabase)

### Tables

**licenses**
- id (uuid, PK)
- license_number (text, unique) — format ADA-0001
- roblox_username (text)
- discord_username (text)
- grade (text) — Distinction / Pass / Conditional Pass / Resit
- score (integer) — 0-100
- issue_date (timestamptz)
- expiry_date (timestamptz, nullable)
- status (text) — active / suspended / revoked
- assessed_by (text)
- modules_completed (text[]) — array of completed module codes

**enrollments**
- id (uuid, PK)
- roblox_username (text)
- discord_username (text)
- read_rules (boolean)
- reason (text)
- sessions_per_week (text)
- preferred_times (text)
- heard_about (text, nullable)
- submitted_at (timestamptz, default now())
- status (text, default 'pending') — pending / approved / rejected
- notes (text, nullable)

**instructors**
- id (uuid, PK)
- roblox_username (text)
- discord_username (text)
- rank (text) — Director / Co-Director / Senior Instructor / Instructor / Trainee Instructor / Graduate
- certified_modules (text[])
- sessions_logged (integer, default 0)
- joined_at (timestamptz)
- active (boolean, default true)

### Row Level Security
- `licenses`: SELECT enabled for anon (public registry)
- `instructors`: SELECT enabled for anon (public instructor list)
- `enrollments`: No anon access. Writes via service role key in API route only.

### Supabase Client Setup (`lib/supabase.ts`)
- Browser client using `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY` for public reads
- Server client using `SUPABASE_SERVICE_ROLE_KEY` for writes in API routes
- A `lib/supabase-schema.sql` file with full table creation + RLS policies

## API Routes

### POST /api/enroll
- Validates required fields (roblox_username, discord_username, read_rules=true, reason, sessions_per_week, preferred_times)
- Inserts row into `enrollments` table via service role client
- POSTs formatted embed to Discord webhook (`DISCORD_WEBHOOK_URL` env var)
- Returns `{ success: true }` or `{ error: string }`

## File Structure

```
ada-website/
├── app/
│   ├── layout.tsx              (root layout, Inter font, navbar + footer)
│   ├── page.tsx                (homepage)
│   ├── about/page.tsx
│   ├── enroll/page.tsx
│   ├── registry/page.tsx
│   ├── instructors/page.tsx
│   └── api/
│       └── enroll/route.ts
├── components/
│   ├── LogoMark.tsx            (SVG seal, 3 variants)
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── LicenseCard.tsx         (license mockup component)
│   └── ui/                     (shadcn components)
├── lib/
│   ├── supabase.ts             (browser + server clients)
│   ├── supabase-schema.sql     (DDL + RLS)
│   └── data.ts                 (static reference data)
├── public/
├── tailwind.config.ts
├── .env.local.example
└── package.json
```

## Components

### LogoMark (`components/LogoMark.tsx`)

SVG component. Props: `variant: 'dark' | 'light' | 'reversed'`, `size: number`.

Circular seal with 240x240 viewBox:
- Outer ring: r=100, stroke=#C9A84C, strokeWidth=8
- Gap ring: r=92, stroke=innerBg, strokeWidth=4
- Inner ring: r=90, stroke=#C9A84C, strokeWidth=2
- Inner fill circle: r=89, fill=innerBg
- Arc text path along top inside of inner ring: "APEX DRIVING ACADEMY . CIVILIAN OPERATIONS ."
- Center: "ADA" — Inter Black (900), fontSize=58, textAnchor=middle
- Below: "EST. PARP" — fontSize=10, fontWeight=600, letterSpacing=4

Variants:
- dark: innerBg=#0D1B3E, ring+text=#C9A84C
- light: bg=#FFFFFF, innerBg=#0D1B3E, ring+text=#C9A84C
- reversed: innerBg=#C9A84C, ring+text=#0D1B3E

### Navbar (`components/Navbar.tsx`)

Sticky, z-50, navy bg, h-[72px].
- Left: LogoMark 40px + vertical gold rule 1.5px h-10 + "APEX" (Inter Black 24px white) / "DRIVING ACADEMY" (Inter SemiBold 10px gold tracking-widest)
- Center: nav links — Home, About, Enroll, Registry, Instructors. Inter Medium 14px, steel, hover:text-gold. Active page: text-gold.
- Right: "Enroll Now" button — gold bg, navy text, px-6 py-2 rounded-none, hover:bg-gold-dk
- Mobile: hamburger menu collapsing all nav links

### Footer (`components/Footer.tsx`)

Background: navy-dk (#060D1F). Three-column top section:
1. LogoMark 48px + "APEX DRIVING ACADEMY" + tagline in steel italic
2. Quick Links: Home, About, Enroll, Registry, Instructors, Support
3. Community: Discord link, "PARP Server" label

Bottom: gold rule 1.5px + centered 11px steel text.

### LicenseCard (`components/LicenseCard.tsx`)

Styled div license mockup — navy-md bg, gold border 2px, 380px wide. Contains: gold header bar with "DRIVER'S LICENSE" title, ADA seal, photo placeholder, field rows, module chips, bottom bar with grade/score.

## Pages

### Homepage (`/`)

1. **Hero** (navy, full viewport): Diagonal SVG line texture (#152A56 at 6% opacity). Centered stack: "PARP CIVILIAN OPERATIONS" label, "The Standard for Road Safety" headline (Inter Black text-6xl/7xl), subtext, two CTAs (gold fill + gold outline). Gold rule at bottom.

2. **Stats bar** (navy-md, py-8): Four stats with vertical gold rules between. Live counts from Supabase: Licensed Graduates, Active Students, Certified Instructors, Modules Completed. Number in Inter Black 36px white, label in 11px steel tracking-widest.

3. **How It Works** (cream, py-24): "THE PROGRAM" label, heading, 4 module cards in grid (2col mobile, 4col desktop). Each: gold number, module name, description, colored difficulty chip.

4. **The License** (navy, py-24): Two-column. Left: LicenseCard component. Right: heading, description, bullet points, CTA button.

5. **Instructors preview** (cream, py-24): Heading, 3 instructor cards from database, "Want to teach?" link.

### About (`/about`)

1. **Header** (navy, py-20): Title + subtitle
2. **Mission** (cream, py-20): Two-column — mission text + pull quote with gold left border
3. **How Sessions Work** (white, py-20): Three cards — Your Vehicle / Live Roads / Certified Instructors
4. **Grading System** (navy, py-20): Table with 4 grade rows, alternating navy/navy-md
5. **Rank Structure** (cream, py-20): Vertical list with colored circles per rank

### Enroll (`/enroll`)

1. **Header** (navy): Title + subtitle
2. **Two-column section** (cream, py-20):
   - Left: Requirements checklist with gold checkmarks
   - Right: Enrollment form card with fields: Roblox Username, Discord Username, Read ADA Rules (radio), Reason (textarea), Sessions/week (select), Preferred times (select), How heard (optional text). Controlled React state. Submit POSTs to `/api/enroll`.
   - Success state: green-bordered card with confirmation message
3. **What happens next** (navy, py-16): Three steps connected by horizontal gold line

### Registry (`/registry`)

1. **Header** (navy): Title + subtitle
2. **Search bar**: White input + gold search button, rounded-none
3. **Registry table** (white bg): Columns — License No., Holder, Grade, Issue Date, Modules, Status. Real-time Supabase query filtered by search term. Status pills (green Active, red Suspended, gray Revoked).
4. **Empty state**: Large "0" + "Licenses Issued" + note about registry growing

### Instructors (`/instructors`)

1. **Header** (navy): Title + subtitle
2. **Instructor grid** (cream, py-20): Responsive 1/2/3 col grid. Cards from Supabase `instructors` table. Each: circle avatar with initials, name, rank badge (color-coded), certified module chips, session count, availability note.
3. **CTA** (navy, py-16): "Want to join?" text + gold outlined button

## Static Data (`lib/data.ts`)

Exports typed arrays/objects for:
- Module definitions (name, number, description, difficulty level)
- Grading bands (grade name, score range, description, emoji)
- Rank definitions (name, color, description, order)
- Instructor rank color mapping

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
DISCORD_WEBHOOK_URL=
```

## SEO

All pages export `metadata` with proper titles and descriptions:
- Home: "Apex Driving Academy | PARP Civilian Operations"
- About: "About ADA | Apex Driving Academy"
- Enroll: "Join ADA | Apex Driving Academy"
- Registry: "License Registry | Apex Driving Academy"
- Instructors: "Our Instructors | Apex Driving Academy"
