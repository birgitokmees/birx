import { Link } from 'react-router-dom'
import {
  ArrowRight,
  HeartPulse,
  MessageSquare,
  Users,
  Award,
  Briefcase,
  Camera,
  ExternalLink,
  Sparkles,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { contact, tagline, achievements, frameworks, projects } from '../data/profile'
import { PageHeader } from '../components/PageHeader'
import { MediaGallery } from '../components/MediaGallery'
import { SportsSection } from '../components/SportsSection'
import { SectionHeading } from '../components/ui/SectionHeading'
import { StorySection } from '../components/StorySection'
import { ProjectCard } from '../components/ProjectCard'
import { EntityLink } from '../components/EntityLink'
import { assetUrl } from '../lib/assetUrl'

export function Home() {
  const { tx, loc } = useLanguage()

  const tools = [
    {
      to: 'tools/employer-brand',
      icon: HeartPulse,
      title: tx('home.toolEmployerBrand.title'),
      desc: tx('home.toolEmployerBrand.desc'),
    },
    {
      to: 'tools/comms-maturity',
      icon: MessageSquare,
      title: tx('home.toolComms.title'),
      desc: tx('home.toolComms.desc'),
    },
    {
      to: 'tools/ambassador',
      icon: Users,
      title: tx('home.toolAmbassador.title'),
      desc: tx('home.toolAmbassador.desc'),
    },
  ]

  return (
    <div>
      <PageHeader
        title={contact.name}
        subtitle={loc(tagline)}
        eyebrow={tx('nav.home')}
      />

      <section className="glass-panel overflow-hidden mb-8">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-0">
          <div className="relative p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 chip chip-accent w-fit mb-4">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{tx('home.heroBadge')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-warm-50 tracking-tight">
              {tx('home.greeting')}
            </h2>
            <p className="text-warm-100 leading-relaxed text-base sm:text-lg mt-4">
              {tx('home.intro')}
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link to="cv" className="btn-primary">
                {tx('home.viewCv')}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link to="tools" className="btn-secondary">
                {tx('home.tryTools')}
              </Link>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                {tx('home.viewLinkedIn')}
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="relative min-h-[280px] lg:min-h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-honey/10" />
            <img
              src={assetUrl('/media/stone-lookout.png')}
              alt={loc({
                et: 'Birgit Okmees — kommunikatsiooni ja tööandja brändingu ekspert',
                en: 'Birgit Okmees — communications and employer branding expert',
              })}
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent lg:bg-gradient-to-l lg:from-ink/60 lg:via-transparent" />
          </div>
        </div>
      </section>

      <StorySection />

      <section className="mb-8">
        <SportsSection />
      </section>

      <section className="mb-8">
        <SectionHeading title={tx('home.achievements')} icon={Award} />
        <ul className="space-y-3">
          {achievements.slice(0, 4).map((a, i) => (
            <li
              key={a.et}
              className="glass-panel-interactive flex gap-4 p-4 sm:p-5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-sm font-semibold text-accent-soft border border-accent/25">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="text-sm text-warm-100 leading-relaxed pt-0.5">
                {a.url ? (
                  <EntityLink href={a.url}>{loc(a)}</EntityLink>
                ) : (
                  loc(a)
                )}
              </p>
            </li>
          ))}
        </ul>
        <Link
          to="cv"
          className="inline-flex items-center gap-1.5 text-sm text-accent hover:text-accent-hover mt-4 transition-colors"
        >
          {tx('home.allAchievements')}
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </section>

      <section className="mb-8">
        <SectionHeading title={tx('home.projects')} icon={Briefcase} />
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.slice(0, 4).map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
        <Link
          to="cv"
          className="inline-flex items-center gap-1.5 text-sm text-accent hover:text-accent-hover mt-4 transition-colors"
        >
          {tx('home.allProjects')}
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </section>

      <section className="mb-8">
        <SectionHeading title={tx('home.frameworks')} />
        <div className="grid gap-4 lg:grid-cols-3">
          {frameworks.map((f, i) => (
            <article key={f.name} className="glass-panel p-5">
              <p className="text-[10px] font-semibold text-accent/80 uppercase tracking-widest mb-2">
                0{i + 1}
              </p>
              <p className="text-sm font-semibold text-warm-50">
                {loc({ et: f.name, en: f.nameEn })}
              </p>
              <p className="text-xs text-warm-500 mt-2 leading-relaxed">
                {loc({ et: f.description, en: f.descriptionEn })}
              </p>
              <ol className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                {f.steps.map((s, j) => (
                  <li key={s.et} className="text-xs text-warm-400 flex gap-2.5">
                    <span className="text-accent/80 font-mono shrink-0">{j + 1}</span>
                    {loc(s)}
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <SectionHeading
          title={tx('home.media')}
          icon={Camera}
          action={
            <Link
              to="media"
              className="text-sm text-accent hover:text-accent-hover transition-colors inline-flex items-center gap-1"
            >
              {tx('media.viewAll')}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          }
        />
        <MediaGallery showLinks={false} compact limit={4} />
      </section>

      <section className="mb-8">
        <SectionHeading title={tx('home.howIWork')} />
        <div className="glass-panel p-6">
          <p className="text-sm text-warm-400 leading-relaxed max-w-2xl">{tx('home.howIWorkIntro')}</p>
          <p className="text-sm text-warm-500 leading-relaxed max-w-2xl mt-3">{tx('home.aiTeaser.text')}</p>
          <Link
            to="tools"
            className="inline-flex items-center gap-1.5 text-sm text-accent hover:text-accent-hover mt-4 transition-colors"
          >
            {tx('home.howIWorkLink')}
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            to="tools#ai"
            className="inline-flex items-center gap-1.5 text-sm text-accent/80 hover:text-accent-hover mt-2 ml-0 block transition-colors"
          >
            {tx('home.aiTeaser.link')}
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section>
        <SectionHeading title={tx('home.practicalTools')} />
        <p className="text-sm text-warm-400 mb-5 max-w-2xl">{tx('home.toolsIntro')}</p>
        <div className="grid gap-4 sm:grid-cols-3">
          {tools.map((tool) => (
            <Link key={tool.to} to={tool.to} className="glass-panel-interactive p-5 group block">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 border border-accent/25 group-hover:bg-accent/25 transition-colors">
                <tool.icon className="w-5 h-5 text-accent" aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-warm-50 group-hover:text-accent-soft transition-colors">
                {tool.title}
              </p>
              <p className="text-xs text-warm-500 mt-2 leading-relaxed">{tool.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
