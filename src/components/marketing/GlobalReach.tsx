import { KENYA, targetMarkets } from '../../data/site'

/** Abstract route illustration — target markets, not established shipping routes. */
export function GlobalReach() {
  const W = 100
  const H = 62
  return (
    <figure className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Illustration of Kenya connected to potential buyer markets in Europe, the Middle East and Asia">
        <defs>
          <pattern id="dots" width="1.6" height="1.6" patternUnits="userSpaceOnUse">
            <circle cx="0.8" cy="0.8" r="0.22" fill="#8fb09c" opacity="0.45" />
          </pattern>
          <radialGradient id="glow">
            <stop offset="0" stopColor="#c6a667" stopOpacity="0.55" />
            <stop offset="1" stopColor="#c6a667" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#dots)" />
        <line x1="0" y1="50.5" x2={W} y2="50.5" stroke="#8fb09c" strokeWidth="0.12" strokeDasharray="0.6 0.6" opacity="0.7" />
        <text x="1" y="49.6" fontSize="1.5" fill="#8fb09c" fontFamily="Inter">Equator</text>
        {targetMarkets.map((m) => {
          const mx = (KENYA.x + m.x) / 2
          const my = Math.min(KENYA.y, m.y) - 10
          return <path key={m.name} d={`M${KENYA.x} ${KENYA.y} Q${mx} ${my} ${m.x} ${m.y}`} fill="none" stroke="#c6a667" strokeWidth="0.28" strokeDasharray="0.9 0.7" />
        })}
        {targetMarkets.map((m) => (
          <g key={m.name}>
            <circle cx={m.x} cy={m.y} r="0.9" fill="#f6f1e7" stroke="#173a2c" strokeWidth="0.3" />
            <text x={m.x + (m.x > 80 ? -1.6 : 1.6)} y={m.y - 1.4} fontSize="1.9" fill="#f6f1e7" fontFamily="Inter" fontWeight="600" textAnchor={m.x > 80 ? 'end' : 'start'}>
              {m.name}
            </text>
          </g>
        ))}
        <circle cx={KENYA.x} cy={KENYA.y} r="5" fill="url(#glow)" />
        <circle cx={KENYA.x} cy={KENYA.y} r="1.4" fill="#c6a667" />
        <text x={KENYA.x + 2.4} y={KENYA.y + 0.7} fontSize="2.4" fill="#ffffff" fontFamily="Manrope" fontWeight="800">Kenya</text>
      </svg>
      <figcaption className="mt-3 text-xs text-[#b9c7bd]">Illustrative target markets only: not a claim of established shipping routes or partnerships.</figcaption>
    </figure>
  )
}
