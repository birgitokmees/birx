import { Link } from 'react-router-dom'
import { ExternalLink, ArrowRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { EntityLink } from './EntityLink'
import type { Project } from '../data/profile'

type ProjectCardProps = {
  project: Project
  variant?: 'grid' | 'list'
}

export function ProjectCard({ project, variant = 'grid' }: ProjectCardProps) {
  const { loc, tx } = useLanguage()
  const title = loc({ et: project.title, en: project.titleEn })
  const description = loc({ et: project.description, en: project.descriptionEn })

  const titleNode = project.url ? (
    <EntityLink href={project.url} className="font-medium text-warm-50 hover:text-accent-soft" showIcon>
      {title}
    </EntityLink>
  ) : (
    <span className="font-medium text-warm-50">{title}</span>
  )

  const orgNode = (
    <EntityLink href={project.orgUrl} className="text-xs font-medium">
      {project.org}
    </EntityLink>
  )

  if (variant === 'list') {
    return (
      <div className="border-b border-warm-50/8 pb-4 last:border-0 last:pb-0">
        <p className="text-sm">
          {titleNode}
          <span className="text-warm-500 font-normal"> — </span>
          {orgNode}
        </p>
        <p className="text-sm text-warm-400 mt-1 leading-relaxed">{description}</p>
        <div className="flex flex-wrap items-center gap-2 mt-2">
          {project.tags.map((tag) => (
            <span key={tag} className="text-xs text-warm-500 bg-panel-hover px-2 py-0.5 rounded">
              {tag}
            </span>
          ))}
          {project.mediaId && (
            <Link
              to={`media#${project.mediaId}`}
              className="text-xs text-accent hover:text-accent-hover inline-flex items-center gap-1 transition-colors"
            >
              {tx('common.viewReference')}
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    )
  }

  return (
    <article className="glass-panel-interactive p-5 group h-full flex flex-col">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm">{titleNode}</p>
        {project.url && (
          <ExternalLink
            className="w-4 h-4 text-warm-600 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity motion-reduce:opacity-100"
            aria-hidden="true"
          />
        )}
      </div>
      <p className="text-xs mt-1">{orgNode}</p>
      <p className="text-sm text-warm-400 mt-3 leading-relaxed flex-1">{description}</p>
      {project.mediaId && (
        <Link
          to={`media#${project.mediaId}`}
          className="text-xs text-accent/80 hover:text-accent-hover inline-flex items-center gap-1 mt-3 transition-colors"
        >
          {tx('common.viewReference')}
          <ArrowRight className="w-3 h-3" aria-hidden="true" />
        </Link>
      )}
    </article>
  )
}
