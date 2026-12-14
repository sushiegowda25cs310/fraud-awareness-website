import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  MessageSquareWarning,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react'
import { SCENARIOS_DATA } from '../data/scenariosData'

export function LearnPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOptions, setSelectedOptions] = useState({})

  const scenario = SCENARIOS_DATA[currentIndex]
  const chosenOptionId = selectedOptions[scenario.id]
  const isAnswered = Boolean(chosenOptionId)
  const chosenOption = scenario.options.find((o) => o.id === chosenOptionId)
  const completedCount = Object.keys(selectedOptions).length

  const handleSelectOption = (optionId) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [scenario.id]: optionId,
    }))
  }

  const handleReset = () => {
    setSelectedOptions({})
    setCurrentIndex(0)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
            <Eye className="h-4 w-4" aria-hidden="true" />
            Interactive Fraud Simulation
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Can You Identify the Fraud?
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            Read each realistic fictional situation below, decide what makes it suspicious, and reveal the exact warning signs and safe response.
          </p>
        </div>

        <div className="rounded-2xl border border-cyan-400/25 bg-navy-900/75 p-4 sm:p-5 shrink-0 min-w-[220px]">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Scenarios Practiced
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="font-display text-3xl font-bold text-cyan-300">
              {completedCount}
            </span>
            <span className="text-sm text-slate-400">/ {SCENARIOS_DATA.length}</span>
          </div>
          <div className="mt-3 h-2 w-full rounded-full bg-navy-950 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300"
              style={{ width: `${(completedCount / SCENARIOS_DATA.length) * 100}%` }}
            />
          </div>
        </div>
      </section>

      {/* Scenario Selector Tabs */}
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Choose an interactive fraud scenario"
      >
        {SCENARIOS_DATA.map((item, idx) => {
          const answered = Boolean(selectedOptions[item.id])
          const isCurrent = idx === currentIndex
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => setCurrentIndex(idx)}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all ${
                isCurrent
                  ? 'bg-cyan-400 text-navy-950 shadow-glow-cyan'
                  : answered
                  ? 'border border-emerald-400/35 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20'
                  : 'border border-slate-700 bg-navy-900/70 text-slate-300 hover:border-cyan-400/40 hover:text-white'
              }`}
            >
              <span>Scenario {idx + 1}</span>
              {answered && !isCurrent && (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              )}
            </button>
          )
        })}
      </div>

      {/* Main Interactive Scenario Workspace */}
      <section className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left: Simulated Situation */}
        <div className="lg:col-span-6 glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
              {scenario.channel}
            </span>
            <span className="text-xs font-mono text-slate-400">
              Fictional Simulation #{currentIndex + 1}
            </span>
          </div>

          <h2 className="font-display text-2xl font-bold text-white">{scenario.title}</h2>

          <div className="rounded-2xl border border-slate-700/80 bg-navy-950/90 p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-amber-300 border-b border-slate-800 pb-2.5">
              <MessageSquareWarning className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Source: {scenario.senderLabel}</span>
            </div>
            <p className="text-base text-slate-100 leading-relaxed">
              {scenario.scenarioText}
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <h3 className="text-base font-bold text-cyan-200">{scenario.question}</h3>
            <div className="space-y-2.5">
              {scenario.options.map((opt) => {
                const isSelected = chosenOptionId === opt.id
                let styleClass =
                  'border-slate-700/80 bg-navy-900/70 text-slate-200 hover:border-cyan-400/50 hover:bg-navy-800/80'

                if (isAnswered) {
                  if (opt.isCorrect) {
                    styleClass =
                      'border-emerald-400/60 bg-emerald-500/15 text-emerald-100'
                  } else if (isSelected && !opt.isCorrect) {
                    styleClass =
                      'border-rose-400/60 bg-rose-500/15 text-rose-100'
                  } else {
                    styleClass =
                      'border-slate-800 bg-navy-950/50 text-slate-400'
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectOption(opt.id)}
                    className={`w-full text-left rounded-xl border p-4 text-sm sm:text-base transition-all flex items-start gap-3 ${styleClass}`}
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold uppercase">
                      {opt.id}
                    </span>
                    <span className="leading-relaxed">{opt.text}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right: Revealed Analysis & Safety Action */}
        <div className="lg:col-span-6 space-y-5">
          {!isAnswered ? (
            <div className="glass-card rounded-3xl p-8 text-center space-y-4 border-dashed border-cyan-500/30">
              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 border border-cyan-400/30 text-cyan-300">
                <Eye className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                Inspect the Situation First
              </h3>
              <p className="text-sm sm:text-base text-slate-300 max-w-md mx-auto leading-relaxed">
                Select one of the options on the left to test your observation. Once you choose, CyberShield will reveal all warning signs and the safest action to take.
              </p>
            </div>
          ) : (
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
              {/* Verdict Banner */}
              <div
                className={`rounded-2xl border p-4 flex items-start gap-3 ${
                  chosenOption?.isCorrect
                    ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-100'
                    : 'border-amber-400/45 bg-amber-500/15 text-amber-100'
                }`}
              >
                {chosenOption?.isCorrect ? (
                  <CheckCircle2 className="h-6 w-6 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <XCircle className="h-6 w-6 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div>
                  <h3 className="font-bold text-base">
                    {chosenOption?.isCorrect
                      ? 'Spot on! You identified the key red flag.'
                      : 'Not quite — review the real warning signs below.'}
                  </h3>
                  <p className="text-xs sm:text-sm opacity-90 mt-0.5">
                    Understanding why a message is suspicious helps you recognize similar tricks in real life.
                  </p>
                </div>
              </div>

              {/* Warning Signs */}
              <div className="rounded-2xl border border-amber-400/25 bg-amber-500/10 p-5 space-y-3">
                <div className="flex items-center gap-2 text-amber-300 font-bold text-sm sm:text-base">
                  <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h3>Warning Signs in This Scenario</h3>
                </div>
                <ul className="space-y-2.5 text-sm sm:text-base text-slate-200">
                  {scenario.warningSigns.map((sign) => (
                    <li key={sign} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-400 shrink-0" />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Correct Safety Action */}
              <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-5 space-y-2">
                <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm sm:text-base">
                  <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h3>Correct Safety Action</h3>
                </div>
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  {scenario.correctAction}
                </p>
              </div>
            </div>
          )}

          {/* Scenario Navigation Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-navy-900/75 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:border-cyan-400/40 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Previous
            </button>

            <div className="flex items-center gap-3">
              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-navy-900/75 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white transition-colors"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Reset All
                </button>
              )}

              {currentIndex < SCENARIOS_DATA.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((prev) =>
                      Math.min(SCENARIOS_DATA.length - 1, prev + 1)
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 px-5 py-2.5 text-sm font-bold text-navy-950 shadow-glow-cyan hover:from-cyan-300 hover:to-blue-500 transition-all"
                >
                  Next Scenario
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <Link
                  to="/quiz"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 px-5 py-2.5 text-sm font-bold text-navy-950 shadow-glow-cyan hover:from-cyan-300 hover:to-blue-500 transition-all"
                >
                  Take the Awareness Quiz
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
