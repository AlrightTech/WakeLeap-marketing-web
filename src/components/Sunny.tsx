/** Sunny, the WakeLeap mascot, drawn with the app's own proportions (144 × 144). */
export default function Sunny({
  mood = "happy",
  className = "",
}: {
  mood?: "happy" | "sleepy" | "waking";
  className?: string;
}) {
  const ink = "#542817";
  return (
    <svg viewBox="0 0 144 144" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="sunny-body" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#ffc83d" />
          <stop offset="1" stopColor="#ff9a3d" />
        </linearGradient>
      </defs>
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse
          key={i}
          cx="133"
          cy="72"
          rx="6"
          ry="4"
          fill={i % 2 ? "#ffc83d" : "#ff9a3d"}
          transform={`rotate(${i * 30} 72 72)`}
        />
      ))}
      <circle cx="72" cy="72" r="44" fill="url(#sunny-body)" />
      <ellipse cx="47" cy="78" rx="6" ry="4" fill="#ff8a5c" opacity="0.5" />
      <ellipse cx="97" cy="78" rx="6" ry="4" fill="#ff8a5c" opacity="0.5" />
      <g stroke={ink} strokeWidth="3" strokeLinecap="round" fill="none">
        {mood === "happy" && (
          <>
            <path d="M50 67q6-7 12 0M82 67q6-7 12 0" />
            <path d="M60 80h24c-8 16-16 16-24 0Z" fill="#fff" strokeLinejoin="round" />
          </>
        )}
        {mood === "sleepy" && <path d="M50 66q6 6 12 0M82 66q6 6 12 0M66 84q6 4 12 0" />}
        {mood === "waking" && (
          <g fill={ink} stroke="none">
            <ellipse cx="57" cy="66" rx="3.5" ry="5" />
            <ellipse cx="87" cy="66" rx="3.5" ry="5" />
            <ellipse cx="72" cy="86" rx="6" ry="7" />
          </g>
        )}
      </g>
    </svg>
  );
}
