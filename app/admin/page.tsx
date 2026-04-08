"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import LogoMark from "@/components/LogoMark";

interface Enrollment {
  id: string;
  roblox_username: string;
  discord_username: string;
  read_rules: boolean;
  reason: string;
  sessions_per_week: string;
  preferred_times: string;
  heard_about: string | null;
  submitted_at: string;
  status: string;
  notes: string | null;
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [filter, setFilter] = useState("pending");
  const [loading, setLoading] = useState(false);
  const [counts, setCounts] = useState({ pending: 0, approved: 0, rejected: 0 });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [actionNote, setActionNote] = useState("");
  const [acting, setActing] = useState(false);

  const fetchEnrollments = useCallback(async (status: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/enrollments?status=${status}`);
      if (res.status === 401) {
        setAuthed(false);
        return;
      }
      const data = await res.json();
      setEnrollments(data.enrollments ?? []);
    } catch {
      setEnrollments([]);
    }
    setLoading(false);
  }, []);

  const fetchCounts = useCallback(async () => {
    const statuses = ["pending", "approved", "rejected"];
    const results = await Promise.all(
      statuses.map(async (s) => {
        const res = await fetch(`/api/admin/enrollments?status=${s}`);
        if (!res.ok) return 0;
        const data = await res.json();
        return data.count ?? 0;
      })
    );
    setCounts({ pending: results[0], approved: results[1], rejected: results[2] });
  }, []);

  useEffect(() => {
    if (authed) {
      fetchEnrollments(filter);
      fetchCounts();
    }
  }, [authed, filter, fetchEnrollments, fetchCounts]);

  async function handleLogin() {
    setAuthError("");
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthed(true);
    } else {
      setAuthError("Invalid password");
    }
  }

  async function handleAction(id: string, status: "approved" | "rejected") {
    setActing(true);
    await fetch("/api/admin/enrollments", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status, notes: actionNote }),
    });
    setActionNote("");
    setSelectedId(null);
    setActing(false);
    fetchEnrollments(filter);
    fetchCounts();
  }

  // Check if already authed via cookie
  useEffect(() => {
    fetch("/api/admin/enrollments?status=pending")
      .then((r) => {
        if (r.ok) setAuthed(true);
      })
      .catch(() => {});
  }, []);

  if (!authed) {
    return (
      <main className="min-h-screen bg-navy-800 flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <div className="flex flex-col items-center mb-8">
            <LogoMark variant="dark" size={60} />
            <h1 className="text-white font-display font-extrabold text-2xl mt-4">Admin Panel</h1>
            <p className="text-steel text-sm mt-1">Directors & Co-Directors only</p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <label className="text-white text-xs font-display font-semibold tracking-wider uppercase block mb-2">
              Staff Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              className="input-field mb-4"
              placeholder="Enter admin password"
            />
            {authError && (
              <p className="text-danger text-sm mb-4">{authError}</p>
            )}
            <button onClick={handleLogin} className="btn-primary w-full text-center">
              Sign In
            </button>
          </div>
          <p className="text-center mt-6">
            <Link href="/" className="text-steel text-xs hover:text-gold transition-colors">
              &larr; Back to website
            </Link>
          </p>
        </div>
      </main>
    );
  }

  const selected = enrollments.find((e) => e.id === selectedId);

  return (
    <main className="min-h-screen bg-navy-800">
      {/* Top bar */}
      <div className="glass border-b border-surface-border h-16 flex items-center px-6 gap-4 sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-2">
          <LogoMark variant="dark" size={28} />
          <span className="text-white font-display font-bold text-sm">ADA Admin</span>
        </Link>
        <div className="flex-1" />
        <Link href="/" className="text-steel text-xs hover:text-gold transition-colors">
          Back to site
        </Link>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Pending", count: counts.pending, cls: "badge-gold" },
            { label: "Approved", count: counts.approved, cls: "badge-green" },
            { label: "Rejected", count: counts.rejected, cls: "badge-red" },
          ].map((s) => (
            <div key={s.label} className="glass-card rounded-xl p-5 text-center">
              <p className="stat-number text-3xl font-extrabold mb-1">{s.count}</p>
              <span className={s.cls}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-6">
          {["pending", "approved", "rejected"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm font-display font-semibold transition-all ${
                filter === s
                  ? "bg-gold/10 text-gold border border-gold/30"
                  : "text-steel border border-surface-border hover:text-white hover:border-surface-border-hover"
              }`}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
              {s === "pending" && counts.pending > 0 && (
                <span className="ml-2 w-5 h-5 inline-flex items-center justify-center rounded-full bg-danger text-white text-[10px] font-bold">
                  {counts.pending}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* List */}
          <div className="lg:col-span-2 space-y-3">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
              </div>
            ) : enrollments.length === 0 ? (
              <div className="glass-card rounded-2xl p-12 text-center">
                <p className="text-steel">No {filter} applications.</p>
              </div>
            ) : (
              enrollments.map((e) => (
                <button
                  key={e.id}
                  onClick={() => setSelectedId(e.id)}
                  className={`w-full text-left glass-card rounded-xl p-4 transition-all ${
                    selectedId === e.id ? "!border-gold/40 shadow-glow-sm" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-display font-bold text-sm">{e.roblox_username}</p>
                      <p className="text-steel text-xs">{e.discord_username}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-steel/50 text-xs">
                        {new Date(e.submitted_at).toLocaleDateString()}
                      </p>
                      <span
                        className={`${
                          e.status === "pending"
                            ? "badge-gold"
                            : e.status === "approved"
                            ? "badge-green"
                            : "badge-red"
                        } mt-1`}
                      >
                        {e.status}
                      </span>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>

          {/* Detail */}
          <div className="lg:col-span-1">
            {selected ? (
              <div className="glass-card rounded-2xl p-6 sticky top-24">
                <h3 className="text-white font-display font-bold text-lg mb-4">
                  {selected.roblox_username}
                </h3>
                <div className="space-y-3 text-sm">
                  {[
                    { label: "Discord", value: selected.discord_username },
                    { label: "Read Rules", value: selected.read_rules ? "Yes" : "No" },
                    { label: "Sessions/Week", value: selected.sessions_per_week },
                    { label: "Preferred Times", value: selected.preferred_times },
                    { label: "Heard About", value: selected.heard_about || "N/A" },
                    { label: "Submitted", value: new Date(selected.submitted_at).toLocaleString() },
                  ].map((f) => (
                    <div key={f.label}>
                      <span className="text-steel/60 font-display text-[10px] tracking-wider uppercase">
                        {f.label}
                      </span>
                      <p className="text-white font-body">{f.value}</p>
                    </div>
                  ))}
                  <div>
                    <span className="text-steel/60 font-display text-[10px] tracking-wider uppercase">
                      Reason
                    </span>
                    <p className="text-white font-body text-sm leading-relaxed">
                      {selected.reason}
                    </p>
                  </div>
                </div>

                {selected.status === "pending" && (
                  <div className="mt-6 pt-4 border-t border-surface-border">
                    <textarea
                      placeholder="Optional note..."
                      value={actionNote}
                      onChange={(e) => setActionNote(e.target.value)}
                      className="input-field resize-none mb-3"
                      rows={2}
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAction(selected.id, "approved")}
                        disabled={acting}
                        className="flex-1 py-2.5 rounded-xl text-sm font-display font-bold bg-success/10 text-success border border-success/20 hover:bg-success/20 transition-colors disabled:opacity-50"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleAction(selected.id, "rejected")}
                        disabled={acting}
                        className="flex-1 py-2.5 rounded-xl text-sm font-display font-bold bg-danger/10 text-danger border border-danger/20 hover:bg-danger/20 transition-colors disabled:opacity-50"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                )}

                {selected.notes && (
                  <div className="mt-4 p-3 rounded-xl bg-surface border border-surface-border">
                    <span className="text-steel/60 font-display text-[10px] tracking-wider uppercase">
                      Staff Note
                    </span>
                    <p className="text-steel text-sm">{selected.notes}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="glass-card rounded-2xl p-8 text-center">
                <p className="text-steel text-sm">Select an application to review</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
