"use client";

import { useState } from "react";
import Link from "next/link";
import type { License } from "@/lib/data";

const services = [
  {
    number: "01",
    name: "Walk-In Practical Test",
    desc: "Skip the school program. Sit a direct practical assessment if you already know how to drive. Same license, same grading standards.",
    action: "Apply for a walk-in test \u2192",
  },
  {
    number: "02",
    name: "License Renewal",
    desc: "ADA licenses expire 60 days from issue. Renew before expiry to keep your record active. No re-test required.",
    action: "Submit a renewal \u2192",
  },
  {
    number: "03",
    name: "License Replacement",
    desc: "Lost your license image? Request a replacement on the same record. Maximum one replacement per license.",
    action: "Request a replacement \u2192",
  },
  {
    number: "04",
    name: "License Lookup",
    desc: "Verify any ADA license by number or name. Public \u2014 police RP players use this during traffic stops.",
    action: "Look up a license \u2192",
  },
  {
    number: "05",
    name: "Suspension Appeals",
    desc: "Contest a license suspension or revocation. Reviewed by a DMV Senior Officer. One appeal per action.",
    action: "Submit an appeal \u2192",
  },
  {
    number: "06",
    name: "Walk-In Results",
    desc: "Passed your walk-in test? Your license will be issued within 24 hours by a DMV Officer.",
    action: "Check your result \u2192",
  },
];

const statusReference = [
  { color: "bg-green-600", border: "border-green-600", label: "ACTIVE", desc: "Valid and in good standing" },
  { color: "bg-amber-500", border: "border-amber-500", label: "EXPIRING SOON", desc: "Renewal required within 7 days" },
  { color: "bg-red-600", border: "border-red-600", label: "SUSPENDED", desc: "Temporarily invalid pending review" },
  { color: "bg-gray-700", border: "border-gray-700", label: "REVOKED", desc: "Permanently cancelled" },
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

  function getStatusStyle(status: string) {
    switch (status) {
      case "active": return "bg-green-600 text-white";
      case "suspended": return "bg-red-600 text-white";
      case "revoked": return "bg-gray-700 text-white";
      default: return "bg-gray-500 text-white";
    }
  }

  return (
    <main>
      {/* HEADER */}
      <section className="bg-navy py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-steel text-[11px] font-medium tracking-[3px] uppercase mb-4">
            ADA Department of Motor Vehicles
          </p>
          <h1 className="text-white font-black text-5xl mb-4">
            Official Licensing Authority
          </h1>
          <p className="text-steel text-lg max-w-2xl mx-auto">
            The ADA DMV handles everything to do with your license beyond the school program.
            Walk-in testing, renewals, replacements, public verification, and suspension proceedings.
          </p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="bg-cream py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((svc) => (
              <div
                key={svc.number}
                className="bg-white border border-navy-lt rounded-none p-6 flex flex-col"
              >
                <p className="text-gold text-[11px] font-black tracking-widest mb-3">
                  {svc.number}
                </p>
                <h3 className="text-navy font-bold text-base mb-2">{svc.name}</h3>
                <p className="text-steel text-sm flex-1">{svc.desc}</p>
                <div className="mt-4 pt-3 border-t border-gold">
                  <span className="text-gold text-sm font-medium">{svc.action}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LICENSE LOOKUP TOOL */}
      <section className="bg-navy py-20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-white font-bold text-3xl mb-3 text-center">
            Verify a License
          </h2>
          <p className="text-steel text-base mb-8 text-center">
            Enter a license number (ADA-XXXX) or a Roblox username to check their current status.
          </p>

          {/* Search form */}
          <div className="flex gap-0 mb-8">
            <input
              type="text"
              placeholder="ADA-0001 or Roblox username"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLookup()}
              className="flex-1 border border-navy-lt rounded-none px-4 py-3 text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold"
            />
            <button
              onClick={handleLookup}
              disabled={searching}
              className="bg-gold text-navy font-semibold px-6 py-3 rounded-none hover:bg-gold-dk transition-colors disabled:opacity-50"
            >
              {searching ? "Searching..." : "Search"}
            </button>
          </div>

          {/* Result */}
          {searched && (
            result ? (
              <div className="bg-white border border-navy rounded-none p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-gold font-semibold text-lg">{result.license_number}</p>
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-none ${getStatusStyle(result.status)}`}
                  >
                    {result.status.toUpperCase()}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-steel text-xs">Holder</span>
                    <p className="text-navy font-semibold">{result.roblox_username}</p>
                  </div>
                  <div>
                    <span className="text-steel text-xs">Grade</span>
                    <p className="text-navy font-semibold">{result.grade}</p>
                  </div>
                  <div>
                    <span className="text-steel text-xs">Issue Date</span>
                    <p className="text-navy font-medium">
                      {new Date(result.issue_date).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <span className="text-steel text-xs">Expiry Date</span>
                    <p className="text-navy font-medium">
                      {result.expiry_date
                        ? new Date(result.expiry_date).toLocaleDateString()
                        : "N/A"}
                    </p>
                  </div>
                  <div>
                    <span className="text-steel text-xs">Assessed By</span>
                    <p className="text-navy font-medium">{result.assessed_by}</p>
                  </div>
                  <div>
                    <span className="text-steel text-xs">Type</span>
                    <p className="text-navy font-medium">
                      {result.license_type === "walkin" ? "Walk-In" : "Academy"}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white border border-navy-lt rounded-none p-6 text-center">
                <p className="text-navy font-semibold mb-2">No ADA license found for that search.</p>
                <p className="text-steel text-sm">
                  If you believe this is an error, contact staff via the Discord support channel.
                </p>
              </div>
            )
          )}
        </div>
      </section>

      {/* STATUS REFERENCE */}
      <section className="bg-cream py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-6">
            {statusReference.map((s) => (
              <div key={s.label} className="flex items-center gap-2">
                <span
                  className={`w-3 h-3 rounded-full ${s.color}`}
                />
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-none border ${s.border} text-navy`}>
                  {s.label}
                </span>
                <span className="text-steel text-xs">{s.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TWO TRACKS CTA */}
      <section className="bg-navy py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-white font-bold text-2xl mb-6">
            Ready to get licensed?
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/enroll"
              className="bg-gold text-navy font-semibold px-8 py-3 rounded-none hover:bg-gold-dk transition-colors"
            >
              Start the Program
            </Link>
            <a
              href="#"
              className="border-[1.5px] border-gold text-gold font-semibold px-8 py-3 rounded-none hover:bg-gold hover:text-navy transition-colors"
            >
              Apply to the DMV
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
