import { NavLink } from 'react-router-dom'
import {
  Home,
  User,
  Wrench,
  HeartPulse,
  MessageSquare,
  Users,
  Image,
  ExternalLink,
  Mail,
  Phone,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { contact } from '../data/profile'
import { LanguageSwitcher } from './LanguageSwitcher'

const navClass = ({ isActive }: { isActive: boolean }) =>
  `nav-pill ${isActive ? 'nav-pill-active' : ''}`

export function Sidebar() {
  const { tx } = useLanguage()

  return (
    <aside className="hidden lg:flex w-[17.5rem] shrink-0 flex-col border-r border-white/[0.06] bg-ink/85 backdrop-blur-2xl">
      <div className="p-5 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-accent to-honey flex items-center justify-center text-sm font-bold text-ink shadow-lg shadow-accent/30">
            BO
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-warm-50 truncate">{contact.name}</p>
            <p className="text-[11px] text-warm-500 leading-snug line-clamp-2">
              {tx('brand.tagline')}
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-6 overflow-y-auto" aria-label={tx('nav.aria')}>
        <div>
          <p className="px-3 mb-2 section-label">{tx('nav.label')}</p>
          <div className="space-y-0.5">
            <NavLink to="." end className={navClass}>
              <Home className="w-4 h-4 shrink-0 opacity-80" aria-hidden="true" />
              {tx('nav.home')}
            </NavLink>
            <NavLink to="cv" className={navClass}>
              <User className="w-4 h-4 shrink-0 opacity-80" aria-hidden="true" />
              {tx('nav.cv')}
            </NavLink>
            <NavLink to="media" className={navClass}>
              <Image className="w-4 h-4 shrink-0 opacity-80" aria-hidden="true" />
              {tx('nav.media')}
            </NavLink>
          </div>
        </div>

        <div>
          <p className="px-3 mb-2 section-label">{tx('nav.howIWork')}</p>
          <div className="space-y-0.5">
            <NavLink to="tools" className={navClass}>
              <Wrench className="w-4 h-4 shrink-0 opacity-80" aria-hidden="true" />
              {tx('nav.allTools')}
            </NavLink>
            <NavLink to="tools/employer-brand" className={navClass}>
              <HeartPulse className="w-4 h-4 shrink-0 opacity-80" aria-hidden="true" />
              {tx('nav.employerBrand')}
            </NavLink>
            <NavLink to="tools/comms-maturity" className={navClass}>
              <MessageSquare className="w-4 h-4 shrink-0 opacity-80" aria-hidden="true" />
              {tx('nav.commsMaturity')}
            </NavLink>
            <NavLink to="tools/ambassador" className={navClass}>
              <Users className="w-4 h-4 shrink-0 opacity-80" aria-hidden="true" />
              {tx('nav.ambassador')}
            </NavLink>
          </div>
        </div>
      </nav>

      <div className="p-4 border-t border-white/[0.06] space-y-2">
        <LanguageSwitcher />
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="nav-pill">
          <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          LinkedIn
        </a>
        <a href={`mailto:${contact.email}`} className="nav-pill">
          <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="truncate text-xs">{contact.email}</span>
        </a>
        <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="nav-pill">
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="text-xs">{contact.phone}</span>
        </a>
      </div>
    </aside>
  )
}
