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
    try {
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
    } catch {
      setLicenses([]);
      setTotalCount(0);
    }
    setLoading(false);
  }

  function handleSearch() {
    fetchLicenses(search);
  }

  function gradeColor(grade: string): string {
    if (grade === "Distinction") return "stat-number";
    if (grade === "Pass") return "text-success";
    return "text-steel";
  }

  function statusBadge(status: string) {
    const map: Record<string, string> = {
      active: "badge-green",
      suspended: "badge-red",
      revoked: "badge-gray",
    };
    return (
      <span className={map[status] ?? "badge-gray"}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  }

  return (
    <main>
      {/* HEADER */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-hero-radial" />
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="badge-gold mb-6 inline-block">Public Record</span>
          <h1 className="text-white font-display font-extrabold text-5xl md:text-6xl mb-6">
            License Registry
          </h1>
          <p className="text-steel text-xl max-w-2xl mx-auto">
            Every ADA Driver&apos;s License ever issued. Fully verifiable.
          </p>
        </div>
      </section>

      {/* SEARCH + TABLE */}
      <section className="bg-navy-800 py-16">
        <div className="max-w-6xl mx-auto px-6">
          {/* Search bar */}
          <div className="flex gap-2 mb-10">
            <input
              type="text"
              placeholder="Search by name or license number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="input-field flex-1"
            />
            <button onClick={handleSearch} className="btn-primary !rounded-xl">
              Search
            </button>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
            </div>
          ) : licenses.length === 0 ? (
            <div className="glass-card rounded-2xl p-16 text-center">
              <p className="stat-number font-display font-extrabold text-7xl mb-3">{totalCount}</p>
              <p className="text-steel text-sm mb-1">Licenses Issued</p>
              <p className="text-steel/50 text-xs mt-4 max-w-md mx-auto">
                The registry grows as students and walk-in applicants complete
                the ADA program.
              </p>
            </div>
          ) : (
            <div className="glass-card rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-surface-border">
                      <th className="table-header pl-6">License No.</th>
                      <th className="table-header">Holder</th>
                      <th className="table-header">Grade</th>
                      <th className="table-header">Issue Date</th>
                      <th className="table-header">Type</th>
                      <th className="table-header">Modules</th>
                      <th className="table-header">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {licenses.map((lic, i) => (
                      <tr
                        key={lic.id}
                        className={`border-b border-surface-border/50 hover:bg-surface transition-colors ${
                          i % 2 === 0 ? "" : "bg-surface/30"
                        }`}
                      >
                        <td className="stat-number font-semibold table-cell pl-6 text-sm">
                          {lic.license_number}
                        </td>
                        <td className="text-white table-cell text-sm font-body">
                          {lic.roblox_username}
                        </td>
                        <td className={`font-semibold table-cell text-sm ${gradeColor(lic.grade)}`}>
                          {lic.grade}
                        </td>
                        <td className="text-steel table-cell text-sm font-body">
                          {new Date(lic.issue_date).toLocaleDateString()}
                        </td>
                        <td className="table-cell">
                          <span
                            className={
                              lic.license_type === "walkin"
                                ? "badge-gold"
                                : "badge-blue"
                            }
                          >
                            {lic.license_type === "walkin" ? "WALK-IN" : "ACADEMY"}
                          </span>
                        </td>
                        <td className="table-cell">
                          <div className="flex gap-1">
                            {lic.modules_completed.map((m) => (
                              <span key={m} className="badge-gray !text-[9px] !px-1.5 !py-0.5">
                                {m}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="table-cell">{statusBadge(lic.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
