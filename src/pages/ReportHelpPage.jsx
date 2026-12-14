import {
  AlertCircle,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileText,
  Globe,
  KeyRound,
  LifeBuoy,
  PhoneCall,
  ShieldAlert,
} from 'lucide-react'

const ACTION_STEPS = [
  {
    icon: Building2,
    title: 'Contact Your Bank Using Official Details',
    description:
      'Immediately notify your bank or payment provider through the official helpline printed on your card or inside the official app to block compromised cards or freeze suspicious activity.',
  },
  {
    icon: FileText,
    title: 'Preserve Transaction Information and Messages',
    description:
      'Save screenshots of suspicious messages, caller numbers, fake links, transaction reference numbers (UTR), and bank alerts. Do not delete chat threads or emails before reporting.',
  },
  {
    icon: KeyRound,
    title: 'Never Share OTPs, PINs or Passwords',
    description:
      'Even during recovery or support follow-ups, never share your OTP, UPI PIN, ATM PIN, CVV, or account password with anyone—no official helper needs them.',
  },
  {
    icon: ShieldAlert,
    title: 'Report Suspected Financial Cyber Fraud Promptly',
    description:
      'Submit your complaint quickly through official national channels such as helpline 1930 or the National Cyber Crime Reporting Portal so authorities can take timely action.',
  },
]

export function ReportHelpPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
          <LifeBuoy className="h-4 w-4" aria-hidden="true" />
          Official Reporting Guidance
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Need Help? Know Where to Report.
        </h1>
        <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
          If you or someone you know experiences online fraud or suspicious digital financial activity, act calmly and use official reporting channels right away.
        </p>
      </section>

      {/* Official Indian Cybercrime Resources */}
      <section aria-labelledby="official-resources-heading" className="grid gap-6 md:grid-cols-2">
        <h2 id="official-resources-heading" className="sr-only">
          Official Indian Cybercrime Reporting Channels
        </h2>

        {/* National Cyber Crime Reporting Portal */}
        <article className="glass-card rounded-3xl p-6 sm:p-8 border-cyan-400/35 flex flex-col justify-between gap-6 shadow-glow-cyan">
          <div className="space-y-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/15 border border-cyan-400/35 text-cyan-300">
              <Globe className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                Official Government Portal (India)
              </span>
              <h3 className="font-display text-2xl font-bold text-white mt-1">
                National Cyber Crime Reporting Portal
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                Report cybercrime incidents—including financial fraud, social media impersonation, and online scams—directly on the Government of India’s official portal.
              </p>
            </div>
            <div className="rounded-xl border border-slate-700/80 bg-navy-950/80 px-4 py-3 font-mono text-sm text-cyan-300 break-all">
              https://cybercrime.gov.in/
            </div>
          </div>

          <a
            href="https://cybercrime.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-3.5 text-base font-bold text-navy-950 shadow-glow-cyan hover:from-cyan-300 hover:to-blue-500 transition-all"
          >
            Open Official Cybercrime Portal
            <ExternalLink className="h-5 w-5" aria-hidden="true" />
          </a>
        </article>

        {/* Cyber Financial Fraud Helpline 1930 */}
        <article className="glass-card rounded-3xl p-6 sm:p-8 border-amber-400/30 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/15 border border-amber-400/35 text-amber-300">
              <PhoneCall className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Toll-Free National Helpline (India)
              </span>
              <h3 className="font-display text-2xl font-bold text-white mt-1">
                Cyber Financial Fraud Helpline
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                For urgent cyber financial fraud (such as unauthorized UPI, card, or net-banking transactions), dial the national helpline number immediately to report the incident.
              </p>
            </div>
            <div className="rounded-xl border border-amber-400/30 bg-navy-950/85 px-5 py-4 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-300">Helpline Number:</span>
              <span className="font-mono text-3xl font-bold tracking-wider text-amber-300">
                1930
              </span>
            </div>
          </div>

          <a
            href="tel:1930"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-400/45 bg-amber-500/15 px-6 py-3.5 text-base font-bold text-amber-200 hover:bg-amber-500/25 transition-colors"
          >
            <PhoneCall className="h-5 w-5" aria-hidden="true" />
            Call Helpline 1930
          </a>
        </article>
      </section>

      {/* What to Do Checklist */}
      <section aria-labelledby="steps-after-fraud-heading" className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
        <div>
          <h2 id="steps-after-fraud-heading" className="font-display text-2xl font-bold text-white">
            What You Should Do If You Suspect Cybercrime
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-1">
            Follow these clear, practical steps right away if you notice suspicious activity.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {ACTION_STEPS.map((step, index) => {
            const Icon = step.icon
            return (
              <div
                key={step.title}
                className="rounded-2xl border border-slate-700/75 bg-navy-900/65 p-5 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 shrink-0">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-mono font-bold text-cyan-400">
                    STEP 0{index + 1}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-white">{step.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{step.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Clear Educational Platform Disclaimer */}
      <section
        aria-label="Platform scope and disclaimer"
        className="rounded-2xl border border-sky-400/35 bg-navy-900/80 p-6 flex items-start gap-4"
      >
        <AlertCircle className="h-6 w-6 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1.5">
          <h2 className="text-base font-bold text-white">
            Important Educational Platform Notice
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            <strong>CyberShield is strictly an educational awareness platform.</strong> It does not directly register cybercrime complaints, investigate fraud cases, collect personal or banking information, or provide real-time fraud detection. Always use the official channels listed above (
            <span className="text-cyan-300 font-mono">1930</span> and{' '}
            <a
              href="https://cybercrime.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
            >
              cybercrime.gov.in
            </a>
            ) to submit official reports.
          </p>
          <div className="pt-1 flex items-center gap-2 text-xs text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>No personal, payment, or sensitive user data is collected on this site.</span>
          </div>
        </div>
      </section>
    </div>
  )
}
