import { Trophy } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { sports } from '../data/profile'
import { SectionHeading } from './ui/SectionHeading'

export function SportsSection({ showTitle = true }: { showTitle?: boolean }) {
  const { tx, loc } = useLanguage()

  return (
    <section>
      {showTitle && <SectionHeading title={tx('home.sports')} icon={Trophy} />}
      <div className="glass-panel p-6 sm:p-7 relative overflow-hidden">
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-sage/15 blur-2xl" aria-hidden="true" />
        <p className="text-sm sm:text-base text-warm-100 leading-relaxed relative">
          {loc(sports.intro)}
        </p>

        <div className="mt-6 relative">
          <p className="section-label mb-3">{tx('home.disciplines')}</p>
          <div className="flex flex-wrap gap-2">
            {sports.disciplines.map((d) => (
              <span key={d.et} className="chip chip-accent text-sm">
                {loc(d)}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 relative">
          <p className="section-label mb-3">{tx('home.mindset')}</p>
          <div className="flex flex-wrap gap-2">
            {sports.traits.map((t) => (
              <span key={t.et} className="chip">
                {loc(t)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
