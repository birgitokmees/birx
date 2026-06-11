import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { PageHeader } from '../components/PageHeader'
import { ToolContextBanner } from '../components/ToolContextBanner'
import { getDictionary } from '../i18n'
import {
  generateAmbassadorBlueprint,
  type AmbassadorInput,
} from '../data/tools/ambassadorBuilder'

const SIZE_KEYS = ['20-50', '51-100', '101-250', '251-500'] as const
const GOAL_KEYS = ['recruitment', 'engagement', 'visibility', 'culture'] as const
const CHANNEL_KEYS = ['linkedin', 'events', 'internal', 'careers'] as const
const SUPPORT_KEYS = ['high', 'medium', 'low'] as const

export function AmbassadorBuilder() {
  const { tx, loc, lang } = useLanguage()
  const dict = getDictionary(lang).tools.ambassador

  const [input, setInput] = useState<AmbassadorInput>({
    companySize: '51-100',
    goal: 'recruitment',
    channels: ['linkedin', 'events'],
    hasEvp: false,
    leadershipSupport: 'medium',
  })
  const [generated, setGenerated] = useState(false)

  const blueprint = generated ? generateAmbassadorBlueprint(input) : null

  const toggleChannel = (ch: string) => {
    setInput((prev) => ({
      ...prev,
      channels: prev.channels.includes(ch)
        ? prev.channels.filter((c) => c !== ch)
        : [...prev.channels, ch],
    }))
  }

  const reset = () => setGenerated(false)

  return (
    <div className="max-w-2xl">
      <PageHeader
        title={tx('tools.ambassador.pageTitle')}
        subtitle={tx('tools.ambassador.pageSubtitle')}
      />

      <ToolContextBanner
        why={tx('tools.ambassador.why')}
        context={tx('tools.ambassador.context')}
      />

      {!generated ? (
        <div className="glass-panel p-6 sm:p-7 space-y-5">
          <Field label={tx('tools.ambassador.companySize')}>
            <div className="grid grid-cols-2 gap-2">
              {SIZE_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setInput({ ...input, companySize: key })}
                  className={optionClass(input.companySize === key)}
                >
                  {dict.sizes[key]}
                </button>
              ))}
            </div>
          </Field>

          <Field label={tx('tools.ambassador.primaryGoal')}>
            <div className="grid grid-cols-2 gap-2">
              {GOAL_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setInput({ ...input, goal: key })}
                  className={optionClass(input.goal === key)}
                >
                  {dict.goals[key]}
                </button>
              ))}
            </div>
          </Field>

          <Field label={tx('tools.ambassador.channels')}>
            <div className="flex flex-wrap gap-2">
              {CHANNEL_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleChannel(key)}
                  className={`option-btn px-3 py-2 ${
                    input.channels.includes(key) ? 'option-btn-active' : ''
                  }`}
                >
                  {dict.channelOptions[key]}
                </button>
              ))}
            </div>
          </Field>

          <Field label={tx('tools.ambassador.leadershipSupport')}>
            <div className="space-y-2">
              {SUPPORT_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setInput({ ...input, leadershipSupport: key })}
                  className={`option-btn w-full text-left px-3 py-2 ${
                    input.leadershipSupport === key ? 'option-btn-active' : ''
                  }`}
                >
                  {dict.support[key]}
                </button>
              ))}
            </div>
          </Field>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={input.hasEvp}
              onChange={(e) => setInput({ ...input, hasEvp: e.target.checked })}
              className="w-4 h-4 rounded border-warm-500 bg-panel-hover text-accent focus:ring-accent focus:ring-offset-panel"
            />
            <span className="text-sm text-warm-100">{tx('tools.ambassador.hasEvp')}</span>
          </label>

          <button
            type="button"
            onClick={() => setGenerated(true)}
            className="btn-primary w-full"
          >
            {tx('common.generate')}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {blueprint!.phases.map((phase) => (
            <div
              key={phase.title}
              className="glass-panel p-5"
            >
              <div className="flex items-baseline justify-between gap-2 mb-3">
                <h3 className="text-sm font-semibold text-warm-50">
                  {loc({ et: phase.title, en: phase.titleEn })}
                </h3>
                <span className="text-xs text-accent shrink-0">
                  {loc({ et: phase.duration, en: phase.durationEn })}
                </span>
              </div>
              <ul className="space-y-1.5">
                {phase.tasks.map((task) => (
                  <li key={task.et} className="text-sm text-warm-400 flex gap-2">
                    <span className="text-warm-600 shrink-0">–</span>
                    {loc(task)}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="glass-panel p-5">
            <h3 className="text-sm font-semibold text-warm-50 mb-3">KPI</h3>
            <ul className="space-y-1.5">
              {blueprint!.kpis.map((k) => (
                <li key={k.et} className="text-sm text-warm-400 flex gap-2">
                  <span className="text-accent shrink-0">•</span>
                  {loc(k)}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel p-5">
            <h3 className="text-sm font-semibold text-warm-50 mb-3">
              {tx('tools.ambassador.governance')}
            </h3>
            <ul className="space-y-1.5">
              {blueprint!.governance.map((g) => (
                <li key={g.et} className="text-sm text-warm-400 flex gap-2">
                  <span className="text-warm-600 shrink-0">–</span>
                  {loc(g)}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel p-5 border-red-500/20">
            <h3 className="text-sm font-semibold text-red-400 mb-3">
              {tx('tools.ambassador.risks')}
            </h3>
            <ul className="space-y-1.5">
              {blueprint!.risks.map((r) => (
                <li key={r.et} className="text-sm text-warm-400">
                  {loc(r)}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-warm-500 text-center leading-relaxed">
            {tx('tools.ambassador.footer')}
          </p>

          <button
            type="button"
            onClick={reset}
            className="flex items-center gap-2 mx-auto text-sm text-warm-400 hover:text-warm-100 transition-colors"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            {tx('common.changeInputs')}
          </button>
        </div>
      )}
    </div>
  )
}

function optionClass(active: boolean) {
  return `option-btn px-3 py-2 text-left ${active ? 'option-btn-active' : ''}`
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-warm-100 mb-2">
        {label}
      </label>
      {children}
    </div>
  )
}
