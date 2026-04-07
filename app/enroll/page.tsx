"use client";

import { useState, FormEvent } from "react";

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
      <section className="bg-navy py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-white font-black text-5xl mb-4">Join ADA</h1>
          <p className="text-steel text-xl">
            Enrollment is open. Use your own vehicle. No cost. Just show up and drive.
          </p>
        </div>
      </section>

      {/* FORM SECTION */}
      <section className="bg-cream py-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Requirements */}
          <div>
            <h2 className="text-navy font-bold text-2xl mb-6">Requirements</h2>
            <ul className="space-y-4">
              {requirements.map((req) => (
                <li key={req} className="flex items-start gap-3">
                  <span className="text-gold font-bold text-lg">&#10003;</span>
                  <span className="text-navy text-sm">{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="bg-white border border-navy rounded-none p-8">
            {submitted ? (
              <div className="border-2 border-green-600 rounded-none p-6">
                <h3 className="text-green-700 font-bold text-lg mb-2">
                  Application Received
                </h3>
                <p className="text-navy text-sm">
                  A staff member will review your application and assign your Student role
                  within 24 hours. You will be contacted via Discord.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label className="text-navy text-sm font-semibold block mb-1">
                    Roblox Username
                  </label>
                  <input
                    type="text"
                    required
                    value={form.roblox_username}
                    onChange={(e) => update("roblox_username", e.target.value)}
                    className="w-full border border-navy rounded-none px-3 py-2 text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>

                <div>
                  <label className="text-navy text-sm font-semibold block mb-1">
                    Discord Username
                  </label>
                  <input
                    type="text"
                    required
                    value={form.discord_username}
                    onChange={(e) => update("discord_username", e.target.value)}
                    className="w-full border border-navy rounded-none px-3 py-2 text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>

                <div>
                  <label className="text-navy text-sm font-semibold block mb-2">
                    Have you read the ADA rules?
                  </label>
                  <div className="flex gap-6">
                    {["yes", "no"].map((val) => (
                      <label key={val} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="read_rules"
                          value={val}
                          checked={form.read_rules === val}
                          onChange={(e) => update("read_rules", e.target.value)}
                          className="accent-gold"
                          required
                        />
                        <span className="text-navy text-sm capitalize">{val === "yes" ? "Yes" : "No"}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-navy text-sm font-semibold block mb-1">
                    Why do you want to join ADA?
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.reason}
                    onChange={(e) => update("reason", e.target.value)}
                    className="w-full border border-navy rounded-none px-3 py-2 text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold resize-none"
                  />
                </div>

                <div>
                  <label className="text-navy text-sm font-semibold block mb-1">
                    Sessions per week you can commit to
                  </label>
                  <select
                    required
                    value={form.sessions_per_week}
                    onChange={(e) => update("sessions_per_week", e.target.value)}
                    className="w-full border border-navy rounded-none px-3 py-2 text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold bg-white"
                  >
                    <option value="">Select...</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4+">4+</option>
                  </select>
                </div>

                <div>
                  <label className="text-navy text-sm font-semibold block mb-1">
                    Preferred lesson times
                  </label>
                  <select
                    required
                    value={form.preferred_times}
                    onChange={(e) => update("preferred_times", e.target.value)}
                    className="w-full border border-navy rounded-none px-3 py-2 text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold bg-white"
                  >
                    <option value="">Select...</option>
                    <option value="Evenings">Evenings</option>
                    <option value="Weekends">Weekends</option>
                    <option value="Flexible">Flexible</option>
                    <option value="Any">Any</option>
                  </select>
                </div>

                <div>
                  <label className="text-navy text-sm font-semibold block mb-1">
                    How did you hear about ADA?{" "}
                    <span className="text-steel font-normal">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={form.heard_about}
                    onChange={(e) => update("heard_about", e.target.value)}
                    className="w-full border border-navy rounded-none px-3 py-2 text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>

                {error && (
                  <p className="text-red-600 text-sm font-medium">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gold text-navy font-semibold py-3 rounded-none hover:bg-gold-dk transition-colors disabled:opacity-50"
                >
                  {submitting ? "Submitting..." : "Submit Enrollment Application"}
                </button>

                <p className="text-steel text-xs text-center">
                  Applications are reviewed within 24 hours.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* WHAT HAPPENS NEXT */}
      <section className="bg-navy py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
            {[
              {
                step: "1",
                title: "Application Reviewed",
                desc: "Staff review within 24 hours",
              },
              {
                step: "2",
                title: "Student Role Assigned",
                desc: "Access unlocked to lesson booking",
              },
              {
                step: "3",
                title: "Book Your First Lesson",
                desc: "Schedule Module 1",
              },
            ].map((item, i) => (
              <div key={item.step} className="flex items-center gap-4 flex-1">
                {i > 0 && (
                  <div className="hidden md:block w-12 h-[1.5px] bg-gold shrink-0" />
                )}
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-gold font-black text-sm">{item.step}</span>
                    <h3 className="text-white font-bold text-sm">{item.title}</h3>
                  </div>
                  <p className="text-steel text-xs">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
