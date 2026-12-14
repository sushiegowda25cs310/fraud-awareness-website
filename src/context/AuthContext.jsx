import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

const SESSION_USER_KEY = 'cybershield_demo_user'
const TEXT_SIZE_KEY = 'cybershield_text_size'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_USER_KEY)
      return saved ? { username: saved } : null
    } catch {
      return null
    }
  })

  const [textSize, setTextSize] = useState(() => {
    try {
      const savedSize = localStorage.getItem(TEXT_SIZE_KEY)
      return savedSize === 'large' || savedSize === 'xlarge' ? savedSize : 'normal'
    } catch {
      return 'normal'
    }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-text-size', textSize)
    try {
      localStorage.setItem(TEXT_SIZE_KEY, textSize)
    } catch {
      // Ignore storage failures in restricted environments
    }
  }, [textSize])

  /**
   * Demo-only login: accepts any non-empty username & password.
   * Never stores or logs the password anywhere.
   */
  const login = (rawUsername, rawPassword) => {
    const cleanUsername = rawUsername.trim()
    const hasPassword = rawPassword.trim().length > 0

    if (!cleanUsername || !hasPassword) {
      return false
    }

    setUser({ username: cleanUsername })
    try {
      sessionStorage.setItem(SESSION_USER_KEY, cleanUsername)
    } catch {
      // Ignore storage failures
    }
    return true
  }

  const logout = () => {
    setUser(null)
    try {
      sessionStorage.removeItem(SESSION_USER_KEY)
    } catch {
      // Ignore storage failures
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, textSize, setTextSize }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider')
  }
  return ctx
}
