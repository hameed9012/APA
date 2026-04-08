"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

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
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-hero-radial" />
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="badge-gold mb-6 inline-block">Apply Now</span>
          <h1 className="text-white font-display font-extrabold text-5xl md:text-6xl mb-6">
            Join ADA
          </h1>
          <p className="text-steel text-xl max-w-xl mx-auto">
            Enrollment is open. Use your own vehicle. No cost. Just show up and drive.
          </p>
        </div>
      </section>

      {/* FORM SECTION */}
      <section className="bg-navy-800 py-24">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Requirements */}
          <div>
            <span className="badge-blue mb-4 inline-block">Before You Apply</span>
            <h2 className="text-white font-display font-bold text-3xl mb-8">Requirements</h2>
            <ul className="space-y-4 mb-10">
              {requirements.map((req) => (
                <li key={req} className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-lg bg-success/10 border border-success/20 flex items-center justify-center shrink-0">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-success">
                      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-steel text-sm">{req}</span>
                </li>
              ))}
            </ul>

            {/* Steps */}
            <h3 className="text-white font-display font-bold text-xl mb-6">What Happens Next</h3>
            <div className="space-y-4">
              {[
                { step: "01", title: "Application Reviewed", desc: "Staff review within 24 hours" },
                { step: "02", title: "Student Role Assigned", desc: "Access unlocked to lesson booking" },
                { step: "03", title: "Book Your First Lesson", desc: "Schedule Module 1 with an instructor" },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-4">
                  <span className="stat-number font-display font-bold text-lg">{item.step}</span>
                  <div>
                    <p className="text-white font-display font-semibold text-sm">{item.title}</p>
                    <p className="text-steel text-xs">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="glass-card rounded-2xl p-8">
            {submitted ? (
              <div className="flex flex-col items-center text-center py-8">
                <div className="w-16 h-16 rounded-2xl bg-success/10 border border-success/20 flex items-center justify-center mb-6">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-success">
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-white font-display font-bold text-xl mb-3">
                  Application Received
                </h3>
                <p className="text-steel text-sm max-w-sm">
                  A staff member will review your application and assign your Student
                  role within 24 hours. You will be contacted via Discord.
                </p>
                <Link href="/dashboard" className="btn-outline mt-8 text-sm">
                  Go to Dashboard
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h3 className="text-white font-display font-bold text-xl mb-2">Enrollment Form</h3>

                <div>
                  <label className="text-white text-xs font-display font-semibold tracking-wider uppercase block mb-2">
                    Roblox Username
                  </label>
                  <input
                    type="text"
                    required
                    value={form.roblox_username}
                    onChange={(e) => update("roblox_username", e.target.value)}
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
                    required
                    value={form.discord_username}
                    onChange={(e) => update("discord_username", e.target.value)}
                    className="input-field"
                    placeholder="Your Discord username"
                  />
                </div>

                <div>
                  <label className="text-white text-xs font-display font-semibold tracking-wider uppercase block mb-3">
                    Have you read the ADA rules?
                  </label>
                  <div className="flex gap-4">
                    {["yes", "no"].map((val) => (
                      <label
                        key={val}
                        className={`flex-1 text-center cursor-pointer rounded-xl py-3 text-sm font-body font-medium transition-all duration-200 border ${
                          form.read_rules === val
                            ? "border-gold bg-gold/10 text-gold"
                            : "border-surface-border text-steel hover:border-surface-border-hover"
                        }`}
                      >
                        <input
                          type="radio"
                          name="read_rules"
                          value={val}
                          checked={form.read_rules === val}
                          onChange={(e) => update("read_rules", e.target.value)}
                          className="sr-only"
                          required
                        />
                        {val === "yes" ? "Yes" : "No"}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-white text-xs font-display font-semibold tracking-wider uppercase block mb-2">
                    Why do you want to join ADA?
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.reason}
                    onChange={(e) => update("reason", e.target.value)}
                    className="input-field resize-none"
                    placeholder="Tell us why you want to learn to drive properly..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-white text-xs font-display font-semibold tracking-wider uppercase block mb-2">
                      Sessions/Week
                    </label>
                    <select
                      required
                      value={form.sessions_per_week}
                      onChange={(e) => update("sessions_per_week", e.target.value)}
                      className="input-field"
                    >
                      <option value="">Select...</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4+">4+</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-white text-xs font-display font-semibold tracking-wider uppercase block mb-2">
                      Preferred Times
                    </label>
                    <select
                      required
                      value={form.preferred_times}
                      onChange={(e) => update("preferred_times", e.target.value)}
                      className="input-field"
                    >
                      <option value="">Select...</option>
                      <option value="Evenings">Evenings</option>
                      <option value="Weekends">Weekends</option>
                      <option value="Flexible">Flexible</option>
                      <option value="Any">Any</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-white text-xs font-display font-semibold tracking-wider uppercase block mb-2">
                    How did you hear about ADA?{" "}
                    <span className="text-steel/50 normal-case tracking-normal">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={form.heard_about}
                    onChange={(e) => update("heard_about", e.target.value)}
                    className="input-field"
                    placeholder="Word of mouth, Discord, etc."
                  />
                </div>

                {error && (
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-danger/10 border border-danger/20">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-danger shrink-0">
                      <circle cx="12" cy="12" r="10" /><path d="M15 9l-6 6M9 9l6 6" />
                    </svg>
                    <p className="text-danger text-sm">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary text-center !rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? "Submitting..." : "Submit Application"}
                </button>

                <p className="text-steel/50 text-xs text-center">
                  Applications are reviewed within 24 hours.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
