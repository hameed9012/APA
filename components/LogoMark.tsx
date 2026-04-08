interface LogoMarkProps {
  variant?: "dark" | "light" | "reversed";
  size?: number;
}

export default function LogoMark({ variant = "dark", size = 240 }: LogoMarkProps) {
  const colors = {
    dark: { bg: "none", innerBg: "#070B14", ring: "#D4A843", text: "#D4A843", glow: "rgba(212,168,67,0.15)" },
    light: { bg: "#FFFFFF", innerBg: "#070B14", ring: "#D4A843", text: "#D4A843", glow: "rgba(212,168,67,0.15)" },
    reversed: { bg: "none", innerBg: "#D4A843", ring: "#070B14", text: "#070B14", glow: "none" },
  }[variant];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Apex Driving Authority seal"
    >
      <defs>
        <filter id={`glow-${variant}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {variant === "light" && <circle cx="120" cy="120" r="120" fill={colors.bg} />}

      {/* Outer glow ring */}
      {variant !== "reversed" && (
        <circle cx="120" cy="120" r="102" fill="none" stroke={colors.glow} strokeWidth="12" opacity="0.5" />
      )}

      {/* Outer ring */}
      <circle cx="120" cy="120" r="100" fill="none" stroke={colors.ring} strokeWidth="6" />

      {/* Gap ring */}
      <circle cx="120" cy="120" r="93" fill="none" stroke={colors.innerBg} strokeWidth="4" />

      {/* Inner ring */}
      <circle cx="120" cy="120" r="91" fill="none" stroke={colors.ring} strokeWidth="1.5" />

      {/* Inner fill */}
      <circle cx="120" cy="120" r="90" fill={colors.innerBg} />

      {/* Arc text path */}
      <defs>
        <path id={`arc-${variant}`} d="M 40,120 A 80,80 0 0,1 200,120" fill="none" />
      </defs>

      <text fill={colors.text} fontSize="8.5" fontWeight="600" letterSpacing="3.5" opacity="0.8">
        <textPath href={`#arc-${variant}`} startOffset="50%" textAnchor="middle">
          APEX DRIVING AUTHORITY &#xB7; CIVILIAN OPS &#xB7;
        </textPath>
      </text>

      {/* ADA text */}
      <text
        x="120"
        y="128"
        textAnchor="middle"
        fill={colors.text}
        fontSize="54"
        fontWeight="800"
        fontFamily="var(--font-syne), system-ui, sans-serif"
        filter={variant !== "reversed" ? `url(#glow-${variant})` : undefined}
      >
        ADA
      </text>

      {/* EST. PARP text */}
      <text
        x="120"
        y="153"
        textAnchor="middle"
        fill={colors.text}
        fontSize="9"
        fontWeight="600"
        fontFamily="var(--font-syne), system-ui, sans-serif"
        letterSpacing="5"
        opacity="0.7"
      >
        EST. PARP
      </text>
    </svg>
  );
}
