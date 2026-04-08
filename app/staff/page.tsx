"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import LogoMark from "@/components/LogoMark";

interface Instructor {
  id: string;
  roblox_username: string;
  rank: string;
  sessions_logged: number;
  certified_modules: string[];
  joined_at: string;
}

interface SessionRequest {
  id: string;
  student_username: string;
  module: string;
  preferred_date: string | null;
  preferred_time: string | null;
  notes: string | null;
  status: string;
  assigned_instructor: string | null;
  created_at: string;
}

export default function StaffPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [loginError, setLoginError] = useState("");

  const [instructor, setInstructor] = useState<Instructor | null>(null);
  const [pendingSessions, setPendingSessions] = useState<SessionRequest[]>([]);
  const [mySessions, setMySessions] = useState<SessionRequest[]>([]);
  const [totalStudents, setTotalStudents] = useState(0);
  const [totalLicenses, setTotalLicenses] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<"overview" | "pending" | "my-sessions">("overview");

  const fetchStats = useCallback(async (user: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/staff/stats?username=${encodeURIComponent(user)}`);
      if (!res.ok) {
        setLoginError("Instructor not found or not active.");
        setLoggedIn(false);
        return;
      }
      const data = await res.json();
      setInstructor(data.instructor);
      setPendingSessions(data.pendingSessions ?? []);
      setMySessions(data.mySessions ?? []);
      setTotalStudents(data.totalStudents ?? 0);
      setTotalLicenses(data.totalLicenses ?? 0);
      setPendingCount(data.pendingCount ?? 0);
    } catch {
      setLoginError("Failed to load data.");
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("ada-staff-username");
    if (saved) {
      setUsername(saved);
      setLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    if (loggedIn && username) {
      fetchStats(username);
    }
  }, [loggedIn, username, fetchStats]);

  function handleLogin() {
    if (!username.trim()) return;
    setLoginError("");
    localStorage.setItem("ada-staff-username", username.trim());
    setLoggedIn(true);
  }

  function handleLogout() {
    localStorage.removeItem("ada-staff-username");
    setLoggedIn(false);
    setUsername("");
    setInstructor(null);
  }

  function statusBadge(status: string) {
    const map: Record<string, string> = {
      pending: "badge-gold",
      confirmed: "badge-green",
      completed: "badge-blue",
      cancelled: "badge-red",
    };
    return <span className={map[status] ?? "badge-gray"}>{status}</span>;
  }

  if (!loggedIn) {
    return (
      <main className="min-h-screen bg-navy-800 flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <div className="flex flex-col items-center mb-8">
            <LogoMark variant="dark" size={60} />
            <h1 className="text-white font-display font-extrabold text-2xl mt-4">Staff Panel</h1>
            <p className="text-steel text-sm mt-1">Instructors & DMV Officers</p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <label className="text-white text-xs font-display font-semibold tracking-wider uppercase block mb-2">
              Roblox Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              className="input-field mb-4"
              placeholder="Enter your instructor username"
            />
            {loginError && (
              <p className="text-danger text-sm mb-4">{loginError}</p>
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

  return (
    <main className="min-h-screen bg-navy-800">
      {/* Top bar */}
      <div className="glass border-b border-surface-border h-16 flex items-center px-6 gap-4 sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-2">
          <LogoMark variant="dark" size={28} />
          <span className="text-white font-display font-bold text-sm">Staff Panel</span>
        </Link>
        <div className="flex-1" />
        {instructor && (
          <span className="badge-gold">{instructor.rank}</span>
        )}
        <span className="text-steel text-xs font-body">{username}</span>
        <button onClick={handleLogout} className="text-steel text-xs hover:text-danger transition-colors">
          Sign out
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-32">
          <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
        </div>
      ) : (
        <div className="max-w-6xl mx-auto px-6 py-8">
          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "My Sessions", value: instructor?.sessions_logged ?? 0 },
              { label: "Pending Requests", value: pendingCount },
              { label: "Total Students", value: totalStudents },
              { label: "Total Licenses", value: totalLicenses },
            ].map((s) => (
              <div key={s.label} className="glass-card rounded-xl p-5 text-center">
                <p className="stat-number text-3xl font-extrabold mb-1">{s.value}</p>
                <p className="text-steel text-xs font-display font-semibold tracking-wider uppercase">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          {/* Instructor Profile Card */}
          {instructor && (
            <div className="glass-card rounded-2xl p-6 mb-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                <span className="stat-number font-bold text-xl">
                  {instructor.roblox_username.slice(0, 2).toUpperCase()}
                </span>
              </div>
              <div className="flex-1">
                <h2 className="text-white font-display font-bold text-xl">{instructor.roblox_username}</h2>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <span className="badge-gold">{instructor.rank}</span>
                  <span className="text-steel text-xs">
                    Joined {new Date(instructor.joined_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="flex gap-1.5">
                {instructor.certified_modules.map((m) => (
                  <span key={m} className="badge-gray">{m}</span>
                ))}
              </div>
            </div>
          )}

          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            {[
              { key: "overview" as const, label: "Overview" },
              { key: "pending" as const, label: "Pending Requests", count: pendingCount },
              { key: "my-sessions" as const, label: "My Sessions" },
            ].map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`px-4 py-2 rounded-xl text-sm font-display font-semibold transition-all ${
                  tab === t.key
                    ? "bg-gold/10 text-gold border border-gold/30"
                    : "text-steel border border-surface-border hover:text-white hover:border-surface-border-hover"
                }`}
              >
                {t.label}
                {t.count !== undefined && t.count > 0 && (
                  <span className="ml-2 w-5 h-5 inline-flex items-center justify-center rounded-full bg-danger text-white text-[10px] font-bold">
                    {t.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {tab === "overview" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-white font-display font-bold text-base mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-surface-border/50">
                    <span className="text-steel text-sm">Sessions Logged</span>
                    <span className="stat-number font-bold">{instructor?.sessions_logged ?? 0}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-surface-border/50">
                    <span className="text-steel text-sm">Certified Modules</span>
                    <span className="text-white font-bold">{instructor?.certified_modules.length ?? 0}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-surface-border/50">
                    <span className="text-steel text-sm">Pending Requests</span>
                    <span className="text-warning font-bold">{pendingCount}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-steel text-sm">Total Students</span>
                    <span className="text-white font-bold">{totalStudents}</span>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-white font-display font-bold text-base mb-4">Recent Activity</h3>
                {mySessions.length === 0 ? (
                  <p className="text-steel text-sm">No assigned sessions yet.</p>
                ) : (
                  <div className="space-y-3">
                    {mySessions.slice(0, 5).map((s) => (
                      <div key={s.id} className="flex items-center justify-between py-2 border-b border-surface-border/50">
                        <div>
                          <p className="text-white text-sm font-body">{s.student_username}</p>
                          <span className="badge-blue !text-[9px]">{s.module}</span>
                        </div>
                        {statusBadge(s.status)}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === "pending" && (
            <div className="space-y-3">
              {pendingSessions.length === 0 ? (
                <div className="glass-card rounded-2xl p-12 text-center">
                  <p className="text-steel">No pending session requests.</p>
                </div>
              ) : (
                pendingSessions.map((s) => (
                  <div key={s.id} className="glass-card rounded-xl p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-white font-display font-bold text-sm">{s.student_username}</span>
                        <span className="badge-blue">{s.module}</span>
                        {statusBadge(s.status)}
                      </div>
                      <span className="text-steel/50 text-xs">
                        {new Date(s.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex gap-6 text-sm">
                      {s.preferred_date && (
                        <div>
                          <span className="text-steel/60 font-display text-[10px] tracking-wider uppercase">Date</span>
                          <p className="text-white font-body">{s.preferred_date}</p>
                        </div>
                      )}
                      {s.preferred_time && (
                        <div>
                          <span className="text-steel/60 font-display text-[10px] tracking-wider uppercase">Time</span>
                          <p className="text-white font-body">{s.preferred_time}</p>
                        </div>
                      )}
                    </div>
                    {s.notes && (
                      <p className="text-steel text-xs mt-2">{s.notes}</p>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {tab === "my-sessions" && (
            <div className="space-y-3">
              {mySessions.length === 0 ? (
                <div className="glass-card rounded-2xl p-12 text-center">
                  <p className="text-steel">No sessions assigned to you yet.</p>
                </div>
              ) : (
                mySessions.map((s) => (
                  <div key={s.id} className="glass-card rounded-xl p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-white font-display font-bold text-sm">{s.student_username}</span>
                        <span className="badge-blue">{s.module}</span>
                        {statusBadge(s.status)}
                      </div>
                      <span className="text-steel/50 text-xs">
                        {new Date(s.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      )}
    </main>
  );
}
