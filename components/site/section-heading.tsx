interface SectionHeadingProps {
  eyebrow?: string
  title: string
  intro?: string
  align?: "center" | "left"
  as?: "h1" | "h2"
}

export function SectionHeading({ eyebrow, title, intro, align = "center", as = "h2" }: SectionHeadingProps) {
  const Tag = as
  const centered = align === "center"

  return (
    <div className={centered ? "max-w-3xl mx-auto text-center" : "max-w-3xl"}>
      {eyebrow && (
        <>
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-moroccan-charcoal/70">
            <span className="h-2 w-2 rounded-full bg-moroccan-yellow" aria-hidden="true" />
            {eyebrow}
          </span>
          <div className={`mt-3 h-0.5 w-10 bg-moroccan-yellow ${centered ? "mx-auto" : ""}`} aria-hidden="true" />
        </>
      )}
      <Tag
        className={`mt-6 font-display font-bold text-moroccan-charcoal leading-tight text-balance ${
          as === "h1" ? "text-4xl md:text-6xl" : "text-3xl md:text-5xl"
        }`}
      >
        {title}
      </Tag>
      {intro && <p className="mt-5 text-lg text-gray-600 leading-relaxed text-pretty">{intro}</p>}
    </div>
  )
}
