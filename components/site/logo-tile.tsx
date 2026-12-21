import type { ReactNode } from "react"

/** A logo tile that links to the organisation's website when it has one. */
export function LogoTile({
  url,
  label,
  className,
  duplicate = false,
  children,
}: {
  url?: string
  label: string
  className: string
  /** Copies used to loop a marquee are hidden from screen readers and skipped by the keyboard. */
  duplicate?: boolean
  children: ReactNode
}) {
  if (!url) {
    return (
      <div className={className} aria-hidden={duplicate || undefined}>
        {children}
      </div>
    )
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      aria-hidden={duplicate || undefined}
      tabIndex={duplicate ? -1 : undefined}
      className={`${className} transition-opacity hover:opacity-80`}
    >
      {children}
    </a>
  )
}
