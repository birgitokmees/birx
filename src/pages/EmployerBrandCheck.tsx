import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { PageHeader } from '../components/PageHeader'
import { ToolContextBanner } from '../components/ToolContextBanner'
import { ProgressBar } from '../components/ProgressBar'
import {
  employerBrandQuestions,
  getEmployerBrandResult,
} from '../data/tools/employerBrand'

export function EmployerBrandCheck() {
  const { tx, loc, lang } = useLanguage()
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)

  const current = employerBrandQuestions[step]
  const totalScore = Object.values(answers).reduce((a, b) => a + b, 0)
  const maxScore = employerBrandQuestions.length * 3
  const result = done ? getEmployerBrandResult(totalScore, lang) : null

  const handleAnswer = (value: number) => {
    const next = { ...answers, [current.id]: value }
    setAnswers(next)
    if (step < employerBrandQuestions.length - 1) {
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

  const questionLabel = `${tx('common.question')} ${step + 1} ${tx('common.of')} ${employerBrandQuestions.length}`

  return (
    <div className="max-w-2xl">
      <PageHeader
        title={tx('tools.employerBrand.pageTitle')}
        subtitle={tx('tools.employerBrand.pageSubtitle')}
      />

      <ToolContextBanner
        why={tx('tools.employerBrand.why')}
        context={tx('tools.employerBrand.context')}
      />

      {!done ? (
        <div className="glass-panel p-6 sm:p-7">
          <ProgressBar
            value={step}
            max={employerBrandQuestions.length}
            label={questionLabel}
          />

          <p className="text-warm-50 mt-6 mb-4 text-sm leading-relaxed">
            {loc({ et: current.et, en: current.en })}
          </p>

          <div className="space-y-2">
            {current.options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleAnswer(opt.value)}
                className="option-btn w-full text-left px-4 py-3"
              >
                {loc(opt)}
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
            <p className="text-6xl font-semibold tracking-tight text-gradient">{result!.pct}</p>
            <p className="text-sm text-warm-400 mt-1">/ 100</p>
            <span
              className={`inline-block mt-3 text-sm px-3 py-1 rounded-full ${result!.bg} ${result!.color}`}
            >
              {result!.level}
            </span>
            <p className="text-sm text-warm-100 mt-4 leading-relaxed">
              {result!.summary}
            </p>
          </div>

          <div className="glass-panel p-6 sm:p-7">
            <h3 className="text-sm font-semibold text-warm-50 mb-3">
              {tx('common.priorities')}
            </h3>
            <ol className="space-y-2">
              {result!.priorities.map((p, i) => (
                <li key={p} className="text-sm text-warm-100 flex gap-2">
                  <span className="text-accent font-medium shrink-0">
                    {i + 1}.
                  </span>
                  {p}
                </li>
              ))}
            </ol>
          </div>

          <p className="text-xs text-warm-500 text-center">
            {tx('common.score')}: {totalScore} / {maxScore} {tx('common.points')}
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
