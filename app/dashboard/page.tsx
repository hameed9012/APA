"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import LogoMark from "@/components/LogoMark";
import { modules } from "@/lib/data";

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

export default function DashboardPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [robloxUsername, setRobloxUsername] = useState("");
  const [discordUsername, setDiscordUsername] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginStatus, setLoginStatus] = useState<string | null>(null);
  const [sessions, setSessions] = useState<SessionRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Session request form
  const [reqModule, setReqModule] = useState("");
  const [reqDate, setReqDate] = useState("");
  const [reqTime, setReqTime] = useState("");
  const [reqNotes, setReqNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const fetchSessions = useCallback(async (user: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/sessions?username=${encodeURIComponent(user)}`);
      const data = await res.json();
      setSessions(data.sessions ?? []);
    } catch {
      setSessions([]);
    }
    setLoading(false);
  }, []);

  // Check saved login
  useEffect(() => {
    const saved = localStorage.getItem("ada-student");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setRobloxUsername(parsed.roblox);
        setDiscordUsername(parsed.discord);
        setLoggedIn(true);
      } catch {
        localStorage.removeItem("ada-student");
      }
    }
    setCheckingAuth(false);
  }, []);

  useEffect(() => {
    if (loggedIn && robloxUsername) {
      fetchSessions(robloxUsername);
    }
  }, [loggedIn, robloxUsername, fetchSessions]);

  async function handleLogin() {
    if (!robloxUsername.trim() || !discordUsername.trim()) {
      setLoginError("Both fields are required.");
      return;
    }
    setLoginError("");
    setLoginStatus(null);

    try {
      const res = await fetch("/api/auth/student", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roblox_username: robloxUsername.trim(),
          discord_username: discordUsername.trim(),
        }),
      });
      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("ada-student", JSON.stringify({
          roblox: robloxUsername.trim(),
          discord: discordUsername.trim(),
        }));
        setLoggedIn(true);
      } else {
        setLoginError(data.error || "Login failed.");
        setLoginStatus(data.status || null);
      }
    } catch {
      setLoginError("Network error. Please try again.");
    }
  }

  async function handleRequestSession() {
    if (!reqModule) return;
    setSubmitting(true);
    setSubmitted(false);

    try {
      const res = await fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_username: robloxUsername,
          module: reqModule,
          preferred_date: reqDate || null,
          preferred_time: reqTime || null,
          notes: reqNotes || null,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        setReqModule("");
        setReqDate("");
        setReqTime("");
        setReqNotes("");
        fetchSessions(robloxUsername);
      }
    } catch {
      // silently fail
    }
    setSubmitting(false);
  }

  function handleLogout() {
    localStorage.removeItem("ada-student");
    setLoggedIn(false);
    setRobloxUsername("");
    setDiscordUsername("");
    setSessions([]);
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

  if (checkingAuth) {
    return (
      <main className="min-h-screen bg-navy-800 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
      </main>
    );
  }

  if (!loggedIn) {
    return (
      <main className="min-h-screen bg-navy-800 flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <div className="flex flex-col items-center mb-8">
            <LogoMark variant="dark" size={60} />
            <h1 className="text-white font-display font-extrabold text-2xl mt-4">Student Dashboard</h1>
            <p className="text-steel text-sm mt-1">Request sessions & track progress</p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <div className="space-y-4">
              <div>
                <label className="text-white text-xs font-display font-semibold tracking-wider uppercase block mb-2">
                  Roblox Username
                </label>
                <input
                  type="text"
                  value={robloxUsername}
                  onChange={(e) => setRobloxUsername(e.target.value)}
                  className="input-field"
                  placeholder="Your Roblox username"
                />
              </div>
              <div>
                <label className="text-white text-xs font-display font-semibold tracking-wider uppercase block mb-2">
                  Discord Username
                </label>
                <input
                  type="text"
                  value={discordUsername}
                  onChange={(e) => setDiscordUsername(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                  className="input-field"
                  placeholder="Your Discord username"
                />
              </div>
            </div>

            {loginError && (
              <div className={`mt-4 p-3 rounded-xl border ${
                loginStatus === "pending"
                  ? "bg-warning/10 border-warning/20"
                  : "bg-danger/10 border-danger/20"
              }`}>
                <p className={`text-sm ${loginStatus === "pending" ? "text-warning" : "text-danger"}`}>
                  {loginError}
                </p>
              </div>
            )}

            <button onClick={handleLogin} className="btn-primary w-full text-center mt-4">
              Sign In
            </button>

            <div className="section-divider my-5" />

            <p className="text-steel text-xs text-center">
              Don&apos;t have an account?{" "}
              <Link href="/enroll" className="text-gold hover:underline">
                Apply to enroll first
              </Link>
            </p>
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
          <span className="text-white font-display font-bold text-sm">Student Dashboard</span>
        </Link>
        <div className="flex-1" />
        <span className="text-steel text-xs font-body">{robloxUsername}</span>
        <button onClick={handleLogout} className="text-steel text-xs hover:text-danger transition-colors">
          Sign out
        </button>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Welcome */}
        <div className="glass-card rounded-2xl p-6 mb-8 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
            <span className="stat-number font-bold text-lg">
              {robloxUsername.slice(0, 2).toUpperCase()}
            </span>
          </div>
          <div>
            <h2 className="text-white font-display font-bold text-lg">Welcome, {robloxUsername}</h2>
            <span className="badge-green">Approved Student</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Request Session Form */}
          <div className="lg:col-span-1">
            <div className="glass-card rounded-2xl p-6 sticky top-24">
              <h3 className="text-white font-display font-bold text-lg mb-5">Request a Session</h3>

              {submitted && (
                <div className="mb-4 p-3 rounded-xl bg-success/10 border border-success/20">
                  <p className="text-success text-sm font-medium">Session requested! An instructor will be assigned soon.</p>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="text-white text-xs font-display font-semibold tracking-wider uppercase block mb-2">
                    Module
                  </label>
                  <select
                    value={reqModule}
                    onChange={(e) => setReqModule(e.target.value)}
                    className="input-field"
                  >
                    <option value="">Select module...</option>
                    {modules.map((m) => (
                      <option key={m.number} value={m.name}>
                        M{m.number} - {m.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-white text-xs font-display font-semibold tracking-wider uppercase block mb-2">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={reqDate}
                    onChange={(e) => setReqDate(e.target.value)}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="text-white text-xs font-display font-semibold tracking-wider uppercase block mb-2">
                    Preferred Time
                  </label>
                  <select
                    value={reqTime}
                    onChange={(e) => setReqTime(e.target.value)}
                    className="input-field"
                  >
                    <option value="">Any time</option>
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                  </select>
                </div>

                <div>
                  <label className="text-white text-xs font-display font-semibold tracking-wider uppercase block mb-2">
                    Notes <span className="text-steel/50 normal-case tracking-normal">(optional)</span>
                  </label>
                  <textarea
                    value={reqNotes}
                    onChange={(e) => setReqNotes(e.target.value)}
                    className="input-field resize-none"
                    rows={3}
                    placeholder="Any additional details..."
                  />
                </div>

                <button
                  onClick={handleRequestSession}
                  disabled={submitting || !reqModule}
                  className="btn-primary w-full text-center !rounded-xl disabled:opacity-50"
                >
                  {submitting ? "Requesting..." : "Request Session"}
                </button>
              </div>
            </div>
          </div>

          {/* Sessions List */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-display font-bold text-lg mb-5">Your Sessions</h3>

            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
              </div>
            ) : sessions.length === 0 ? (
              <div className="glass-card rounded-2xl p-12 text-center">
                <div className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
                <p className="text-white font-display font-semibold mb-1">No sessions yet</p>
                <p className="text-steel text-sm">Use the form to request your first driving session.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {sessions.map((s) => (
                  <div key={s.id} className="glass-card rounded-xl p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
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
                      {s.assigned_instructor && (
                        <div>
                          <span className="text-steel/60 font-display text-[10px] tracking-wider uppercase">Instructor</span>
                          <p className="text-white font-body">{s.assigned_instructor}</p>
                        </div>
                      )}
                    </div>
                    {s.notes && (
                      <p className="text-steel text-xs mt-2">{s.notes}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
