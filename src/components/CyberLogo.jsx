export function CyberLogo({ size = 'md', showTagline = false }) {
  const dimensions = {
    sm: 'h-9 w-9',
    md: 'h-11 w-11',
    lg: 'h-14 w-14',
  }[size] || 'h-11 w-11'

  const titleSize = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  }[size] || 'text-xl'

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div className={`relative ${dimensions} flex items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 via-blue-600/25 to-navy-900 border border-cyan-400/40 shadow-glow-cyan`}>
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7"
          aria-hidden="true"
        >
          <path
            d="M20 4L7 9.5V19.2C7 27.6 12.55 34.95 20 37C27.45 34.95 33 27.6 33 19.2V9.5L20 4Z"
            fill="url(#shieldGrad)"
            fillOpacity="0.25"
            stroke="url(#shieldStroke)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 20.5L18.5 23.5L25 16.5"
            stroke="#06F2FF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="10.5" r="1.4" fill="#38BDF8" />
          <defs>
            <linearGradient id="shieldGrad" x1="7" y1="4" x2="33" y2="37" gradientUnits="userSpaceOnUse">
              <stop stopColor="#06F2FF" />
              <stop offset="1" stopColor="#2563EB" />
            </linearGradient>
            <linearGradient id="shieldStroke" x1="7" y1="4" x2="33" y2="37" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="1" stopColor="#06F2FF" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="flex flex-col">
        <span className={`font-display font-bold tracking-tight text-white ${titleSize} leading-none`}>
          Cyber<span className="text-cyan-400">Shield</span>
        </span>
        {showTagline && (
          <span className="text-[11px] font-medium tracking-wider uppercase text-cyan-300/80 mt-1">
            Cyber Safety & Fraud Awareness
          </span>
        )}
      </div>
    </div>
  )
}
