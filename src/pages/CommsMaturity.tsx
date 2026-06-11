import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { PageHeader } from '../components/PageHeader'
import { ToolContextBanner } from '../components/ToolContextBanner'
import { ProgressBar } from '../components/ProgressBar'
import { getDictionary } from '../i18n'
import {
  commsMaturityQuestions,
  getMaturityLevel,
} from '../data/tools/commsMaturity'

export function CommsMaturity() {
  const { tx, loc, lang } = useLanguage()
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)

  const current = commsMaturityQuestions[step]
  const scale = getDictionary(lang).tools.commsMaturity.scale

  const avgScore =
    Object.values(answers).length > 0
      ? Object.values(answers).reduce((a, b) => a + b, 0) / Object.values(answers).length
      : 0

  const result = done ? getMaturityLevel(avgScore, lang) : null

  const handleAnswer = (value: number) => {
    const next = { ...answers, [current.id]: value }
    setAnswers(next)
    if (step < commsMaturityQuestions.length - 1) {
      setStep(step + 1)
    } else {
      setDone(true)
    }
  }

  const reset = () => {
    setAnswers({})
    setStep(0)
    setDone(false)
  }

  const categoryLabels: Record<string, 'tools.commsMaturity.categories.leadership' | 'tools.commsMaturity.categories.channels' | 'tools.commsMaturity.categories.change' | 'tools.commsMaturity.categories.feedback' | 'tools.commsMaturity.categories.governance'> = {
    leadership: 'tools.commsMaturity.categories.leadership',
    channels: 'tools.commsMaturity.categories.channels',
    change: 'tools.commsMaturity.categories.change',
    feedback: 'tools.commsMaturity.categories.feedback',
    governance: 'tools.commsMaturity.categories.governance',
  }

  const questionLabel = `${tx('common.question')} ${step + 1} ${tx('common.of')} ${commsMaturityQuestions.length}`

  return (
    <div className="max-w-2xl">
      <PageHeader
        title={tx('tools.commsMaturity.pageTitle')}
        subtitle={tx('tools.commsMaturity.pageSubtitle')}
      />

      <ToolContextBanner
        why={tx('tools.commsMaturity.why')}
        context={tx('tools.commsMaturity.context')}
      />

      {!done ? (
        <div className="glass-panel p-6 sm:p-7">
          <ProgressBar
            value={step}
            max={commsMaturityQuestions.length}
            label={questionLabel}
          />

          <span className="inline-block mt-4 chip text-[10px] uppercase tracking-wider">
            {tx(categoryLabels[current.category])}
          </span>

          <p className="text-warm-50 mt-3 mb-4 text-sm leading-relaxed">
            {loc({ et: current.et, en: current.en })}
          </p>

          <div className="grid grid-cols-5 gap-2">
            {scale.map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => handleAnswer(i + 1)}
                className="option-btn flex flex-col items-center gap-1 px-2 py-3 text-xs"
              >
                <span className="text-accent font-semibold text-sm">{i + 1}</span>
                {label}
              </button>
            ))}
          </div>

          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="mt-4 text-sm text-warm-500 hover:text-warm-100 transition-colors"
            >
              {tx('common.back')}
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="glass-panel p-6 sm:p-7 text-center">
            <p className="text-sm text-warm-400 mb-2">
              {tx('tools.commsMaturity.maturityLevel')}
            </p>
            <p className="text-5xl font-semibold text-accent">
              {result!.level}
            </p>
            <p className="text-lg font-medium text-warm-50 mt-2">{result!.name}</p>
            <p className="text-sm text-warm-100 mt-3 leading-relaxed">
              {result!.description}
            </p>
          </div>

          <div className="flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map((l) => (
              <div
                key={l}
                className={`w-8 h-2 rounded-full ${
                  l <= result!.level ? 'bg-accent' : 'bg-panel-hover'
                }`}
              />
            ))}
          </div>

          <div className="glass-panel p-6 sm:p-7">
            <h3 className="text-sm font-semibold text-warm-50 mb-3">
              {tx('common.nextSteps')}
            </h3>
            <ol className="space-y-2">
              {result!.nextSteps.map((s, i) => (
                <li key={s.et} className="text-sm text-warm-100 flex gap-2">
                  <span className="text-accent font-medium shrink-0">
                    {i + 1}.
                  </span>
                  {loc(s)}
                </li>
              ))}
            </ol>
          </div>

          <p className="text-xs text-warm-500 text-center">
            {tx('tools.commsMaturity.avgScore')}: {avgScore.toFixed(1)} / 5
          </p>

          <button
            type="button"
            onClick={reset}
            className="flex items-center gap-2 mx-auto text-sm text-warm-400 hover:text-warm-100 transition-colors"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            {tx('common.startOver')}
          </button>
        </div>
      )}
    </div>
  )
}
