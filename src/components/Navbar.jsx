import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { LogOut, Menu, Type, User, X } from 'lucide-react'
import { CyberLogo } from './CyberLogo'
import { useAuth } from '../context/AuthContext'

const NAV_LINKS = [
  { to: '/dashboard', label: 'Home' },
  { to: '/frauds', label: 'Digital Frauds' },
  { to: '/safety-tips', label: 'Safety Tips' },
  { to: '/learn', label: 'Learn' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/report-help', label: 'Report Help' },
  { to: '/about', label: 'About' },
]

const TEXT_SIZES = [
  { key: 'normal', label: 'A', title: 'Normal text size' },
  { key: 'large', label: 'A+', title: 'Large text size' },
  { key: 'xlarge', label: 'A++', title: 'Extra large text size' },
]

export function Navbar() {
  const { user, logout, textSize, setTextSize } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLogout = () => {
    logout()
    setMobileOpen(false)
    navigate('/login', { replace: true })
  }

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-500/20 bg-obsidian/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <NavLink
          to="/dashboard"
          className="rounded-xl focus-visible:outline-cyan-400"
          aria-label="CyberShield Home"
        >
          <CyberLogo size="sm" />
        </NavLink>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-cyan-400/15 text-cyan-300 border border-cyan-400/35 shadow-glow-cyan'
                    : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Utilities */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Text Size Switcher */}
          <div
            className="flex items-center rounded-lg border border-slate-700/70 bg-navy-900/70 p-0.5"
            role="group"
            aria-label="Adjust text size"
          >
            <span className="px-2 text-slate-400" aria-hidden="true">
              <Type className="h-3.5 w-3.5" />
            </span>
            {TEXT_SIZES.map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => setTextSize(option.key)}
                title={option.title}
                aria-label={option.title}
                aria-pressed={textSize === option.key}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors ${
                  textSize === option.key
                    ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-400/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          {/* User Pill */}
          <div className="flex items-center gap-2 rounded-lg border border-slate-700/60 bg-navy-900/60 px-3 py-1.5 text-xs text-slate-200">
            <User className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            <span className="max-w-[110px] truncate font-medium">{user?.username}</span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/35 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-200 hover:bg-rose-500/20 hover:border-rose-400/60 transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Logout
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center rounded-lg border border-cyan-500/30 bg-navy-900/80 p-2.5 text-cyan-300 hover:bg-navy-800 transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-cyan-500/20 bg-navy-950/95 backdrop-blur-xl px-4 pb-5 pt-3 space-y-3"
        >
          <div className="flex items-center justify-between rounded-xl border border-slate-700/60 bg-navy-900/70 px-3.5 py-2.5">
            <div className="flex items-center gap-2 text-sm text-slate-200">
              <User className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <span>
                Signed in as <strong className="text-white">{user?.username}</strong>
              </span>
            </div>
            <div className="flex items-center gap-1" role="group" aria-label="Adjust text size">
              {TEXT_SIZES.map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setTextSize(option.key)}
                  aria-label={option.title}
                  aria-pressed={textSize === option.key}
                  className={`px-2 py-1 text-xs font-semibold rounded-md ${
                    textSize === option.key
                      ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-400/40'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <nav aria-label="Mobile navigation" className="grid grid-cols-1 gap-1.5">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-cyan-400/15 text-cyan-300 border border-cyan-400/35'
                      : 'text-slate-200 hover:bg-white/5 border border-transparent'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 py-3 text-sm font-semibold text-rose-200 hover:bg-rose-500/25 transition-colors"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Logout
          </button>
        </div>
      )}
    </header>
  )
}
