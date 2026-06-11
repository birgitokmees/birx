import { Globe, Heart, Compass, Target, Rocket, Quote } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getDictionary } from '../i18n'
import { SectionHeading } from './ui/SectionHeading'

export function StorySection() {
  const { lang } = useLanguage()
  const story = getDictionary(lang).home.story

  return (
    <section className="mb-8">
      <SectionHeading title={story.title} />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-6">
          <p className="text-base sm:text-lg text-warm-100 leading-relaxed">{story.lead}</p>

          <blockquote className="glass-panel p-5 border-l-2 border-l-accent/60 relative">
            <Quote
              className="absolute top-4 right-4 w-5 h-5 text-accent/20"
              aria-hidden="true"
            />
            <p className="text-sm text-accent-soft/90 leading-relaxed italic pr-6">{story.quote}</p>
          </blockquote>

          <article className="glass-panel p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15 border border-accent/25">
                <Globe className="w-4 h-4 text-accent" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-semibold text-warm-50">{story.worldview.title}</h3>
            </div>
            <p className="text-sm text-warm-400 leading-relaxed">{story.worldview.text}</p>
          </article>

          <article className="glass-panel p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15 border border-accent/25">
                <Rocket className="w-4 h-4 text-accent" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-semibold text-warm-50">{story.ambition.title}</h3>
            </div>
            <div className="space-y-3">
              {story.ambition.paragraphs.map((p) => (
                <p key={p.slice(0, 28)} className="text-sm text-warm-400 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </article>
        </div>

        <div className="space-y-6">
          <article className="glass-panel p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15 border border-accent/25">
                <Heart className="w-4 h-4 text-accent" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-semibold text-warm-50">{story.values.title}</h3>
            </div>
            <ul className="space-y-3">
              {story.values.items.map((item) => (
                <li key={item.label} className="flex gap-3">
                  <span className="chip chip-accent text-[10px] shrink-0 h-fit mt-0.5">
                    {item.label}
                  </span>
                  <p className="text-sm text-warm-400 leading-relaxed">{item.text}</p>
                </li>
              ))}
            </ul>
          </article>

          <article className="glass-panel p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15 border border-accent/25">
                <Compass className="w-4 h-4 text-accent" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-semibold text-warm-50">{story.principles.title}</h3>
            </div>
            <ol className="space-y-2.5">
              {story.principles.items.map((item, i) => (
                <li key={item.slice(0, 24)} className="flex gap-3 text-sm text-warm-400 leading-relaxed">
                  <span className="text-accent/80 font-mono text-xs shrink-0 pt-0.5">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </article>

          <article className="glass-panel p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15 border border-accent/25">
                <Target className="w-4 h-4 text-accent" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-semibold text-warm-50">{story.howIHelp.title}</h3>
            </div>
            <p className="text-sm text-warm-500 mb-4 leading-relaxed">{story.howIHelp.intro}</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {story.howIHelp.items.map((item) => (
                <li
                  key={item.title}
                  className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3"
                >
                  <p className="text-sm font-medium text-warm-100">{item.title}</p>
                  <p className="text-xs text-warm-500 mt-1 leading-relaxed">{item.desc}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}
