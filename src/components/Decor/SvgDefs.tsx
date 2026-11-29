/**
 * One hidden <svg> holding every shared gradient, pattern, filter and clip path.
 * Mounted once in App so any inline SVG in the page can reference them by id.
 */
export function SvgDefs() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
    >
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4E3AE" />
          <stop offset="0.45" stopColor="#C6A15B" />
          <stop offset="1" stopColor="#8F6F2F" />
        </linearGradient>
        <linearGradient id="goldFlat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E8D3A0" />
          <stop offset="1" stopColor="#B8893F" />
        </linearGradient>
        <radialGradient id="flameGrad" cx="50%" cy="70%" r="60%">
          <stop offset="0" stopColor="#FFF6C8" />
          <stop offset="0.45" stopColor="#FFC94D" />
          <stop offset="1" stopColor="#F07F1C" />
        </radialGradient>
        <radialGradient id="warmGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFE9A8" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#FFC964" stopOpacity="0.35" />
          <stop offset="1" stopColor="#FFC964" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="whiteGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="skyDusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5B2A47" />
          <stop offset="0.5" stopColor="#D9715A" />
          <stop offset="1" stopColor="#F6C377" />
        </linearGradient>

        <pattern id="embroidery" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.8" fill="#F5E2A8" />
          <circle cx="12" cy="12" r="1.8" fill="#F5E2A8" />
          <circle cx="12" cy="4" r="1" fill="#FFFFFF" opacity="0.85" />
          <circle cx="4" cy="12" r="1" fill="#FFFFFF" opacity="0.85" />
        </pattern>
        <pattern id="embroideryFine" width="11" height="11" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.1" fill="#C9A862" opacity="0.8" />
          <circle cx="8.5" cy="8.5" r="1.1" fill="#C9A862" opacity="0.8" />
        </pattern>
        <pattern id="jaaliPattern" width="28" height="28" patternUnits="userSpaceOnUse">
          <path
            d="M14 2 L26 14 L14 26 L2 14Z M14 8 L20 14 L14 20 L8 14Z"
            fill="none"
            stroke="#B8893F"
            strokeWidth="0.8"
            opacity="0.55"
          />
        </pattern>

        {/* hand-painted edge wobble for the illustrated characters */}
        <filter id="paint" x="-6%" y="-4%" width="112%" height="108%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.4" />
        </filter>
        <filter id="softBlur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" />
        </filter>

        <clipPath id="seatClip">
          <rect x="-260" y="-700" width="520" height="706" />
        </clipPath>
        <clipPath id="seatClipSmall">
          <rect x="-120" y="-300" width="240" height="304" />
        </clipPath>
      </defs>
    </svg>
  );
}
