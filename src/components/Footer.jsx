import { Link } from 'react-router-dom'
import { ExternalLink, PhoneCall, ShieldAlert } from 'lucide-react'
import { CyberLogo } from './CyberLogo'

export function Footer() {
  return (
    <footer className="border-t border-cyan-500/15 bg-navy-950/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <CyberLogo size="sm" showTagline />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              An educational digital safety and cyber fraud awareness initiative empowering users to spot scams early and practice safe online habits.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-300 mb-3">
              Explore Sections
            </h2>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-slate-300">
              <li>
                <Link to="/dashboard" className="inline-block py-0.5 hover:text-cyan-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/frauds" className="inline-block py-0.5 hover:text-cyan-300 transition-colors">
                  Digital Frauds
                </Link>
              </li>
              <li>
                <Link to="/safety-tips" className="inline-block py-0.5 hover:text-cyan-300 transition-colors">
                  Safety Tips
                </Link>
              </li>
              <li>
                <Link to="/learn" className="inline-block py-0.5 hover:text-cyan-300 transition-colors">
                  Interactive Learn
                </Link>
              </li>
              <li>
                <Link to="/quiz" className="inline-block py-0.5 hover:text-cyan-300 transition-colors">
                  Awareness Quiz
                </Link>
              </li>
              <li>
                <Link to="/report-help" className="inline-block py-0.5 hover:text-cyan-300 transition-colors">
                  Report Help
                </Link>
              </li>
              <li>
                <Link to="/about" className="inline-block py-0.5 hover:text-cyan-300 transition-colors">
                  About CyberShield
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
              Official Reporting Channels (India)
            </h2>
            <div className="rounded-xl border border-cyan-500/20 bg-navy-900/70 p-4 space-y-2.5 text-sm">
              <div className="flex items-center gap-2 text-slate-200">
                <PhoneCall className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
                <span>
                  Cyber Financial Fraud Helpline:{' '}
                  <strong className="text-cyan-300 font-mono">1930</strong>
                </span>
              </div>
              <a
                href="https://cybercrime.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-cyan-300 hover:text-cyan-200 underline underline-offset-4"
              >
                National Cyber Crime Reporting Portal
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-start sm:items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-amber-400 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <p>
              Educational Notice: CyberShield is an awareness platform only. It does not register complaints, investigate fraud, or provide real-time threat detection.
            </p>
          </div>
          <p className="shrink-0 text-slate-500">CyberShield Awareness Platform</p>
        </div>
      </div>
    </footer>
  )
}
