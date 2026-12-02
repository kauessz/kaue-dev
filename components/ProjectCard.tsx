import Link from 'next/link'

export type ProjectStatus = 'live' | 'mvp' | 'portfolio'

export interface ProjectCardProps {
  slug: string
  title: string
  description: string
  type: string
  stack: string[]
  url?: string
  status: ProjectStatus
  screenshotSrc?: string
  ctaLabel?: string
}

export const statusLabel: Record<ProjectStatus, string> = {
  live: 'Live',
  mvp: 'MVP',
  portfolio: 'Demo',
}

export default function ProjectCard({
  slug,
  title,
  description,
  type,
  stack,
  url,
  status,
  screenshotSrc,
  ctaLabel = 'view case →',
}: ProjectCardProps) {
  return (
    <Link href={`/work/${slug}`} className="project-card">
      <div className="project-card-thumb">
        {screenshotSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={screenshotSrc} alt={`${title} screenshot`} loading="lazy" />
        ) : (
          <span className="project-card-thumb-fallback" aria-hidden="true">
            {title}
          </span>
        )}
        {url && (
          <span className="external-link-icon" aria-label="Live product">
            live ↗
          </span>
        )}
      </div>

      <div>
        <div className="project-card-type">{type}</div>
        <h3 className="project-card-title" style={{ marginTop: '0.35rem' }}>
          {title}
        </h3>
      </div>

      <p className="project-card-desc">{description}</p>

      <div className="project-card-stack">
        {stack.slice(0, 5).map((item) => (
          <span key={item} className="stack-item">
            {item}
          </span>
        ))}
      </div>

      <div className="project-card-footer">
        <span className={`status-badge status-${status}`}>{statusLabel[status]}</span>
        <span
          style={{ fontSize: '0.8rem', color: 'var(--color-muted)', fontFamily: 'var(--font-mono)' }}
        >
          {ctaLabel}
        </span>
      </div>
    </Link>
  )
}
