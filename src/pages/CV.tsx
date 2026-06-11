import { useLanguage } from '../context/LanguageContext'
import {
  contact,
  summary,
  competencies,
  achievements,
  experience,
  projects,
  education,
  certifications,
  volunteer,
  languages,
  sports,
} from '../data/profile'
import { PageHeader } from '../components/PageHeader'
import { EntityLink } from '../components/EntityLink'
import { ProjectCard } from '../components/ProjectCard'

export function CV() {
  const { tx, loc } = useLanguage()

  return (
    <div>
      <PageHeader title={tx('cv.title')} subtitle={tx('cv.subtitle')} eyebrow={tx('nav.cv')} />

      <Section title={tx('cv.profile')}>
        <p className="text-sm text-warm-100 leading-relaxed">{loc(summary)}</p>
        <div className="flex flex-wrap gap-2 mt-5">
          <span className="chip">{contact.phone}</span>
          <a href={`mailto:${contact.email}`} className="chip hover:border-accent/30 transition-colors">
            {contact.email}
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="chip hover:border-accent/30 transition-colors"
          >
            LinkedIn
          </a>
          <span className="chip">{contact.location}</span>
        </div>
      </Section>

      <Section title={tx('cv.competencies')}>
        <div className="flex flex-wrap gap-2">
          {competencies.map((c) => (
            <span key={c.et} className="chip">
              {loc(c)}
            </span>
          ))}
        </div>
      </Section>

      <Section title={tx('cv.achievements')}>
        <ul className="space-y-2">
          {achievements.map((a) => (
            <li key={a.et} className="text-sm text-warm-100 flex gap-2">
              <span className="text-accent shrink-0">•</span>
              {a.url ? <EntityLink href={a.url}>{loc(a)}</EntityLink> : loc(a)}
            </li>
          ))}
        </ul>
      </Section>

      <Section title={tx('cv.experience')}>
        <div className="space-y-6">
          {experience.map((exp) => (
            <div key={`${exp.org}-${exp.role}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-warm-50">
                    <EntityLink href={exp.orgUrl} className="font-medium text-warm-50 hover:text-accent-hover">
                      {loc({ et: exp.org, en: exp.orgEn })}
                    </EntityLink>
                  </p>
                  <p className="text-sm text-accent">
                    {loc({ et: exp.role, en: exp.roleEn })}
                  </p>
                </div>
                <p className="text-xs text-warm-500">
                  {loc({ et: exp.period, en: exp.periodEn })}
                </p>
              </div>
              <ul className="mt-2 space-y-1.5">
                {exp.highlights.map((h) => (
                  <li key={h.et} className="text-sm text-warm-400 flex gap-2">
                    <span className="text-warm-600 shrink-0">–</span>
                    {loc(h)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title={tx('cv.projects')}>
        <div className="space-y-4">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} variant="list" />
          ))}
        </div>
      </Section>

      <Section title={tx('cv.education')}>
        <div className="space-y-3">
          {education.map((e) => (
            <div key={e.school}>
              <p className="text-sm font-medium text-warm-50">
                <EntityLink href={e.url} className="font-medium text-warm-50 hover:text-accent-hover">
                  {loc({ et: e.school, en: e.schoolEn })}
                </EntityLink>
              </p>
              <p className="text-sm text-warm-400">
                {loc({ et: e.degree, en: e.degreeEn })}
              </p>
              {e.detail && (
                <p className="text-xs text-warm-500">
                  {loc({ et: e.detail, en: e.detailEn })}
                </p>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section title={tx('cv.certifications')}>
        <ul className="space-y-1">
          {certifications.map((c) => (
            <li key={c.et} className="text-sm text-warm-100">
              {c.url ? <EntityLink href={c.url}>{loc(c)}</EntityLink> : loc(c)}
            </li>
          ))}
        </ul>
      </Section>

      <Section title={tx('cv.volunteer')}>
        <ul className="space-y-1">
          {volunteer.map((v) => (
            <li key={v.et} className="text-sm text-warm-100">
              {v.url ? <EntityLink href={v.url}>{loc(v)}</EntityLink> : loc(v)}
            </li>
          ))}
        </ul>
      </Section>

      <Section title={tx('cv.languages')}>
        <ul className="space-y-1">
          {languages.map((l) => (
            <li key={l.et} className="text-sm text-warm-100">
              {loc(l)}
            </li>
          ))}
        </ul>
      </Section>

      <Section title={tx('cv.sports')}>
        <p className="text-sm text-warm-100 leading-relaxed mb-4">{loc(sports.intro)}</p>
        <div className="flex flex-wrap gap-2 mb-3">
          {sports.disciplines.map((d) => (
            <span key={d.et} className="chip chip-accent text-sm">
              {loc(d)}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {sports.traits.map((t) => (
            <span key={t.et} className="chip">
              {loc(t)}
            </span>
          ))}
        </div>
      </Section>

      <p className="text-sm text-warm-500 mt-6">{tx('cv.references')}</p>
    </div>
  )
}

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="glass-panel p-6 sm:p-7 mb-5">
      <h2 className="text-base font-semibold tracking-tight text-warm-50 mb-4 pb-3 border-b border-white/[0.06]">
        {title}
      </h2>
      {children}
    </section>
  )
}
