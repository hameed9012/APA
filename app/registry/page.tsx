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
            <div className="text-center py-16">
              <p className="text-navy font-black text-7xl">{totalCount}</p>
              <p className="text-steel text-sm mt-2">Licenses Issued</p>
              <p className="text-steel text-xs mt-4">
                The registry grows as students and walk-in applicants complete the ADA program.
              </p>
            </div>
          ) : (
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
                      Type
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
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-none ${
                            lic.license_type === "walkin"
                              ? "bg-gold text-navy"
                              : "bg-steel text-white"
                          }`}
                        >
                          {lic.license_type === "walkin" ? "WALK-IN" : "ACADEMY"}
                        </span>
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
