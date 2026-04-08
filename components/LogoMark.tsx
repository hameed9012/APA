interface LogoMarkProps {
  variant?: "dark" | "light" | "reversed";
  size?: number;
}

export default function LogoMark({ variant = "dark", size = 240 }: LogoMarkProps) {
  const colors = {
    dark: { bg: "none", innerBg: "#0D1B3E", ring: "#C9A84C", text: "#C9A84C" },
    light: { bg: "#FFFFFF", innerBg: "#0D1B3E", ring: "#C9A84C", text: "#C9A84C" },
    reversed: { bg: "none", innerBg: "#C9A84C", ring: "#0D1B3E", text: "#0D1B3E" },
  }[variant];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Apex Driving Authority seal"
    >
      {variant === "light" && <circle cx="120" cy="120" r="120" fill={colors.bg} />}

      {/* Outer ring */}
      <circle cx="120" cy="120" r="100" fill="none" stroke={colors.ring} strokeWidth="8" />

      {/* Gap ring */}
      <circle cx="120" cy="120" r="92" fill="none" stroke={colors.innerBg} strokeWidth="4" />

      {/* Inner ring */}
      <circle cx="120" cy="120" r="90" fill="none" stroke={colors.ring} strokeWidth="2" />

      {/* Inner fill */}
      <circle cx="120" cy="120" r="89" fill={colors.innerBg} />

      {/* Arc text path */}
      <defs>
        <path id="arcPath" d="M 40,120 A 80,80 0 0,1 200,120" fill="none" />
      </defs>

      <text fill={colors.text} fontSize="9" fontWeight="600" letterSpacing="3">
        <textPath href="#arcPath" startOffset="50%" textAnchor="middle">
          APEX DRIVING AUTHORITY &#xB7; CIVILIAN OPERATIONS &#xB7;
        </textPath>
      </text>

      {/* ADA text */}
      <text
        x="120"
        y="130"
        textAnchor="middle"
        fill={colors.text}
        fontSize="58"
        fontWeight="900"
        fontFamily="var(--font-inter), Inter, sans-serif"
      >
        ADA
      </text>

      {/* EST. PARP text */}
      <text
        x="120"
        y="155"
        textAnchor="middle"
        fill={colors.text}
        fontSize="10"
        fontWeight="600"
        fontFamily="var(--font-inter), Inter, sans-serif"
        letterSpacing="4"
      >
        EST. PARP
      </text>
    </svg>
  );
}
