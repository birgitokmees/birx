import { useState, useEffect, useCallback } from 'react'
import { useLocation } from 'react-router-dom'
import { ExternalLink, X, ZoomIn } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { SectionHeading } from './ui/SectionHeading'
import {
  mediaPhotos,
  mediaLinks,
  categoryLabels,
  type MediaCategory,
  type MediaItem,
} from '../data/media'
import { assetUrl } from '../lib/assetUrl'

type Props = {
  showPhotos?: boolean
  showLinks?: boolean
  compact?: boolean
  limit?: number
}

export function MediaGallery({
  showPhotos = true,
  showLinks = true,
  compact = false,
  limit,
}: Props) {
  const { loc, tx } = useLanguage()
  const location = useLocation()
  const [lightbox, setLightbox] = useState<MediaItem | null>(null)

  const photos = limit ? mediaPhotos.slice(0, limit) : mediaPhotos
  const links = limit ? mediaLinks.slice(0, limit) : mediaLinks

  const closeLightbox = useCallback(() => setLightbox(null), [])

  useEffect(() => {
    const id = location.hash.replace('#', '')
    if (!id) return
    const el = document.getElementById(`media-${id}`)
    if (!el) return

    let timer: ReturnType<typeof setTimeout>
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      el.classList.add('ring-2', 'ring-accent/50')
      timer = setTimeout(() => {
        el.classList.remove('ring-2', 'ring-accent/50')
      }, 2500)
    })

    return () => {
      clearTimeout(timer)
      el.classList.remove('ring-2', 'ring-accent/50')
    }
  }, [location.hash])

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox, closeLightbox])

  return (
    <>
      {showPhotos && photos.length > 0 && (
        <section className={compact ? '' : 'mb-8'}>
          {!compact && <SectionHeading title={tx('media.photos')} />}
          <div
            className={`grid gap-3 ${
              compact
                ? 'grid-cols-2 sm:grid-cols-4'
                : 'grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {photos.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightbox(item)}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/[0.08] bg-panel/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <img
                  src={assetUrl(item.image!)}
                  alt={loc(item.alt)}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-xs font-medium text-warm-50 text-left drop-shadow-lg">
                    {loc(item.title)}
                  </p>
                </div>
                <ZoomIn
                  className="absolute top-3 right-3 w-4 h-4 text-white/70 opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </section>
      )}

      {showLinks && links.length > 0 && (
        <section>
          {!compact && <SectionHeading title={tx('media.publicWork')} />}
          <div className={`grid gap-3 ${compact ? '' : 'sm:grid-cols-2'}`}>
            {links.map((item) => (
              <MediaLinkCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      {lightbox && lightbox.image && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/90 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={loc(lightbox.title)}
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-3xl w-full max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute -top-12 right-0 btn-secondary !p-2"
              aria-label={tx('media.close')}
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={assetUrl(lightbox.image)}
              alt={loc(lightbox.alt)}
              className="w-full max-h-[70vh] object-contain rounded-2xl ring-1 ring-white/10"
            />
            <div className="mt-4 glass-panel p-5">
              <p className="text-sm font-semibold text-warm-50">{loc(lightbox.title)}</p>
              <p className="text-sm text-warm-400 mt-2 leading-relaxed">{loc(lightbox.caption)}</p>
              {lightbox.year && (
                <p className="text-xs text-accent/80 mt-2 font-medium">{lightbox.year}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function MediaLinkCard({ item }: { item: MediaItem }) {
  const { loc } = useLanguage()

  return (
    <a
      id={`media-${item.id}`}
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-panel-interactive flex gap-3 p-5 group scroll-mt-24 rounded-2xl transition-shadow motion-reduce:transition-none"
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold text-warm-50 group-hover:text-accent-soft transition-colors">
            {loc(item.title)}
          </p>
          {item.year && (
            <span className="text-xs text-warm-500 shrink-0 tabular-nums">{item.year}</span>
          )}
        </div>
        {item.source && (
          <p className="text-xs text-accent/90 mt-1 font-medium">{loc(item.source)}</p>
        )}
        <p className="text-sm text-warm-500 mt-2 leading-relaxed line-clamp-2">
          {loc(item.caption)}
        </p>
        <div className="mt-3">
          <CategoryBadge category={item.category} />
        </div>
      </div>
      <ExternalLink
        className="w-4 h-4 text-warm-600 group-hover:text-accent shrink-0 mt-1 transition-colors"
        aria-hidden="true"
      />
    </a>
  )
}

function CategoryBadge({ category }: { category: MediaCategory }) {
  const { loc } = useLanguage()
  const colors: Record<MediaCategory, string> = {
    personal: 'border-honey/30 bg-honey/10 text-honey',
    work: 'border-accent/30 bg-accent/10 text-accent-soft',
    volunteer: 'border-sage/30 bg-sage/15 text-sage-soft',
    learning: 'border-sky/30 bg-sky/10 text-sky',
  }
  return (
    <span className={`chip text-[10px] uppercase tracking-wider ${colors[category]}`}>
      {loc(categoryLabels[category])}
    </span>
  )
}
