import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, fireEvent, screen } from '@testing-library/react'
import React from 'react'
import Pagination from '@/components/Pagination'

describe('Pagination Component', () => {
  const defaultProps = {
    currentPage: 1,
    pageSize: 10,
    total: 100,
    totalPages: 10,
    onPageChange: vi.fn(),
    onPageSizeChange: vi.fn(),
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Rendering', () => {
    it('should render pagination component', () => {
      render(<Pagination {...defaultProps} />)
      
      expect(screen.getByText(/共/)).toBeInTheDocument()
    })

    it('should display current page', () => {
      const { container } = render(<Pagination {...defaultProps} currentPage={5} />)
      
      expect(container.textContent).toContain('5')
    })

    it('should display total pages', () => {
      const { container } = render(<Pagination {...defaultProps} totalPages={20} total={200} />)
      
      expect(container.textContent).toContain('20')
    })
  })

  describe('Previous Button', () => {
    it('should disable previous button on first page', () => {
      render(<Pagination {...defaultProps} currentPage={1} />)
      
      const prevButton = screen.getByText('上一页')
      expect(prevButton).toBeDisabled()
    })

    it('should enable previous button on page > 1', () => {
      render(<Pagination {...defaultProps} currentPage={5} />)
      
      const prevButton = screen.getByText('上一页')
      expect(prevButton).not.toBeDisabled()
    })

    it('should call onPageChange with previous page number', () => {
      render(<Pagination {...defaultProps} currentPage={5} />)
      
      const prevButton = screen.getByText('上一页')
      fireEvent.click(prevButton)
      
      expect(defaultProps.onPageChange).toHaveBeenCalledWith(4)
    })
  })

  describe('Next Button', () => {
    it('should disable next button on last page', () => {
      render(<Pagination {...defaultProps} currentPage={10} totalPages={10} />)
      
      const nextButton = screen.getByText('下一页')
      expect(nextButton).toBeDisabled()
    })

    it('should enable next button when not on last page', () => {
      render(<Pagination {...defaultProps} currentPage={5} totalPages={10} />)
      
      const nextButton = screen.getByText('下一页')
      expect(nextButton).not.toBeDisabled()
    })

    it('should call onPageChange with next page number', () => {
      render(<Pagination {...defaultProps} currentPage={5} totalPages={10} />)
      
      const nextButton = screen.getByText('下一页')
      fireEvent.click(nextButton)
      
      expect(defaultProps.onPageChange).toHaveBeenCalledWith(6)
    })
  })

  describe('Page Size Selector', () => {
    it('should render page size selector', () => {
      render(<Pagination {...defaultProps} />)
      
      expect(screen.getByText('每页:')).toBeInTheDocument()
    })

    it('should call onPageSizeChange when page size is changed', () => {
      render(<Pagination {...defaultProps} />)
      
      const select = screen.getByRole('combobox')
      fireEvent.change(select, { target: { value: '20' } })
      
      expect(defaultProps.onPageSizeChange).toHaveBeenCalledWith(20)
    })
  })

  describe('Edge Cases', () => {
    it('should render when totalPages is 0', () => {
      render(<Pagination {...defaultProps} totalPages={0} total={0} />)
      
      expect(screen.getByText(/共/)).toBeInTheDocument()
    })

    it('should render when totalPages is 1', () => {
      render(<Pagination {...defaultProps} totalPages={1} total={10} />)
      
      expect(screen.getByText(/共/)).toBeInTheDocument()
    })

    it('should not allow page change below 1', () => {
      render(<Pagination {...defaultProps} currentPage={1} />)
      
      const prevButton = screen.getByText('上一页')
      fireEvent.click(prevButton)
      
      expect(defaultProps.onPageChange).not.toHaveBeenCalled()
    })

    it('should not allow page change above totalPages', () => {
      render(<Pagination {...defaultProps} currentPage={10} totalPages={10} />)
      
      const nextButton = screen.getByText('下一页')
      fireEvent.click(nextButton)
      
      expect(defaultProps.onPageChange).not.toHaveBeenCalled()
    })
  })
})
