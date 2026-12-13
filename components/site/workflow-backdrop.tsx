/**
 * Decorative workflow canvas (nodes linked by curves, with pulses travelling
 * along them), drawn behind the CTL Lab hero. Pulses are hidden for visitors
 * who prefer reduced motion.
 */
const nodes = [
  { x: 545, y: 690 },
  { x: 790, y: 610 },
  { x: 1000, y: 700 },
  { x: 610, y: 70 },
  { x: 830, y: 150 },
  { x: 1030, y: 60 },
]
const W = 132
const H = 56

// [from, to] node indexes
const links: [number, number][] = [
  [0, 1],
  [1, 2],
  [3, 4],
  [4, 5],
]

function path([a, b]: [number, number]) {
  const p = nodes[a]
  const q = nodes[b]
  const x1 = p.x + W
  const y1 = p.y + H / 2
  const x2 = q.x
  const y2 = q.y + H / 2
  const mid = (x1 + x2) / 2
  return `M${x1},${y1} C${mid},${y1} ${mid},${y2} ${x2},${y2}`
}

export function WorkflowBackdrop({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <filter id="wf-glow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {links.map((l, i) => (
        <path key={`l${i}`} id={`wf-path-${i}`} d={path(l)} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" strokeDasharray="4 6" />
      ))}

      {nodes.map((n, i) => (
        <g key={`n${i}`} transform={`translate(${n.x} ${n.y})`}>
          <rect width={W} height={H} rx="14" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)" />
          <rect x="12" y="14" width="28" height="28" rx="8" fill={i % 3 === 1 ? "#F4D21F" : "rgba(244,210,31,0.25)"} />
          <rect x="52" y="19" width="62" height="6" rx="3" fill="rgba(255,255,255,0.22)" />
          <rect x="52" y="31" width="40" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
          <circle cx="0" cy={H / 2} r="4" fill="#000" stroke="rgba(255,255,255,0.3)" />
          <circle cx={W} cy={H / 2} r="4" fill="#000" stroke="rgba(255,255,255,0.3)" />
        </g>
      ))}

      <g className="motion-reduce:hidden" filter="url(#wf-glow)">
        {links.map((_, i) => (
          <circle key={`p${i}`} r="4" fill="#F4D21F">
            <animateMotion dur={`${2.6 + (i % 3) * 0.5}s`} begin={`${i * 0.7}s`} repeatCount="indefinite" rotate="auto">
              <mpath href={`#wf-path-${i}`} />
            </animateMotion>
          </circle>
        ))}
      </g>
    </svg>
  )
}
