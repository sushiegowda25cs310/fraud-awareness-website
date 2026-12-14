import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  GraduationCap,
  HeartHandshake,
  Info,
  Scale,
  ShieldCheck,
  Target,
  Users,
  Wallet,
} from 'lucide-react'

const OBJECTIVES = [
  'Create awareness about common digital frauds.',
  'Educate people about online safety.',
  'Help users recognize suspicious activities.',
  'Encourage responsible digital behaviour.',
  'Provide information about official reporting channels.',
]

const AUDIENCE_GROUPS = [
  {
    title: 'Students',
    icon: GraduationCap,
    description:
      'Equipping young learners and college students to spot fake internship offers, phishing links, and social media impersonation.',
  },
  {
    title: 'General Internet Users',
    icon: Globe,
    description:
      'Helping everyday users navigate messaging apps, websites, email, and online shopping safely.',
  },
  {
    title: 'Senior Citizens',
    icon: HeartHandshake,
    description:
      'Providing simple, clear guidance to help older adults stay cautious against unexpected support calls and remote-access scams.',
  },
  {
    title: 'Online Banking & Digital Payment Users',
    icon: Wallet,
    description:
      'Reinforcing safe UPI, OTP, PIN, and verification habits for secure everyday transactions.',
  },
]

export function AboutPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
          <Info className="h-4 w-4" aria-hidden="true" />
          About This Initiative
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          About CyberShield
        </h1>
        <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
          CyberShield – Cyber Safety and Digital Fraud Awareness is an accessible educational web platform designed to help individuals recognize online deception and adopt confident, safe digital habits.
        </p>
      </section>

      {/* Project Overview & Objectives */}
      <section className="grid gap-6 lg:grid-cols-12">
        <article className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/15 border border-cyan-400/35 text-cyan-300">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl font-bold text-white">Project Overview</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            As online banking, digital payments, remote learning, and social communication continue to grow, people of all backgrounds interact online every day. Along with convenience, this digital expansion also exposes users to deceptive messages, impersonation, and financial scams.
          </p>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            CyberShield addresses this need through plain-language explanations, fictional scam simulations, interactive quizzes, and verified official reporting guidance—making essential cyber safety knowledge approachable regardless of technical experience.
          </p>
        </article>

        <article className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-400/35 text-sky-300">
            <Target className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl font-bold text-white">Key Objectives</h2>
          <ul className="space-y-3 pt-1">
            {OBJECTIVES.map((objective) => (
              <li
                key={objective}
                className="flex items-start gap-3 text-sm sm:text-base text-slate-200"
              >
                <CheckCircle2
                  className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{objective}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      {/* Target Audience */}
      <section aria-labelledby="audience-heading" className="space-y-5">
        <div className="flex items-center gap-3">
          <Users className="h-6 w-6 text-cyan-400" aria-hidden="true" />
          <h2 id="audience-heading" className="font-display text-2xl font-bold text-white">
            Who CyberShield Is Built For
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCE_GROUPS.map((group) => {
            const Icon = group.icon
            return (
              <div
                key={group.title}
                className="glass-card rounded-2xl p-6 space-y-3"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {group.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {group.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Social Relevance & UN SDG 16 */}
      <section
        aria-labelledby="social-relevance-heading"
        className="rounded-3xl border border-cyan-400/30 bg-gradient-to-br from-navy-900/90 via-navy-950/90 to-blue-950/75 p-6 sm:p-8 space-y-4"
      >
        <div className="flex items-start gap-4">
          <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/15 border border-cyan-400/35 text-cyan-300">
            <Scale className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Social Relevance & Digital Citizenship
            </span>
            <h2
              id="social-relevance-heading"
              className="font-display text-2xl font-bold text-white"
            >
              Supporting UN Sustainable Development Goal 16
            </h2>
          </div>
        </div>

        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Cyber awareness plays an essential role in encouraging responsible digital citizenship. When individuals know how to identify deceptive practices, protect their personal data, and direct incidents to official reporting authorities, communities become more resilient against online fraud and exploitation.
        </p>

        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          In this way, public digital safety education supports the broader goals of{' '}
          <strong className="text-white">
            United Nations Sustainable Development Goal 16 – Peace, Justice and Strong Institutions
          </strong>
          , which emphasizes safe, inclusive societies, access to justice, and trustworthy public institutions in both physical and digital spaces.
        </p>

        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            to="/learn"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 px-5 py-2.5 text-sm font-bold text-navy-950 shadow-glow-cyan hover:from-cyan-300 hover:to-blue-500 transition-all"
          >
            Try Interactive Scenarios
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/report-help"
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-navy-900/75 px-5 py-2.5 text-sm font-semibold text-cyan-200 hover:bg-cyan-400/15 transition-colors"
          >
            View Official Reporting Channels
          </Link>
        </div>
      </section>
    </div>
  )
}
