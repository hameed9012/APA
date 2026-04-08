import Link from "next/link";
import LogoMark from "./LogoMark";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/enroll", label: "Enroll" },
  { href: "/registry", label: "Registry" },
  { href: "/instructors", label: "Instructors" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-dk">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Col 1: Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <LogoMark variant="dark" size={48} />
              <div className="flex flex-col">
                <span className="text-white font-black text-lg leading-none">APEX</span>
                <span className="text-gold font-semibold text-[10px] tracking-widest">
                  DRIVING AUTHORITY
                </span>
              </div>
            </div>
            <p className="text-steel italic text-sm">
              Drive with purpose. Teach with precision.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-steel text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Community */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4">Community</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href="#"
                  className="text-steel text-sm hover:text-gold transition-colors"
                >
                  Discord
                </a>
              </li>
              <li>
                <span className="text-steel text-sm">PARP Server</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t-[1.5px] border-gold">
        <p className="text-center text-steel text-[11px] py-6 px-6">
          Apex Driving Authority &middot; PARP Civilian Operations &middot; Drive with purpose.
          Teach with precision.
        </p>
      </div>
    </footer>
  );
}
