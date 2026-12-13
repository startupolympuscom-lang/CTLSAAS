import { TrendingUp } from "lucide-react"
import { ServiceIcon } from "@/components/site/service-icon"
import type { ServiceSlug } from "@/lib/site-content"

/**
 * Four services orbiting one goal: each service node sends pulses to the
 * central "performance" hub. Decorative; motion stops with reduced motion.
 */
const positions = [
  { x: 50, y: 6 },
  { x: 94, y: 50 },
  { x: 50, y: 94 },
  { x: 6, y: 50 },
]

export function ServicesOrbit({ slugs, className = "" }: { slugs: ServiceSlug[]; className?: string }) {
  return (
    <div className={`pointer-events-none aspect-square ${className}`} aria-hidden="true">
      <div className="relative h-full w-full">
        <div className="absolute inset-[6%] rounded-full border border-dashed border-white/25 animate-[spin_40s_linear_infinite] motion-reduce:animate-none" />
        <div className="absolute inset-[24%] rounded-full border border-ctl-yellow/30" />

        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
          {positions.slice(0, slugs.length).map((p, i) => (
            <path
              key={`l${i}`}
              id={`orbit-path-${i}`}
              d={`M${p.x},${p.y} L50,50`}
              stroke="rgba(160,160,160,0.55)"
              strokeWidth="0.35"
              strokeDasharray="1 1.5"
            />
          ))}
          <g className="motion-reduce:hidden">
            {positions.slice(0, slugs.length).map((_, i) => (
              <circle key={`p${i}`} r="1.3" fill="#F4D21F" stroke="#000" strokeWidth="0.3">
                <animateMotion dur="2.4s" begin={`${i * 0.6}s`} repeatCount="indefinite">
                  <mpath href={`#orbit-path-${i}`} />
                </animateMotion>
              </circle>
            ))}
          </g>
        </svg>

        {/* hub */}
        <div className="absolute left-1/2 top-1/2 flex h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ctl-black ring-4 ring-ctl-yellow shadow-[0_0_60px_-10px_rgba(244,210,31,0.8)]">
          <span className="absolute inset-0 animate-ping rounded-full ring-2 ring-ctl-yellow/40 [animation-duration:3s] motion-reduce:hidden" />
          <TrendingUp className="h-1/2 w-1/2 text-ctl-yellow" strokeWidth={2.2} />
        </div>

        {/* service nodes */}
        {slugs.slice(0, 4).map((slug, i) => (
          <div
            key={slug}
            className="absolute flex h-[17%] w-[17%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-ctl-black ring-2 ring-white/15 shadow-xl animate-[ctl-float_6s_ease-in-out_infinite] motion-reduce:animate-none"
            style={{ left: `${positions[i].x}%`, top: `${positions[i].y}%`, animationDelay: `${i * -1.5}s` }}
          >
            <ServiceIcon slug={slug} className="h-1/2 w-1/2 text-ctl-yellow" />
          </div>
        ))}
      </div>
    </div>
  )
}
