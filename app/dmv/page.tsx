"use client";

import { useState } from "react";
import Link from "next/link";
import type { License } from "@/lib/data";

const services = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold">
        <path d="M9 12l2 2 4-4" /><circle cx="12" cy="12" r="10" />
      </svg>
    ),
    name: "Walk-In Practical Test",
    desc: "Skip the school program. Sit a direct practical assessment if you already know how to drive.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold">
        <path d="M21.5 2v6h-6M2.5 22v-6h6" /><path d="M2.5 15.5A10 10 0 0 1 21.5 8.5" /><path d="M21.5 8.5A10 10 0 0 1 2.5 15.5" />
      </svg>
    ),
    name: "License Renewal",
    desc: "ADA licenses expire 60 days from issue. Renew before expiry to keep your record active.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold">
        <rect x="2" y="4" width="20" height="16" rx="2" /><path d="M7 15h0M2 9.5h20" />
      </svg>
    ),
    name: "License Replacement",
    desc: "Lost your license image? Request a replacement on the same record.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold">
        <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
      </svg>
    ),
    name: "License Lookup",
    desc: "Verify any ADA license by number or name. Public \u2014 police RP players use this during traffic stops.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    name: "Suspension Appeals",
    desc: "Contest a license suspension or revocation. Reviewed by a DMV Senior Officer.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M16 13H8M16 17H8M10 9H8" />
      </svg>
    ),
    name: "Walk-In Results",
    desc: "Passed your walk-in test? Your license will be issued within 24 hours by a DMV Officer.",
  },
];

const statusReference = [
  { cls: "badge-green", label: "ACTIVE", desc: "Valid and in good standing" },
  { cls: "badge-gold", label: "EXPIRING", desc: "Renewal required within 7 days" },
  { cls: "badge-red", label: "SUSPENDED", desc: "Temporarily invalid pending review" },
  { cls: "badge-gray", label: "REVOKED", desc: "Permanently cancelled" },
];

export default function DmvPage() {
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<License | null>(null);

  async function handleLookup() {
    if (!query.trim()) return;
    setSearching(true);
    setSearched(false);
    try {
      const res = await fetch(`/api/dmv/lookup?query=${encodeURIComponent(query.trim())}`);
      const data = await res.json();
      setResult(data.found ? data.license : null);
    } catch {
      setResult(null);
    }
    setSearched(true);
    setSearching(false);
  }

  return (
    <main>
      {/* HEADER */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-hero-radial" />
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="badge-gold mb-6 inline-block">Department of Motor Vehicles</span>
          <h1 className="text-white font-display font-extrabold text-5xl md:text-6xl mb-6">
            Official Licensing Authority
          </h1>
          <p className="text-steel text-lg max-w-2xl mx-auto leading-relaxed">
            The ADA DMV handles everything beyond the school program. Walk-in testing,
            renewals, replacements, public verification, and suspension proceedings.
          </p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="bg-navy-800 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="badge-blue mb-4 inline-block">What We Do</span>
            <h2 className="text-white font-display font-extrabold text-4xl mb-4">
              DMV Services
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc) => (
              <div key={svc.name} className="glass-card rounded-2xl p-6">
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-5">
                  {svc.icon}
                </div>
                <h3 className="text-white font-display font-bold text-base mb-2">{svc.name}</h3>
                <p className="text-steel text-sm leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LICENSE LOOKUP */}
      <section className="relative bg-navy-900 py-24">
        <div className="absolute inset-0 bg-hero-radial opacity-50" />
        <div className="relative max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="badge-gold mb-4 inline-block">Verify</span>
            <h2 className="text-white font-display font-extrabold text-4xl mb-4">
              Verify a License
            </h2>
            <p className="text-steel text-base">
              Enter a license number (ADA-XXXX) or a Roblox username to check status.
            </p>
          </div>

          <div className="flex gap-2 mb-8">
            <input
              type="text"
              placeholder="ADA-0001 or Roblox username"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLookup()}
              className="input-field flex-1"
            />
            <button
              onClick={handleLookup}
              disabled={searching}
              className="btn-primary !rounded-xl disabled:opacity-50"
            >
              {searching ? "..." : "Search"}
            </button>
          </div>

          {searched && (
            result ? (
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <p className="stat-number font-display font-bold text-xl">{result.license_number}</p>
                  <span className={`badge ${result.status === "active" ? "badge-green" : result.status === "suspended" ? "badge-red" : "badge-gray"}`}>
                    {result.status.toUpperCase()}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {[
                    { label: "Holder", value: result.roblox_username },
                    { label: "Grade", value: result.grade },
                    { label: "Issue Date", value: new Date(result.issue_date).toLocaleDateString() },
                    { label: "Expiry Date", value: result.expiry_date ? new Date(result.expiry_date).toLocaleDateString() : "N/A" },
                    { label: "Assessed By", value: result.assessed_by },
                    { label: "Type", value: result.license_type === "walkin" ? "Walk-In" : "Academy" },
                  ].map((field) => (
                    <div key={field.label}>
                      <span className="text-steel/60 font-display text-[10px] tracking-wider uppercase">{field.label}</span>
                      <p className="text-white font-body font-semibold">{field.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="glass-card rounded-2xl p-8 text-center">
                <p className="text-white font-display font-semibold mb-2">No license found</p>
                <p className="text-steel text-sm">
                  If you believe this is an error, contact staff via Discord.
                </p>
              </div>
            )
          )}
        </div>
      </section>

      {/* STATUS REFERENCE */}
      <section className="bg-navy-800 py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-6">
            {statusReference.map((s) => (
              <div key={s.label} className="flex items-center gap-2">
                <span className={s.cls}>{s.label}</span>
                <span className="text-steel text-xs">{s.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-navy-900 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-hero-radial" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-white font-display font-extrabold text-3xl mb-6">
            Ready to get licensed?
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/enroll" className="btn-primary">
              Start the Program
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
