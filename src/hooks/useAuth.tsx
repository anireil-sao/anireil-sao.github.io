import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { authApi, clearToken, getStoredToken, storeToken } from '../lib/api'
import type { PublicUser, UserSkin } from '../types'

type AuthContextValue = {
  user: PublicUser | null
  skin: UserSkin | null
  token: string | null
  loading: boolean
  setSkin: (skin: UserSkin | null) => void
  refreshProfile: () => Promise<void>
  signIn: (username: string, password: string, mode: 'login' | 'register') => Promise<void>
  signOut: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => getStoredToken())
  const [user, setUser] = useState<PublicUser | null>(null)
  const [skin, setSkin] = useState<UserSkin | null>(null)
  const [loading, setLoading] = useState(Boolean(getStoredToken()))

  const refreshProfile = useCallback(async () => {
    if (!token) return
    const profile = await authApi.me(token)
    setUser(profile.user)
    setSkin(profile.skin)
  }, [token])

  useEffect(() => {
    let active = true
    if (!token) {
      setLoading(false)
      setUser(null)
      setSkin(null)
      return
    }
    setLoading(true)
    authApi.me(token)
      .then((profile) => {
        if (!active) return
        setUser(profile.user)
        setSkin(profile.skin)
      })
      .catch(() => {
        if (!active) return
        clearToken()
        setToken(null)
        setUser(null)
        setSkin(null)
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [token])

  const signIn = useCallback(async (username: string, password: string, mode: 'login' | 'register') => {
    const result = mode === 'register'
      ? await authApi.register(username, password)
      : await authApi.login(username, password)
    storeToken(result.token)
    setToken(result.token)
    setUser(result.user)
    setSkin(null)
  }, [])

  const signOut = useCallback(() => {
    clearToken()
    setToken(null)
    setUser(null)
    setSkin(null)
  }, [])

  const value = useMemo(() => ({ user, skin, token, loading, setSkin, refreshProfile, signIn, signOut }), [
    user, skin, token, loading, setSkin, refreshProfile, signIn, signOut,
  ])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used inside AuthProvider')
  return value
}
