import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import React from 'react'
import { ToastProvider, useToast } from '@/components/Toast/ToastContext'

describe('ToastContext', () => {
  describe('Initial State', () => {
    it('should initialize with success method', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
      })

      expect(result.current.success).toBeDefined()
    })

    it('should initialize with error method', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
      })

      expect(result.current.error).toBeDefined()
    })

    it('should initialize with warning method', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
      })

      expect(result.current.warning).toBeDefined()
    })

    it('should initialize with info method', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
      })

      expect(result.current.info).toBeDefined()
    })
  })

  describe('Toast Methods', () => {
    it('should call success method', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
      })

      // success method should return a toast id
      const toastId = result.current.success('Operation successful!')
      expect(toastId).toBeDefined()
    })

    it('should call error method', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
      })

      const toastId = result.current.error('Something went wrong!')
      expect(toastId).toBeDefined()
    })

    it('should call warning method', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
      })

      const toastId = result.current.warning('Please be careful!')
      expect(toastId).toBeDefined()
    })

    it('should call info method', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
      })

      const toastId = result.current.info('Information message')
      expect(toastId).toBeDefined()
    })
  })

  describe('useToast Hook Error', () => {
    it('should throw error when used outside ToastProvider', () => {
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})

      expect(() => {
        renderHook(() => useToast())
      }).toThrow()

      consoleError.mockRestore()
    })
  })
})
