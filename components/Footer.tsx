import Link from "next/link";
import LogoMark from "./LogoMark";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/enroll", label: "Enroll" },
  { href: "/registry", label: "Registry" },
  { href: "/dmv", label: "DMV" },
  { href: "/instructors", label: "Instructors" },
];

const panelLinks = [
  { href: "/admin", label: "Admin Panel" },
  { href: "/dashboard", label: "Student Dashboard" },
  { href: "/staff", label: "Staff Panel" },
];

export default function Footer() {
  return (
    <footer className="relative bg-navy-900">
      {/* Top gradient line */}
      <div className="section-divider" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Col 1: Brand */}
          <div className="md:col-span-1 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <LogoMark variant="dark" size={44} />
              <div className="flex flex-col">
                <span className="text-white font-display font-extrabold text-lg leading-none">
                  APEX
                </span>
                <span className="text-gold font-display font-semibold text-[9px] tracking-[0.2em]">
                  DRIVING AUTHORITY
                </span>
              </div>
            </div>
            <p className="text-steel text-sm leading-relaxed">
              PARP&apos;s official civilian licensing organization. Drive with
              purpose. Teach with precision.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h3 className="text-white font-display font-bold text-xs tracking-[0.15em] uppercase mb-5">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-steel text-sm hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Panels */}
          <div>
            <h3 className="text-white font-display font-bold text-xs tracking-[0.15em] uppercase mb-5">
              Portals
            </h3>
            <ul className="flex flex-col gap-2.5">
              {panelLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-steel text-sm hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Community */}
          <div>
            <h3 className="text-white font-display font-bold text-xs tracking-[0.15em] uppercase mb-5">
              Community
            </h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href="#"
                  className="text-steel text-sm hover:text-gold transition-colors duration-200"
                >
                  Discord Server
                </a>
              </li>
              <li>
                <span className="text-steel text-sm">PARP Roblox</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-surface-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-steel/60 text-xs font-body">
            Apex Driving Authority &middot; PARP Civilian Operations
          </p>
          <p className="text-steel/40 text-xs font-body">
            Drive with purpose. Teach with precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
