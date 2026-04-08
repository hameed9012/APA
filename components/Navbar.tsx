"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoMark from "./LogoMark";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/enroll", label: "Enroll" },
  { href: "/registry", label: "Registry" },
  { href: "/dmv", label: "DMV" },
  { href: "/instructors", label: "Instructors" },
];

const panelLinks = [
  { href: "/admin", label: "Admin", icon: "shield" },
  { href: "/dashboard", label: "Student", icon: "user" },
  { href: "/staff", label: "Staff", icon: "briefcase" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);
  const pathname = usePathname();

  // Hide navbar on panel pages
  const isPanelPage =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/staff");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch pending enrollment count for notification badge
  useEffect(() => {
    async function fetchPending() {
      try {
        const res = await fetch("/api/admin/enrollments?count_only=true");
        if (res.ok) {
          const data = await res.json();
          setPendingCount(data.count ?? 0);
        }
      } catch {
        // silently fail
      }
    }
    fetchPending();
  }, []);

  if (isPanelPage) return null;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center px-6 lg:px-12 transition-all duration-300 ${
          scrolled
            ? "glass shadow-glass"
            : "bg-transparent"
        }`}
      >
        {/* Left: Logo + Brand */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <LogoMark variant="dark" size={38} />
          <div className="h-8 w-px bg-gradient-to-b from-transparent via-gold/50 to-transparent" />
          <div className="flex flex-col">
            <span className="text-white font-display font-extrabold text-xl leading-none tracking-tight">
              APEX
            </span>
            <span className="text-gold font-display font-semibold text-[9px] tracking-[0.2em]">
              DRIVING AUTHORITY
            </span>
          </div>
        </Link>

        {/* Center: Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1 mx-auto">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative px-4 py-2 text-[13px] font-body font-medium rounded-lg transition-all duration-200 ${
                pathname === link.href
                  ? "text-gold bg-gold/10"
                  : "text-steel hover:text-white hover:bg-surface"
              }`}
            >
              {link.label}
              {pathname === link.href && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-gold rounded-full" />
              )}
            </Link>
          ))}
        </div>

        {/* Right: Panel Links + CTA */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          {panelLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative p-2 text-steel hover:text-white transition-colors rounded-lg hover:bg-surface"
              title={link.label}
            >
              {link.icon === "shield" && (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              )}
              {link.icon === "user" && (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                </svg>
              )}
              {link.icon === "briefcase" && (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
              )}
              {link.href === "/admin" && pendingCount > 0 && (
                <span className="notification-badge">{pendingCount}</span>
              )}
            </Link>
          ))}
          <div className="w-px h-6 bg-surface-border mx-1" />
          <Link href="/enroll" className="btn-primary !py-2 !px-5 !text-[12px]">
            Enroll Now
          </Link>
        </div>

        {/* Mobile: Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden ml-auto text-white p-2 hover:bg-surface rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
            ) : (
              <>
                <path d="M4 7h16" strokeLinecap="round" />
                <path d="M4 12h12" strokeLinecap="round" />
                <path d="M4 17h8" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile: Dropdown */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute top-[72px] left-0 right-0 bg-navy-800 border-b border-surface-border shadow-glass transition-transform duration-300 ${
            mobileOpen ? "translate-y-0" : "-translate-y-4"
          }`}
        >
          <div className="flex flex-col p-6 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-body font-medium transition-colors ${
                  pathname === link.href
                    ? "text-gold bg-gold/10"
                    : "text-steel hover:text-white hover:bg-surface"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="section-divider my-3" />
            <div className="flex gap-2">
              {panelLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="relative flex-1 text-center px-3 py-2 rounded-lg text-xs font-body font-medium text-steel hover:text-white hover:bg-surface transition-colors"
                >
                  {link.label}
                  {link.href === "/admin" && pendingCount > 0 && (
                    <span className="notification-badge !-top-2 !right-1">{pendingCount}</span>
                  )}
                </Link>
              ))}
            </div>
            <Link
              href="/enroll"
              onClick={() => setMobileOpen(false)}
              className="btn-primary text-center mt-3"
            >
              Enroll Now
            </Link>
          </div>
        </div>
      </div>

      {/* Spacer for fixed navbar */}
      {!isPanelPage && <div className="h-[72px]" />}
    </>
  );
}
