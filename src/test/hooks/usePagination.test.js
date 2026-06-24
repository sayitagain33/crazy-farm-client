import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { usePagination } from '@/hooks/usePagination'

describe('usePagination Hook', () => {
  describe('Initial State', () => {
    it('should initialize with default values', () => {
      const { result } = renderHook(() => usePagination())

      expect(result.current.currentPage).toBe(1)
      expect(result.current.pageSize).toBe(10)
      expect(result.current.total).toBe(0)
    })

    it('should initialize with custom total', () => {
      const { result } = renderHook(() => usePagination(100))

      expect(result.current.total).toBe(100)
    })

    it('should initialize with custom pageSize', () => {
      const { result } = renderHook(() => usePagination(100, 20))

      expect(result.current.pageSize).toBe(20)
      expect(result.current.total).toBe(100)
    })
  })

  describe('Page Navigation', () => {
    it('should go to next page', () => {
      const { result } = renderHook(() => usePagination(100))

      act(() => {
        result.current.nextPage()
      })

      expect(result.current.currentPage).toBe(2)
    })

    it('should go to previous page', () => {
      const { result } = renderHook(() => usePagination(100))

      // First go to page 2
      act(() => {
        result.current.nextPage()
      })

      // Then go back to page 1
      act(() => {
        result.current.prevPage()
      })

      expect(result.current.currentPage).toBe(1)
    })

    it('should go to specific page', () => {
      const { result } = renderHook(() => usePagination(100))

      act(() => {
        result.current.goToPage(5)
      })

      expect(result.current.currentPage).toBe(5)
    })

    it('should not go below page 1', () => {
      const { result } = renderHook(() => usePagination(100))

      act(() => {
        result.current.prevPage()
      })

      expect(result.current.currentPage).toBe(1)
    })
  })

  describe('Total Items', () => {
    it('should update total items', () => {
      const { result } = renderHook(() => usePagination(0))

      act(() => {
        result.current.setTotal(50)
      })

      expect(result.current.total).toBe(50)
    })
  })

  describe('Total Pages Calculation', () => {
    it('should calculate total pages correctly with exact division', () => {
      const { result } = renderHook(() => usePagination(100))

      expect(result.current.totalPages).toBe(10)
    })

    it('should calculate total pages correctly with remainder', () => {
      const { result } = renderHook(() => usePagination(101))

      expect(result.current.totalPages).toBe(11)
    })

    it('should return 0 total pages when total is 0', () => {
      const { result } = renderHook(() => usePagination(0))

      expect(result.current.totalPages).toBe(0)
    })
  })

  describe('Page Size', () => {
    it('should update page size', () => {
      const { result } = renderHook(() => usePagination(100))

      act(() => {
        result.current.setPageSize(20)
      })

      expect(result.current.pageSize).toBe(20)
    })

    it('should recalculate total pages when page size changes', () => {
      const { result } = renderHook(() => usePagination(100))

      act(() => {
        result.current.setPageSize(25)
      })

      expect(result.current.totalPages).toBe(4)
    })
  })

  describe('Reset Functionality', () => {
    it('should reset to first page', () => {
      const { result } = renderHook(() => usePagination(100))

      // Navigate to page 5
      act(() => {
        result.current.goToPage(5)
      })

      // Reset
      act(() => {
        result.current.reset()
      })

      expect(result.current.currentPage).toBe(1)
    })
  })

  describe('Offset Calculation', () => {
    it('should calculate correct offset for page 1', () => {
      const { result } = renderHook(() => usePagination(100, 10))

      expect(result.current.offset).toBe(0)
    })

    it('should calculate correct offset for page 2', () => {
      const { result } = renderHook(() => usePagination(100, 10))

      act(() => {
        result.current.goToPage(2)
      })

      expect(result.current.offset).toBe(10)
    })

    it('should calculate correct offset for page 5 with custom pageSize', () => {
      const { result } = renderHook(() => usePagination(100, 20))

      act(() => {
        result.current.goToPage(5)
      })

      expect(result.current.offset).toBe(80)
    })
  })
})
