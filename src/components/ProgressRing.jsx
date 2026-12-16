export function ProgressRing({ pct }) {
  const circumference = Math.PI * 2 * 26;
  return (
    <svg viewBox="0 0 64 64" className="size-16 shrink-0 -rotate-90">
      <circle cx="32" cy="32" r={26} fill="none" stroke="#f1e4e2" strokeWidth="8" />
      <circle
        cx="32"
        cy="32"
        r={26}
        fill="none"
        stroke={pct >= 1 ? '#22c55e' : '#F4B942'}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - pct)}
        className="transition-all duration-700"
      />
      <text
        x="32"
        y="38"
        textAnchor="middle"
        className="rotate-90 origin-center font-display text-[15px] font-bold"
        fill="#1f1f1f"
      >
        {Math.round(pct * 100)}%
      </text>
    </svg>
  );
}
