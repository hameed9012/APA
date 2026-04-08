"use client";

import { useState } from "react";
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

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-navy h-[72px] flex items-center px-6 lg:px-12">
      {/* Left: Logo + Brand */}
      <Link href="/" className="flex items-center gap-3 shrink-0">
        <LogoMark variant="dark" size={40} />
        <div className="w-[1.5px] h-10 bg-gold" />
        <div className="flex flex-col">
          <span className="text-white font-black text-2xl leading-none">APEX</span>
          <span className="text-gold font-semibold text-[10px] tracking-widest">
            DRIVING AUTHORITY
          </span>
        </div>
      </Link>

      {/* Center: Desktop Nav Links */}
      <div className="hidden md:flex items-center gap-8 mx-auto">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`text-sm font-medium transition-colors ${
              pathname === link.href ? "text-gold" : "text-steel hover:text-gold"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Right: CTA */}
      <Link
        href="/enroll"
        className="hidden md:block bg-gold text-navy font-semibold px-6 py-2 rounded-none hover:bg-gold-dk transition-colors shrink-0"
      >
        Enroll Now
      </Link>

      {/* Mobile: Hamburger */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="md:hidden ml-auto text-white p-2"
        aria-label="Toggle menu"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {mobileOpen ? (
            <path d="M6 6l12 12M6 18L18 6" />
          ) : (
            <path d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile: Dropdown */}
      {mobileOpen && (
        <div className="absolute top-[72px] left-0 right-0 bg-navy border-t border-navy-lt md:hidden">
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-sm font-medium transition-colors ${
                  pathname === link.href ? "text-gold" : "text-steel hover:text-gold"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/enroll"
              onClick={() => setMobileOpen(false)}
              className="bg-gold text-navy font-semibold px-6 py-2 rounded-none text-center hover:bg-gold-dk transition-colors mt-2"
            >
              Enroll Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
