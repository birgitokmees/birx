import { Navigate, useLocation, useParams } from 'react-router-dom'
import { detectPreferredLang, isLang } from '../i18n'

/** Redirects `/` and unknown paths without locale prefix to `/{lang}/...` */
export function LocaleRedirect() {
  const location = useLocation()
  const preferred = detectPreferredLang()

  const segments = location.pathname.split('/').filter(Boolean)
  const first = segments[0]

  if (isLang(first)) {
    return <Navigate to={location.pathname} replace />
  }

  const suffix = segments.length > 0 ? `/${segments.join('/')}` : ''
  return <Navigate to={`/${preferred}${suffix}`} replace />
}

export function LocaleGuard({ children }: { children: React.ReactNode }) {
  const { lang } = useParams<{ lang: string }>()
  const location = useLocation()

  if (!isLang(lang)) {
    const preferred = detectPreferredLang()
    const suffix = location.pathname.replace(/^\/[^/]*/, '') || ''
    return <Navigate to={`/${preferred}${suffix}`} replace />
  }

  return children
}
