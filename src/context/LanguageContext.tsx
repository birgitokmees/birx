import {
  createContext,
  useContext,
  useEffect,
  type ReactNode,
} from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import {
  DEFAULT_LANG,
  isLang,
  localized,
  persistLang,
  translate,
  type Lang,
  type LocalizedText,
  type TranslationKey,
} from '../i18n'

type LanguageContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  /** UI string from translation dictionary */
  tx: (key: TranslationKey) => string
  /** Profile/content object with et/en fields */
  loc: (text: LocalizedText) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { lang: urlLang } = useParams<{ lang: string }>()
  const navigate = useNavigate()
  const location = useLocation()

  const lang: Lang = isLang(urlLang) ? urlLang : DEFAULT_LANG

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = translate(lang, 'meta.title')
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute('content', translate(lang, 'meta.description'))
    }
    persistLang(lang)
  }, [lang])

  const setLang = (newLang: Lang) => {
    if (newLang === lang) return
    const suffix = location.pathname.replace(/^\/(et|en)/, '') || ''
    navigate(`/${newLang}${suffix}`)
  }

  const tx = (key: TranslationKey) => translate(lang, key)
  const loc = (text: LocalizedText) => localized(text, lang)

  return (
    <LanguageContext.Provider value={{ lang, setLang, tx, loc }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
