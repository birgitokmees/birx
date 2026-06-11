import type { ReactNode } from 'react'
import { ExternalLink } from 'lucide-react'

type EntityLinkProps = {
  href?: string
  children: ReactNode
  className?: string
  showIcon?: boolean
}

export function EntityLink({ href, children, className = '', showIcon = false }: EntityLinkProps) {
  if (!href) {
    return <span className={className}>{children}</span>
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1 text-link ${className}`}
    >
      {children}
      {showIcon && <ExternalLink className="w-3 h-3 shrink-0 opacity-70" aria-hidden="true" />}
    </a>
  )
}
