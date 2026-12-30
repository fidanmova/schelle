/**
 * Placeholder doodle for the self-portrait until the real one is uploaded
 * in Sanity: a wobbly face that blinks and wiggles its eyebrows.
 */
export function SillyFace({ className = "" }: { className?: string }) {
  const ln = { stroke: "var(--ink)", strokeWidth: 4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 200 220" className={className} aria-hidden>
      <style>{`
        .sf-blink { transform-box: fill-box; transform-origin: center; animation: sf-blink 4s infinite; }
        .sf-brow { transform-box: fill-box; transform-origin: center; animation: sf-brow 2.6s ease-in-out infinite; }
        @keyframes sf-blink { 0%, 90%, 100% { transform: scaleY(1); } 94% { transform: scaleY(0.1); } }
        @keyframes sf-brow { 0%, 100% { transform: translateY(0) rotate(0); } 50% { transform: translateY(-5px) rotate(-6deg); } }
        @media (prefers-reduced-motion: reduce) { .sf-blink, .sf-brow { animation: none; } }
      `}</style>
      {/* hair */}
      <path d="M38 92C30 40 70 16 104 18c40 2 66 30 58 76-14-22-30-30-52-26-14-18-40-12-72 24z" fill="var(--blue)" {...ln} />
      {/* face */}
      <path d="M44 96c-4 54 22 100 60 100s60-46 54-100c-10-20-40-30-60-26-22 4-42 10-54 26z" fill="var(--blush)" {...ln} />
      {/* ears + earrings */}
      <path d="M44 118c-14-4-18 16-2 22M156 118c14-4 18 16 2 22" fill="var(--blush)" {...ln} />
      <circle cx="42" cy="152" r="7" fill="none" stroke="var(--blue)" strokeWidth={4} />
      <circle cx="160" cy="152" r="7" fill="none" stroke="var(--blue)" strokeWidth={4} />
      {/* brows */}
      <path className="sf-brow" d="M66 104q12-10 24-2" fill="none" {...ln} />
      <path className="sf-brow" style={{ animationDelay: "0.2s" }} d="M114 100q12-6 24 4" fill="none" {...ln} />
      {/* eyes */}
      <g className="sf-blink">
        <circle cx="78" cy="122" r="7" fill="var(--ink)" />
        <circle cx="126" cy="122" r="9" fill="var(--ink)" />
        <circle cx="80" cy="119" r="2" fill="#fff" />
        <circle cx="129" cy="118" r="2.5" fill="#fff" />
      </g>
      {/* nose, cheeks, mouth */}
      <path d="M102 128q-8 16 4 18" fill="none" {...ln} strokeWidth={3} />
      <circle cx="68" cy="148" r="10" fill="var(--pink)" opacity={0.8} />
      <circle cx="138" cy="148" r="10" fill="var(--pink)" opacity={0.8} />
      <path d="M84 160q20 18 40-2" fill="var(--red)" {...ln} strokeWidth={3} />
      <path d="M104 166v8" stroke="var(--blush)" strokeWidth={3} strokeLinecap="round" />
    </svg>
  );
}
