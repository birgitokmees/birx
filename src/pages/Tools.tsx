import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  HeartPulse,
  MessageSquare,
  Users,
  ArrowRight,
  Search,
  Target,
  Handshake,
  BarChart3,
  Mail,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getDictionary } from '../i18n'
import { PageHeader } from '../components/PageHeader'
import { SectionHeading } from '../components/ui/SectionHeading'
import { contact } from '../data/profile'
import { AiSection } from '../components/AiSection'

const approachIcons = [Search, Target, Handshake, BarChart3]

export function Tools() {
  const { tx, lang } = useLanguage()
  const location = useLocation()
  const dict = getDictionary(lang).tools

  useEffect(() => {
    const id = location.hash.replace('#', '')
    if (!id) return
    const el = document.getElementById(id)
    if (!el) return
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [location.hash])

  const tools = [
    {
      to: 'tools/employer-brand',
      icon: HeartPulse,
      title: tx('tools.employerBrand.title'),
      desc: tx('tools.employerBrand.desc'),
      why: tx('tools.employerBrand.why'),
      time: tx('tools.employerBrand.time'),
    },
    {
      to: 'tools/comms-maturity',
      icon: MessageSquare,
      title: tx('tools.commsMaturity.title'),
      desc: tx('tools.commsMaturity.desc'),
      why: tx('tools.commsMaturity.why'),
      time: tx('tools.commsMaturity.time'),
    },
    {
      to: 'tools/ambassador',
      icon: Users,
      title: tx('tools.ambassador.title'),
      desc: tx('tools.ambassador.desc'),
      why: tx('tools.ambassador.why'),
      time: tx('tools.ambassador.time'),
    },
  ]

  const { approach: approachData, whyTools, philosophy } = dict

  return (
    <div>
      <PageHeader
        title={tx('tools.title')}
        subtitle={tx('tools.subtitle')}
        eyebrow={tx('nav.howIWork')}
      />

      <p className="text-base text-warm-400 mb-10 leading-relaxed max-w-2xl">{tx('tools.intro')}</p>

      <section className="mb-12">
        <SectionHeading title={philosophy.title} />
        <div className="glass-panel p-6 space-y-4">
          {philosophy.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="text-sm text-warm-400 leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <SectionHeading title={approachData.title} />
        <div className="grid gap-4 sm:grid-cols-2">
          {approachData.steps.map((step, i) => {
            const Icon = approachIcons[i] ?? Search
            return (
              <div key={step.title} className="glass-panel p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 border border-accent/25">
                    <Icon className="w-4 h-4 text-accent" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-warm-50">{step.title}</p>
                    <p className="text-sm text-warm-500 mt-2 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <AiSection />

      <section className="mb-12">
        <SectionHeading title={whyTools.title} />
        <p className="text-sm text-warm-400 mb-5 max-w-2xl leading-relaxed">{whyTools.intro}</p>
        <div className="space-y-3">
          {whyTools.reasons.map((reason) => (
            <div key={reason.title} className="glass-panel px-5 py-4">
              <p className="text-sm font-medium text-warm-100">{reason.title}</p>
              <p className="text-sm text-warm-500 mt-1 leading-relaxed">{reason.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <SectionHeading title={tx('tools.tryYourself')} />
        <div className="space-y-4">
          {tools.map((tool) => (
            <Link
              key={tool.to}
              to={tool.to}
              className="glass-panel-interactive flex items-start gap-5 p-6 group"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 border border-accent/25 shrink-0 group-hover:bg-accent/25 transition-colors">
                <tool.icon className="w-5 h-5 text-accent" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-base font-semibold text-warm-50 group-hover:text-accent-soft transition-colors">
                    {tool.title}
                  </p>
                  <span className="chip text-[10px] shrink-0">{tool.time}</span>
                </div>
                <p className="text-sm text-accent-soft/80 mt-2 leading-relaxed">{tool.why}</p>
                <p className="text-sm text-warm-500 mt-2 leading-relaxed">{tool.desc}</p>
              </div>
              <ArrowRight
                className="w-5 h-5 text-warm-600 group-hover:text-accent group-hover:translate-x-0.5 shrink-0 mt-1 transition-all motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>

      <section className="glass-panel p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border border-accent/25">
        <div>
          <p className="text-base font-semibold text-warm-50">{tx('tools.contactCta.title')}</p>
          <p className="text-sm text-warm-500 mt-2 max-w-xl leading-relaxed">
            {tx('tools.contactCta.desc')}
          </p>
        </div>
        <a
          href={`mailto:${contact.email}`}
          className="btn-primary inline-flex items-center justify-center gap-2 shrink-0"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          {tx('tools.contactCta.button')}
        </a>
      </section>
    </div>
  )
}
