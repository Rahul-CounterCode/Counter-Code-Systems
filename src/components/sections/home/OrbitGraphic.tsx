const TEAL = "#22B08F";

/**
 * Decorative HUD/orbit graphic for the navy "Our Approach" band.
 * Pure SVG + CSS animation, no interactivity. Marked aria-hidden.
 */
export function OrbitGraphic() {
  const spin = { transformOrigin: "220px 220px" } as const;

  // 3×5 dot data-grid (bottom-left quadrant)
  const gridDots = [];
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 3; c++) {
      gridDots.push(
        <circle key={`${r}-${c}`} cx={150 + c * 14} cy={250 + r * 14} r={1.6} fill="#fff" opacity={0.42} />
      );
    }
  }

  return (
    <svg
      viewBox="0 0 440 440"
      className="w-full max-w-[460px] mx-auto"
      style={{ minHeight: 440 }}
      aria-hidden="true"
      role="presentation"
    >
      {/* faint teal fill disc */}
      <circle cx="220" cy="220" r="150" fill={TEAL} opacity="0.06" />

      {/* outer rotating group */}
      <g style={{ ...spin, animation: "ccSpin 90s linear infinite" }}>
        <circle cx="220" cy="220" r="200" fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="1.5 7" />
        <circle cx="220" cy="220" r="186" fill="none" stroke="#fff" strokeOpacity="0.10" strokeWidth="1" />
        {/* N / S ticks (white) */}
        <rect x="218" y="12" width="4" height="16" fill="#fff" opacity="0.5" />
        <rect x="218" y="412" width="4" height="16" fill="#fff" opacity="0.5" />
        {/* E / W ticks (teal) */}
        <rect x="412" y="218" width="16" height="4" fill={TEAL} opacity="0.75" />
        <rect x="12" y="218" width="16" height="4" fill={TEAL} opacity="0.75" />
      </g>

      {/* middle counter-rotating group */}
      <g style={{ ...spin, animation: "ccSpinRev 70s linear infinite" }}>
        <ellipse cx="220" cy="220" rx="200" ry="84" fill="none" stroke={TEAL} strokeOpacity="0.55" strokeWidth="1" transform="rotate(24 220 220)" />
        <ellipse cx="220" cy="220" rx="198" ry="102" fill="none" stroke="#fff" strokeOpacity="0.18" strokeWidth="1" transform="rotate(-38 220 220)" />
        <circle cx="360" cy="180" r="4" fill={TEAL} style={{ animation: "ccPulse 3s ease-in-out infinite" }} />
        <circle cx="96" cy="248" r="3.5" fill="#fff" style={{ animation: "ccPulse 3s ease-in-out 0.8s infinite" }} />
        <circle cx="300" cy="300" r="3.5" fill={TEAL} style={{ animation: "ccPulse 3s ease-in-out 1.5s infinite" }} />
      </g>

      {/* static rings */}
      <circle cx="220" cy="220" r="150" fill="none" stroke="#fff" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="2 6" />
      <circle cx="220" cy="220" r="96" fill="none" stroke="#fff" strokeOpacity="0.28" strokeWidth="1" />
      <circle cx="220" cy="220" r="72" fill="none" stroke={TEAL} strokeOpacity="0.5" strokeWidth="1" strokeDasharray="3 6" />

      {/* HUD corner brackets */}
      <g stroke="#fff" strokeOpacity="0.55" strokeWidth="1.5" fill="none">
        <path d="M60 96 V60 H96" />
        <path d="M344 60 H380 V96" />
        <path d="M380 344 V380 H344" />
        <path d="M96 380 H60 V344" />
      </g>

      {gridDots}

      {/* center dot */}
      <circle cx="220" cy="220" r="3" fill={TEAL} />
    </svg>
  );
}
