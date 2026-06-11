import { useLanguage } from '../context/LanguageContext'
import { LANGS, type Lang } from '../i18n'

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, tx } = useLanguage()

  return (
    <div
      className={`flex gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-1 ${
        compact ? '' : 'mx-0'
      }`}
      role="group"
      aria-label={tx('lang.switch')}
    >
      {LANGS.map((code) => (
        <LangButton
          key={code}
          code={code}
          active={lang === code}
          onClick={() => setLang(code)}
          compact={compact}
        />
      ))}
    </div>
  )
}

function LangButton({
  code,
  active,
  onClick,
  compact,
}: {
  code: Lang
  active: boolean
  onClick: () => void
  compact: boolean
}) {
  const { tx } = useLanguage()
  const label = code === 'et' ? 'Eesti' : 'English'

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      className={`rounded-lg font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 ${
        compact ? 'px-2 py-1 text-[10px]' : 'flex-1 px-3 py-1.5 text-xs'
      } ${
        active
          ? 'bg-accent text-ink shadow-md shadow-accent/25'
          : 'text-warm-500 hover:text-warm-100 hover:bg-white/[0.05]'
      }`}
    >
      {tx(`lang.${code}`)}
    </button>
  )
}
