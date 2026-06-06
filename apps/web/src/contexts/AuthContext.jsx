import { createContext, useState, useEffect } from 'react'
import { api } from '../services/api'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  // Restore session on app load
  useEffect(() => {
    const storedToken = localStorage.getItem('authToken')
    if (storedToken) {
      setToken(storedToken)
      restoreUser(storedToken)
    } else {
      setIsLoading(false)
    }
  }, [])

  const restoreUser = async (authToken) => {
    try {
      const userData = await api.getMe()
      setUser(userData)
      setError(null)
    } catch (err) {
      localStorage.removeItem('authToken')
      setToken(null)
      setUser(null)
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (data) => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await api.register(data)
      // Auto-login after successful registration
      const loginResult = await api.login({
        email: data.email,
        password: data.password,
      })
      const authToken = loginResult.access_token
      localStorage.setItem('authToken', authToken)
      setToken(authToken)
      await restoreUser(authToken)
      return result
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (data) => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await api.login(data)
      const authToken = result.access_token
      localStorage.setItem('authToken', authToken)
      setToken(authToken)
      await restoreUser(authToken)
      return result
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    setToken(null)
    setUser(null)
    setError(null)
  }

  const isAuthenticated = !!token && !!user

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        error,
        isAuthenticated,
        register,
        login,
        logout,
        setError,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
