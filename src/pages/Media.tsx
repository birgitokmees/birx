import { useLanguage } from '../context/LanguageContext'
import { PageHeader } from '../components/PageHeader'
import { MediaGallery } from '../components/MediaGallery'

export function Media() {
  const { tx } = useLanguage()

  return (
    <div>
      <PageHeader
        title={tx('media.title')}
        subtitle={tx('media.subtitle')}
        eyebrow={tx('nav.media')}
      />

      <p className="text-base text-warm-400 mb-8 leading-relaxed max-w-2xl">{tx('media.intro')}</p>

      <MediaGallery />
    </div>
  )
}
