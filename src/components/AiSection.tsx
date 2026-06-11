import {
  Bot,
  Zap,
  PenLine,
  Search,
  MessageSquare,
  Megaphone,
  RefreshCw,
  BarChart3,
  UserCheck,
  Link2,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getDictionary } from '../i18n'
import { SectionHeading } from './ui/SectionHeading'

const useCaseIcons = [PenLine, Search, MessageSquare, Megaphone, RefreshCw, BarChart3]

export function AiSection() {
  const { lang } = useLanguage()
  const ai = getDictionary(lang).tools.ai

  return (
    <section id="ai" className="mb-12 scroll-mt-24">
      <div className="inline-flex items-center gap-2 chip chip-accent w-fit mb-4">
        <Bot className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{ai.badge}</span>
      </div>

      <SectionHeading title={ai.title} />

      <p className="text-base text-warm-100 leading-relaxed max-w-3xl mb-6">{ai.lead}</p>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] mb-6">
        <article className="glass-panel p-6 border border-honey/20 bg-gradient-to-br from-honey/20 to-panel/80">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-honey/15 border border-honey/25">
              <Zap className="w-5 h-5 text-honey" aria-hidden="true" />
            </div>
            <h3 className="text-sm font-semibold text-warm-50">{ai.vibecoder.title}</h3>
          </div>
          <p className="text-sm text-warm-400 leading-relaxed">{ai.vibecoder.text}</p>
        </article>

        <article className="glass-panel p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 border border-accent/25">
              <UserCheck className="w-5 h-5 text-accent" aria-hidden="true" />
            </div>
            <h3 className="text-sm font-semibold text-warm-50">{ai.humanRole.title}</h3>
          </div>
          <ul className="space-y-2">
            {ai.humanRole.items.map((item) => (
              <li key={item.slice(0, 24)} className="flex gap-2.5 text-sm text-warm-400 leading-relaxed">
                <span className="text-accent shrink-0 mt-1">·</span>
                {item}
              </li>
            ))}
          </ul>
        </article>
      </div>

      <article className="glass-panel p-6">
        <h3 className="text-sm font-semibold text-warm-50 mb-2">{ai.accelerate.title}</h3>
        <p className="text-sm text-warm-500 mb-5 max-w-2xl leading-relaxed">{ai.accelerate.intro}</p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ai.accelerate.items.map((item, i) => {
            const Icon = useCaseIcons[i] ?? Bot
            return (
              <li
                key={item.title}
                className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 hover:border-accent/20 transition-colors motion-reduce:transition-none"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <Icon className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                  <p className="text-sm font-medium text-warm-100">{item.title}</p>
                </div>
                <p className="text-xs text-warm-500 leading-relaxed">{item.desc}</p>
              </li>
            )
          })}
        </ul>
      </article>

      <p className="text-sm text-warm-500 mt-5 max-w-3xl leading-relaxed flex gap-2">
        <Link2 className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
        {ai.proof}
      </p>
    </section>
  )
}
