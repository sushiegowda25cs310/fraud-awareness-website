import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpenCheck,
  BrainCircuit,
  Info,
  LifeBuoy,
  Lock,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { GOLDEN_RULES } from '../data/safetyTipsData'

const DASHBOARD_CARDS = [
  {
    to: '/frauds',
    title: 'Types of Digital Frauds',
    description:
      'Explore 9 common scams—from phishing and UPI traps to fake customer care and job offers—with warning signs and prevention tips.',
    icon: ShieldAlert,
    accent: 'from-cyan-400/20 to-blue-600/20 border-cyan-400/30 text-cyan-300',
    cta: 'Browse 9 Fraud Guides',
  },
  {
    to: '/safety-tips',
    title: 'Online Safety Tips',
    description:
      'Practical rules for digital payments, passwords, links, social media, and senior citizen safety, plus the 5 Golden Rules.',
    icon: Lock,
    accent: 'from-sky-400/20 to-indigo-600/20 border-sky-400/30 text-sky-300',
    cta: 'Read Safety Checklists',
  },
  {
    to: '/learn',
    title: 'Learn Through Examples',
    description:
      'Practice spotting red flags in realistic fictional messages, calls, and shopping offers with "Can You Identify the Fraud?"',
    icon: BookOpenCheck,
    accent: 'from-teal-400/20 to-cyan-600/20 border-teal-400/30 text-teal-300',
    cta: 'Try 6 Scenarios',
  },
  {
    to: '/quiz',
    title: 'Cyber Awareness Quiz',
    description:
      'Take a 10-question interactive quiz covering UPI safety, OTPs, suspicious links, and reporting with instant explanations.',
    icon: BrainCircuit,
    accent: 'from-blue-400/20 to-violet-600/20 border-blue-400/30 text-blue-300',
    cta: 'Start 10-Question Quiz',
  },
  {
    to: '/report-help',
    title: 'Report Cybercrime',
    description:
      'Access official Indian reporting resources including helpline 1930 and the National Cyber Crime Reporting Portal.',
    icon: LifeBuoy,
    accent: 'from-amber-400/20 to-orange-600/20 border-amber-400/30 text-amber-300',
    cta: 'View Reporting Guide',
  },
  {
    to: '/about',
    title: 'About CyberShield',
    description:
      'Understand our mission, target audience, digital safety objectives, and alignment with UN Sustainable Development Goal 16.',
    icon: Info,
    accent: 'from-indigo-400/20 to-cyan-600/20 border-indigo-400/30 text-indigo-300',
    cta: 'Learn About Project',
  },
]

export function DashboardPage() {
  const { user } = useAuth()

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl glass-panel p-6 sm:p-10 lg:p-12 shadow-glow-blue">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -bottom-24 h-72 w-72 rounded-full bg-blue-600/15 blur-3xl"
        />

        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 py-1.5 text-sm font-medium text-cyan-200">
            <Sparkles className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            <span>
              Welcome back, <strong className="text-white">{user?.username}</strong>
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            Stay Alert. Stay Safe.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-400">
              Stay CyberSmart.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            Learn to recognize digital fraud, protect your personal information, and navigate the online world safely with CyberShield.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/frauds"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-3.5 text-base font-bold text-navy-950 shadow-glow-cyan hover:from-cyan-300 hover:to-blue-500 transition-all"
            >
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
              Explore Digital Frauds
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to="/quiz"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/45 bg-navy-900/75 px-6 py-3.5 text-base font-semibold text-cyan-200 hover:bg-cyan-400/15 hover:text-white transition-all"
            >
              <Award className="h-5 w-5 text-cyan-300" aria-hidden="true" />
              Test Your Knowledge
            </Link>
          </div>
        </div>
      </section>

      {/* Emergency Quick Strip */}
      <section
        aria-label="Official reporting reminder"
        className="rounded-2xl border border-amber-400/30 bg-gradient-to-r from-amber-500/10 via-navy-900/80 to-cyan-500/10 p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
      >
        <div className="flex items-start sm:items-center gap-3">
          <div className="rounded-xl bg-amber-400/15 border border-amber-400/35 p-2.5 text-amber-300 shrink-0">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-white">
              Suspect Financial Cyber Fraud? Act Immediately.
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Contact your bank right away, call helpline <strong className="text-cyan-300 font-mono">1930</strong>, or report at{' '}
              <span className="text-cyan-300">cybercrime.gov.in</span>.
            </p>
          </div>
        </div>
        <Link
          to="/report-help"
          className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-navy-950/70 px-4 py-2.5 text-sm font-semibold text-cyan-200 hover:bg-cyan-400/15 transition-colors shrink-0"
        >
          <PhoneCall className="h-4 w-4 text-cyan-300" aria-hidden="true" />
          Reporting Resources
        </Link>
      </section>

      {/* 6 Dashboard Navigation Cards */}
      <section aria-labelledby="modules-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 id="modules-heading" className="font-display text-2xl sm:text-3xl font-bold text-white">
              Cyber Safety Modules
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Choose a module below to learn, practice, or test your digital safety readiness.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DASHBOARD_CARDS.map((card) => {
            const Icon = card.icon
            return (
              <Link
                key={card.to}
                to={card.to}
                className="group glass-card glass-card-interactive rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br border ${card.accent}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300 group-hover:text-cyan-200">
                  <span>{card.cta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* 5 Golden Rules Snapshot */}
      <section aria-labelledby="golden-snapshot-heading" className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-cyan-400/15 border border-cyan-400/35 p-2.5 text-cyan-300">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 id="golden-snapshot-heading" className="font-display text-xl sm:text-2xl font-bold text-white">
                5 Golden Rules of Cyber Safety
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Keep these five essentials in mind every time you use a phone or computer.
              </p>
            </div>
          </div>
          <Link
            to="/safety-tips"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
          >
            Full Safety Guide
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {GOLDEN_RULES.map((item) => (
            <div
              key={item.number}
              className="rounded-2xl border border-cyan-500/20 bg-navy-900/65 p-4 space-y-1.5"
            >
              <span className="font-mono text-xs font-bold text-cyan-400">{item.number}</span>
              <h3 className="text-sm font-bold text-white leading-snug">{item.rule}</h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
