import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react'
import { createNotificationConnection } from '../api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '')
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)
  const [wsConnected, setWsConnected] = useState(false)
  const wsRef = useRef(null)
  const reconnectTimerRef = useRef(null)

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token)
      connectWebSocket()
    } else {
      localStorage.removeItem('token')
      disconnectWebSocket()
    }

    return () => {
      disconnectWebSocket()
      if (reconnectTimerRef.current) {
        clearTimeout(reconnectTimerRef.current)
      }
    }
  }, [token])

  const connectWebSocket = useCallback(() => {
    if (!token || wsRef.current) return

    wsRef.current = createNotificationConnection(
      token,
      (data) => {
        console.log('Notification received:', data)
        setNotification(data)
        if (data.type === 'crop_mature') {
          setTimeout(() => setNotification(null), 5000)
        }
      },
      () => setWsConnected(true),
      (code) => {
        setWsConnected(false)
        wsRef.current = null
        if (code !== 4001 && token) {
          reconnectTimerRef.current = setTimeout(() => {
            console.log('Reconnecting WebSocket...')
            connectWebSocket()
          }, 3000)
        }
      }
    )
  }, [token])

  const disconnectWebSocket = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.close()
      wsRef.current = null
    }
    setWsConnected(false)
  }, [])

  const clearNotification = useCallback(() => {
    setNotification(null)
  }, [])

  const login = (newToken) => {
    setToken(newToken)
  }

  const logout = () => {
    setToken('')
    setUser(null)
    setNotification(null)
    localStorage.removeItem('token')
  }

  return (
    <AuthContext.Provider value={{ 
      token, 
      user, 
      login, 
      logout, 
      setUser,
      notification,
      clearNotification,
      wsConnected
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}