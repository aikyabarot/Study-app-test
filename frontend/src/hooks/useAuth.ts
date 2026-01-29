import { useEffect, useState } from 'react'
import { getCurrentUser, UserProfile } from '@/services/authService'

export const useAuth = () => {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Check localStorage for existing session
    try {
      const currentUser = getCurrentUser()
      setUser(currentUser)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }

    // Listen for storage changes (for multi-tab support)
    const handleStorageChange = () => {
      const currentUser = getCurrentUser()
      setUser(currentUser)
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  // Refresh user state (call after login/logout)
  const refreshUser = () => {
    const currentUser = getCurrentUser()
    setUser(currentUser)
  }

  return { user, loading, error, isAuthenticated: !!user, refreshUser }
}
