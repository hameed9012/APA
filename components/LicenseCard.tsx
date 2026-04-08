"use client";

import LogoMark from "./LogoMark";

export default function LicenseCard() {
  return (
    <div className="relative w-full max-w-[400px] group">
      {/* Glow backdrop */}
      <div className="absolute -inset-4 bg-card-glow rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative overflow-hidden rounded-2xl border border-surface-border bg-navy-700/80 backdrop-blur-sm shadow-card group-hover:shadow-card-hover group-hover:border-gold/30 transition-all duration-500">
        {/* Gold header bar */}
        <div className="bg-gold-gradient px-5 py-3 flex items-center justify-between">
          <div>
            <p className="text-navy-800 font-display font-bold text-sm tracking-wide">
              DRIVER&apos;S LICENSE
            </p>
            <p className="text-navy-800/70 text-[9px] font-display font-semibold tracking-[0.15em]">
              CIVILIAN OPERATIONS &middot; PARP
            </p>
          </div>
          <LogoMark variant="reversed" size={34} />
        </div>

        {/* Body */}
        <div className="p-5 flex gap-4">
          {/* Photo placeholder */}
          <div className="w-20 h-24 rounded-lg bg-navy-600 border border-surface-border flex items-center justify-center shrink-0">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-steel/40">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeLinecap="round" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>

          {/* Fields */}
          <div className="flex flex-col gap-2 text-[11px] w-full">
            <div>
              <span className="text-steel/60 font-display text-[9px] tracking-wider uppercase">Name</span>
              <p className="text-white font-body font-semibold">John Doe</p>
            </div>
            <div>
              <span className="text-steel/60 font-display text-[9px] tracking-wider uppercase">License No.</span>
              <p className="stat-number font-semibold text-sm">ADA-0001</p>
            </div>
            <div className="flex gap-5">
              <div>
                <span className="text-steel/60 font-display text-[9px] tracking-wider uppercase">Issue Date</span>
                <p className="text-white font-body font-medium">01/01/2026</p>
              </div>
              <div>
                <span className="text-steel/60 font-display text-[9px] tracking-wider uppercase">Class</span>
                <p className="text-white font-body font-medium">Standard</p>
              </div>
            </div>
            <div>
              <span className="text-steel/60 font-display text-[9px] tracking-wider uppercase">Modules</span>
              <div className="flex gap-1.5 mt-1">
                {["M1", "M2", "M3", "FINAL"].map((m) => (
                  <span
                    key={m}
                    className="badge-gold !text-[8px] !px-1.5 !py-0.5 !rounded-md"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="bg-navy-900 px-5 py-3 flex justify-between items-center text-[10px]">
          <div>
            <span className="text-steel/50 font-display text-[8px] tracking-wider uppercase">Issued By</span>
            <p className="text-white font-body font-medium">Apex Driving Authority</p>
          </div>
          <div className="text-right">
            <span className="text-steel/50 font-display text-[8px] tracking-wider uppercase">Grade</span>
            <p className="stat-number font-bold">Distinction</p>
          </div>
          <div className="text-right">
            <span className="text-steel/50 font-display text-[8px] tracking-wider uppercase">Score</span>
            <p className="text-white font-bold">95%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
