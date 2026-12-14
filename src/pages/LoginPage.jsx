import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  Type,
  User,
} from 'lucide-react'
import { CyberLogo } from '../components/CyberLogo'
import { useAuth } from '../context/AuthContext'

export function LoginPage() {
  const { login, textSize, setTextSize } = useAuth()
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!username.trim() && !password.trim()) {
      setError('Please enter both a username and a password to continue.')
      return
    }
    if (!username.trim()) {
      setError('Please enter a username.')
      return
    }
    if (!password.trim()) {
      setError('Please enter a password.')
      return
    }

    const ok = login(username, password)
    if (ok) {
      // Clear password state immediately after demo validation; never store it
      setPassword('')
      setError('')
      navigate('/dashboard', { replace: true })
    }
  }

  return (
    <div className="min-h-screen bg-obsidian cyber-grid-bg flex flex-col justify-between px-4 py-8 sm:px-6">
      {/* Top Bar with Text-Size Accessibility Control */}
      <div className="mx-auto w-full max-w-5xl flex items-center justify-between">
        <CyberLogo size="md" showTagline />
        <div
          className="flex items-center rounded-xl border border-slate-700/70 bg-navy-900/75 p-1"
          role="group"
          aria-label="Adjust text size"
        >
          <span className="px-2 text-slate-400" aria-hidden="true">
            <Type className="h-4 w-4" />
          </span>
          {[
            { key: 'normal', label: 'A', title: 'Normal text size' },
            { key: 'large', label: 'A+', title: 'Large text size' },
            { key: 'xlarge', label: 'A++', title: 'Extra large text size' },
          ].map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setTextSize(opt.key)}
              title={opt.title}
              aria-label={opt.title}
              aria-pressed={textSize === opt.key}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors ${
                textSize === opt.key
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-400/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Login Card */}
      <div className="mx-auto my-8 w-full max-w-5xl grid gap-8 lg:grid-cols-12 items-center">
        {/* Left Informational Highlight */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-300">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Digital Fraud Awareness & Cyber Safety Portal
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500">CyberShield</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Explore interactive scam scenarios, test your cyber safety instincts, and learn practical ways to protect yourself and your family from digital fraud.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
            {[
              { title: '9 Fraud Guides', desc: 'Phishing, UPI, OTP, fake jobs & more' },
              { title: 'Interactive Practice', desc: 'Spot suspicious signs in real-life situations' },
              { title: '10-Question Quiz', desc: 'Instant explanations & score feedback' },
              { title: 'Official Helplines', desc: 'Direct links to 1930 & cybercrime.gov.in' },
            ].map((item) => (
              <div
                key={item.title}
                className="glass-card rounded-xl p-3.5 border border-cyan-500/15"
              >
                <div className="text-sm font-semibold text-cyan-300">{item.title}</div>
                <div className="text-xs text-slate-400 mt-0.5">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Login Form */}
        <div className="lg:col-span-6">
          <div className="glass-panel rounded-2xl p-6 sm:p-8 shadow-glow-blue">
            <div className="mb-6">
              <h2 className="font-display text-2xl font-bold text-white">Sign in to Continue</h2>
              <p className="text-sm text-slate-400 mt-1">
                Enter any username and password to explore the CyberShield awareness dashboard.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
              >
                <AlertCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="login-username"
                  className="block text-sm font-medium text-slate-200 mb-2"
                >
                  Username
                </label>
                <div className="relative">
                  <User
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="login-username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value)
                      if (error) setError('')
                    }}
                    placeholder="Enter your name or username"
                    className="w-full rounded-xl border border-slate-700 bg-navy-950/80 pl-10 pr-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-sm font-medium text-slate-200 mb-2"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="off"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (error) setError('')
                    }}
                    placeholder="Enter any demo password"
                    className="w-full rounded-xl border border-slate-700 bg-navy-950/80 pl-10 pr-12 py-3 text-base text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:text-cyan-300 hover:bg-white/5 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 px-5 py-3.5 text-base font-bold text-navy-950 shadow-glow-cyan hover:from-cyan-300 hover:to-blue-500 transition-all"
              >
                Login to CyberShield
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </form>

            <div className="mt-5 rounded-xl border border-cyan-500/20 bg-navy-900/60 px-4 py-3 text-xs text-slate-300 leading-relaxed">
              <strong className="text-cyan-300">Demo Access Notice:</strong> No real authentication or database is used. Any non-empty username and password grants access, and passwords are never saved or stored.
            </div>
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="mx-auto w-full max-w-5xl text-center text-xs text-slate-500">
        CyberShield – Educational Cyber Safety & Digital Fraud Awareness Platform
      </div>
    </div>
  )
}
