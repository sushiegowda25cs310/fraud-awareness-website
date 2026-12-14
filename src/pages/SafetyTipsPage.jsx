import { useState } from 'react'
import {
  CheckCircle2,
  GlobeLock,
  HeartHandshake,
  Lock,
  ShieldCheck,
  UserCheck,
  Wallet,
} from 'lucide-react'
import { GOLDEN_RULES, SAFETY_CATEGORIES } from '../data/safetyTipsData'

const CATEGORY_ICONS = {
  Wallet,
  Lock,
  GlobeLock,
  ShieldUser: UserCheck,
  HeartHandshake,
}

export function SafetyTipsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const visibleCategories =
    selectedCategory === 'all'
      ? SAFETY_CATEGORIES
      : SAFETY_CATEGORIES.filter((cat) => cat.id === selectedCategory)

  return (
    <div className="space-y-10">
      {/* Header */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          Online Safety Guidelines
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Online Safety Tips
        </h1>
        <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
          Simple, practical habits make the biggest difference in keeping your accounts, money, and personal identity secure online.
        </p>
      </section>

      {/* Highlighted: 5 Golden Rules of Cyber Safety */}
      <section
        aria-labelledby="golden-rules-title"
        className="relative overflow-hidden rounded-3xl border border-cyan-400/35 bg-gradient-to-br from-navy-900/95 via-navy-950/95 to-blue-950/70 p-6 sm:p-8 shadow-glow-cyan"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              Essential Takeaways
            </span>
            <h2
              id="golden-rules-title"
              className="font-display text-2xl sm:text-3xl font-bold text-white mt-1"
            >
              5 Golden Rules of Cyber Safety
            </h2>
          </div>
          <p className="text-sm text-slate-300 max-w-md">
            Memorize and share these five rules with friends, children, and elderly family members.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {GOLDEN_RULES.map((item) => (
            <div
              key={item.number}
              className="rounded-2xl border border-cyan-400/25 bg-navy-950/75 p-5 flex flex-col gap-2.5"
            >
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/15 border border-cyan-400/35 font-mono text-sm font-bold text-cyan-300">
                {item.number}
              </div>
              <h3 className="text-base font-bold text-white leading-snug">{item.rule}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Category Filter */}
      <section aria-labelledby="categorized-tips-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2
            id="categorized-tips-heading"
            className="font-display text-2xl font-bold text-white"
          >
            Safety Checklists by Topic
          </h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter safety topics">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              aria-pressed={selectedCategory === 'all'}
              className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-cyan-400 text-navy-950 shadow-glow-cyan'
                  : 'border border-slate-700 bg-navy-900/70 text-slate-300 hover:border-cyan-400/40 hover:text-white'
              }`}
            >
              All Topics
            </button>
            {SAFETY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                aria-pressed={selectedCategory === cat.id}
                className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-cyan-400 text-navy-950 shadow-glow-cyan'
                    : 'border border-slate-700 bg-navy-900/70 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Categorized Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.iconName] || ShieldCheck
            return (
              <article
                key={category.id}
                className="glass-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start gap-3.5">
                    <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-600/20 border border-cyan-400/35 text-cyan-300">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        {category.title}
                      </h3>
                      <p className="text-sm text-slate-400 mt-0.5">{category.subtitle}</p>
                    </div>
                  </div>

                  <ul className="space-y-3 pt-1">
                    {category.tips.map((tip) => (
                      <li
                        key={tip}
                        className="flex items-start gap-3 text-sm sm:text-base text-slate-200"
                      >
                        <CheckCircle2
                          className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-700/70 bg-navy-950/75 px-4 py-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  <strong className="text-cyan-300">Helpful Reminder:</strong> {category.extraNote}
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
