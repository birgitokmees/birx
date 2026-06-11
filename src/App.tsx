import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import { LocaleGuard, LocaleRedirect } from './components/LocaleRedirect'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { CV } from './pages/CV'
import { Tools } from './pages/Tools'
import { EmployerBrandCheck } from './pages/EmployerBrandCheck'
import { CommsMaturity } from './pages/CommsMaturity'
import { AmbassadorBuilder } from './pages/AmbassadorBuilder'
import { Media } from './pages/Media'
import { DEFAULT_LANG } from './i18n'

function LocaleShell() {
  return (
    <LocaleGuard>
      <LanguageProvider>
        <Layout />
      </LanguageProvider>
    </LocaleGuard>
  )
}

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  return (
    <BrowserRouter basename={basename || undefined}>
      <Routes>
        <Route path="/" element={<LocaleRedirect />} />
        <Route path="/cv" element={<Navigate to={`/${DEFAULT_LANG}/cv`} replace />} />
        <Route path="/tools" element={<Navigate to={`/${DEFAULT_LANG}/tools`} replace />} />
        <Route path="/tools/employer-brand" element={<Navigate to={`/${DEFAULT_LANG}/tools/employer-brand`} replace />} />
        <Route path="/tools/comms-maturity" element={<Navigate to={`/${DEFAULT_LANG}/tools/comms-maturity`} replace />} />
        <Route path="/tools/ambassador" element={<Navigate to={`/${DEFAULT_LANG}/tools/ambassador`} replace />} />
        <Route path="/media" element={<Navigate to={`/${DEFAULT_LANG}/media`} replace />} />
        <Route path="/:lang" element={<LocaleShell />}>
          <Route index element={<Home />} />
          <Route path="cv" element={<CV />} />
          <Route path="media" element={<Media />} />
          <Route path="tools" element={<Tools />} />
          <Route path="tools/employer-brand" element={<EmployerBrandCheck />} />
          <Route path="tools/comms-maturity" element={<CommsMaturity />} />
          <Route path="tools/ambassador" element={<AmbassadorBuilder />} />
        </Route>
        <Route path="*" element={<LocaleRedirect />} />
      </Routes>
    </BrowserRouter>
  )
}
