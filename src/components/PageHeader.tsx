import type { ReactNode } from 'react'

type Props = {
  title: string
  subtitle?: string
  action?: ReactNode
  eyebrow?: string
}

export function PageHeader({ title, subtitle, action, eyebrow }: Props) {
  return (
    <header className="mb-10">
      {eyebrow && <p className="section-label mb-2">{eyebrow}</p>}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gradient">
            {title}
          </h1>
          {subtitle && (
            <p className="text-base text-warm-400 max-w-2xl leading-relaxed">{subtitle}</p>
          )}
        </div>
        {action}
      </div>
      <div className="divider-glow mt-6" />
    </header>
  )
}
