/** Flowing golden line, as in the brand "visual elements". Draws itself in on load. */
export function GlowCurve({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none absolute ${className}`}
      viewBox="0 0 1200 600"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="ctl-curve" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F4D21F" stopOpacity="0" />
          <stop offset="0.35" stopColor="#F4D21F" stopOpacity="0.9" />
          <stop offset="1" stopColor="#F4D21F" stopOpacity="0.15" />
        </linearGradient>
        <filter id="ctl-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        className="ctl-curve-path"
        d="M-20 470 C 220 520, 330 300, 560 330 S 900 520, 1220 140"
        stroke="url(#ctl-curve)"
        strokeWidth="2.5"
        filter="url(#ctl-glow)"
      />
      <path
        className="ctl-curve-path ctl-curve-delay"
        d="M-20 540 C 260 560, 420 400, 640 420 S 980 560, 1220 260"
        stroke="url(#ctl-curve)"
        strokeWidth="1.2"
        strokeOpacity="0.5"
      />
    </svg>
  )
}
