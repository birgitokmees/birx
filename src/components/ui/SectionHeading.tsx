import type { LucideIcon } from 'lucide-react'

type Props = {
  title: string
  icon?: LucideIcon
  action?: React.ReactNode
  label?: string
}

export function SectionHeading({ title, icon: Icon, action, label }: Props) {
  return (
    <div className="flex items-end justify-between gap-4 mb-4">
      <div>
        {label && <p className="section-label mb-1">{label}</p>}
        <h2 className="text-lg font-semibold tracking-tight text-warm-50 flex items-center gap-2.5">
          {Icon && (
            <span className="icon-box h-8 w-8 rounded-lg">
              <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
            </span>
          )}
          {title}
        </h2>
      </div>
      {action}
    </div>
  )
}
