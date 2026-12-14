import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Gift,
  KeyRound,
  Link2Off,
  MailWarning,
  PhoneOff,
  QrCode,
  Search,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  UserX,
  X,
} from 'lucide-react'
import { FRAUD_CATEGORIES, FRAUDS_DATA } from '../data/fraudsData'

const ICON_MAP = {
  MailWarning,
  PhoneOff,
  Briefcase,
  Gift,
  QrCode,
  KeyRound,
  Link2Off,
  UserX,
  ShoppingBag,
}

export function FraudsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeFraud, setActiveFraud] = useState(null)

  const filteredFrauds = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return FRAUDS_DATA.filter((fraud) => {
      const matchesCategory =
        selectedCategory === 'All' || fraud.category === selectedCategory
      if (!matchesCategory) return false
      if (!query) return true

      return (
        fraud.title.toLowerCase().includes(query) ||
        fraud.shortExplanation.toLowerCase().includes(query) ||
        fraud.howItHappens.toLowerCase().includes(query) ||
        fraud.warningSigns.some((w) => w.toLowerCase().includes(query))
      )
    })
  }, [searchQuery, selectedCategory])

  useEffect(() => {
    if (!activeFraud) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveFraud(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeFraud])

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
          <ShieldAlert className="h-4 w-4" aria-hidden="true" />
          Digital Fraud Encyclopedia
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Types of Digital Frauds
        </h1>
        <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
          Learn how common online scams operate, spot early warning signs through fictional examples, and follow practical prevention steps. Select any card to read the complete breakdown.
        </p>

        {/* Search & Filter Controls */}
        <div className="pt-2 space-y-4">
          <div className="relative max-w-xl">
            <label htmlFor="fraud-search" className="sr-only">
              Search digital frauds
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="fraud-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search scams (e.g., UPI, OTP, phishing, job, shopping)..."
              className="w-full rounded-xl border border-slate-700 bg-navy-950/85 pl-11 pr-4 py-3 text-sm sm:text-base text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
            />
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter frauds by category"
          >
            {FRAUD_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isSelected}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                    isSelected
                      ? 'bg-cyan-400 text-navy-950 shadow-glow-cyan'
                      : 'border border-slate-700/80 bg-navy-900/70 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Results Count */}
      <div className="flex items-center justify-between text-sm text-slate-400 px-1">
        <span>
          Showing <strong className="text-white">{filteredFrauds.length}</strong> of{' '}
          {FRAUDS_DATA.length} fraud categories
        </span>
        {(searchQuery || selectedCategory !== 'All') && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('')
              setSelectedCategory('All')
            }}
            className="text-cyan-300 hover:text-cyan-200 font-medium underline underline-offset-4"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Fraud Cards Grid */}
      {filteredFrauds.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center space-y-3">
          <p className="text-lg font-semibold text-white">No matching fraud guides found.</p>
          <p className="text-sm text-slate-400">
            Try clearing your search term or selecting the &ldquo;All&rdquo; category filter.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredFrauds.map((fraud) => {
            const Icon = ICON_MAP[fraud.iconName] || ShieldAlert
            return (
              <button
                key={fraud.id}
                type="button"
                onClick={() => setActiveFraud(fraud)}
                className="text-left group glass-card glass-card-interactive rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-600/20 border border-cyan-400/35 text-cyan-300">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-slate-700 bg-navy-950/80 px-2.5 py-1 text-[11px] font-semibold text-cyan-300">
                      {fraud.category}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {fraud.title}
                    </h2>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {fraud.shortExplanation}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-amber-300/90 font-medium">
                    {fraud.warningSigns.length} warning signs
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-cyan-300 group-hover:text-cyan-200">
                    Read Full Guide
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      )}

      {/* Detailed Modal */}
      {activeFraud && (
        <FraudDetailModal
          fraud={activeFraud}
          onClose={() => setActiveFraud(null)}
        />
      )}
    </div>
  )
}

function FraudDetailModal({ fraud, onClose }) {
  const Icon = ICON_MAP[fraud.iconName] || ShieldAlert

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fraud-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl glass-panel p-6 sm:p-8 shadow-glow-blue"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-700/70">
          <div className="flex items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-600/20 border border-cyan-400/40 text-cyan-300">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-0.5 text-xs font-semibold text-cyan-300">
                  {fraud.category}
                </span>
                <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-0.5 text-xs font-semibold text-amber-300">
                  {fraud.riskLevel}
                </span>
              </div>
              <h2
                id="fraud-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-white"
              >
                {fraud.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close fraud details"
            className="rounded-xl border border-slate-700 bg-navy-900/80 p-2 text-slate-300 hover:border-cyan-400/50 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6 text-sm sm:text-base">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-1.5">
              Overview
            </h3>
            <p className="text-slate-200 leading-relaxed">{fraud.shortExplanation}</p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-1.5">
              How This Fraud Commonly Happens
            </h3>
            <p className="text-slate-300 leading-relaxed">{fraud.howItHappens}</p>
          </div>

          <div className="rounded-2xl border border-amber-400/25 bg-amber-500/10 p-5 space-y-3">
            <div className="flex items-center gap-2 text-amber-300 font-bold">
              <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <h3>Warning Signs to Watch For</h3>
            </div>
            <ul className="space-y-2 text-slate-200">
              {fraud.warningSigns.map((sign) => (
                <li key={sign} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-400 shrink-0" />
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-700/80 bg-navy-950/85 p-5 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Educational Scenario (Fictional Example)
            </h3>
            <p className="text-slate-200 leading-relaxed">{fraud.fictionalExample}</p>
          </div>

          <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-5 space-y-3">
            <div className="flex items-center gap-2 text-emerald-300 font-bold">
              <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              <h3>Prevention Tips</h3>
            </div>
            <ul className="space-y-2 text-slate-200">
              {fraud.preventionTips.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-emerald-400 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-bold text-navy-950 hover:bg-cyan-300 transition-colors"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  )
}
