// Circular fit-score gauge. Colour changes with the score.
export default function ScoreRing({ value, size = 96, stroke = 8 }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  const tone =
    value >= 75
      ? "text-brand-600"
      : value >= 50
      ? "text-amber-500"
      : "text-rose-500";

  return (
    <div
      className="relative shrink-0"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`Fit score ${value} percent`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          className="stroke-slate-200"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={`stroke-current ${tone} transition-all duration-700`}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="font-bold" style={{ fontSize: size * 0.26 }}>
          {value}%
        </span>
      </div>
    </div>
  );
}
