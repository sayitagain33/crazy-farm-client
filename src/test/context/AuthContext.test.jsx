import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import React from 'react'
import { AuthProvider, useAuth } from '@/context/AuthContext'

// Helper component to test useAuth hook
const TestComponent = ({ onAuthChange }) => {
  const auth = useAuth()
  
  React.useEffect(() => {
    if (onAuthChange) {
      onAuthChange(auth)
    }
  }, [auth])
  
  return (
    <div>
      <span data-testid="token">{auth.token || 'empty'}</span>
      <span data-testid="user">{auth.user ? 'hasUser' : 'noUser'}</span>
      <span data-testid="wsConnected">{auth.wsConnected ? 'connected' : 'disconnected'}</span>
    </div>
  )
}

describe('AuthContext', () => {
  describe('Initial State', () => {
    it('should initialize with empty token', () => {
      const { result } = renderHook(() => useAuth(), {
        wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>,
      })

      expect(result.current.token).toBe('')
    })

    it('should initialize with null user', () => {
      const { result } = renderHook(() => useAuth(), {
        wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>,
      })

      expect(result.current.user).toBeNull()
    })

    it('should initialize with wsConnected as false', () => {
      const { result } = renderHook(() => useAuth(), {
        wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>,
      })

      expect(result.current.wsConnected).toBe(false)
    })
  })

  describe('Login Function', () => {
    it('should set token when login is called', () => {
      const { result } = renderHook(() => useAuth(), {
        wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>,
      })

      act(() => {
        result.current.login('test-token-123')
      })

      expect(result.current.token).toBe('test-token-123')
    })

    it('should store token in localStorage', () => {
      const { result } = renderHook(() => useAuth(), {
        wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>,
      })

      act(() => {
        result.current.login('test-token-123')
      })

      expect(localStorage.setItem).toHaveBeenCalledWith('token', 'test-token-123')
    })
  })

  describe('Logout Function', () => {
    it('should clear token when logout is called', () => {
      const { result } = renderHook(() => useAuth(), {
        wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>,
      })

      // First login
      act(() => {
        result.current.login('test-token')
      })

      // Then logout
      act(() => {
        result.current.logout()
      })

      expect(result.current.token).toBe('')
    })

    it('should clear user when logout is called', () => {
      const { result } = renderHook(() => useAuth(), {
        wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>,
      })

      // First login with user
      act(() => {
        result.current.login('test-token')
      })

      // Then logout
      act(() => {
        result.current.logout()
      })

      expect(result.current.user).toBeNull()
    })

    it('should remove token from localStorage', () => {
      const { result } = renderHook(() => useAuth(), {
        wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>,
      })

      act(() => {
        result.current.login('test-token')
      })
      act(() => {
        result.current.logout()
      })

      expect(localStorage.removeItem).toHaveBeenCalledWith('token')
    })
  })

  describe('SetUser Function', () => {
    it('should set user data', () => {
      const { result } = renderHook(() => useAuth(), {
        wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>,
      })

      const userData = { id: 1, username: 'testuser', gold: 1000 }

      act(() => {
        result.current.setUser(userData)
      })

      expect(result.current.user).toEqual(userData)
    })
  })

  describe('useAuth Hook Error', () => {
    it('should throw error when used outside AuthProvider', () => {
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})

      expect(() => {
        renderHook(() => useAuth())
      }).toThrow('useAuth must be used within an AuthProvider')

      consoleError.mockRestore()
    })
  })
})
