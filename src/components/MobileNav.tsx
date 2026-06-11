import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { contact } from '../data/profile'
import { LanguageSwitcher } from './LanguageSwitcher'

const links = [
  { to: '.', end: true, key: 'nav.home' as const },
  { to: 'cv', key: 'nav.cv' as const },
  { to: 'media', key: 'nav.media' as const },
  { to: 'tools', key: 'nav.howIWork' as const },
] as const

export function MobileNav() {
  const { tx } = useLanguage()
  const [open, setOpen] = useState(false)

  return (
    <div className="lg:hidden sticky top-0 z-40 -mx-4 sm:-mx-8 mb-6 px-4 sm:px-8 py-3 border-b border-white/[0.06] bg-ink/90 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-warm-50 truncate">{contact.name}</p>
          <p className="text-[10px] text-warm-500 truncate">{tx('brand.tagline')}</p>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitcher compact />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="btn-secondary !px-2.5 !py-2"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="mt-3 pt-3 border-t border-white/[0.06] grid grid-cols-2 gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={'end' in l ? l.end : undefined}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `nav-pill text-xs ${isActive ? 'nav-pill-active' : ''}`
              }
            >
              {tx(l.key)}
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  )
}
