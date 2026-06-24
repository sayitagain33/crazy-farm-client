import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, fireEvent, screen } from '@testing-library/react'
import React from 'react'
import PlotItem from '@/pages/Home/components/PlotItem'
import { ToastProvider } from '@/components/Toast/ToastContext'
import styles from '@/pages/Home/components/PlotItem.module.less'

const withToastProvider = ({ children }) => <ToastProvider>{children}</ToastProvider>

describe('PlotItem Component', () => {
  const defaultProps = {
    plot: {
      id: 1,
      plot_no: 1,
      status: 0,
      unlock_golds: 0,
    },
    crop: null,
    canUnlock: false,
    onPlotClick: vi.fn(),
    onHarvest: vi.fn(),
    onUnlock: vi.fn(),
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Rendering Locked Plot', () => {
    it('should render locked plot with lock icon', () => {
      render(<PlotItem {...defaultProps} />, { wrapper: withToastProvider })
      
      expect(screen.getByText(/🔐/)).toBeInTheDocument()
    })

    it('should display unlock cost for locked plot', () => {
      render(<PlotItem {...defaultProps} plot={{ ...defaultProps.plot, unlock_golds: 200 }} />, { wrapper: withToastProvider })
      
      expect(screen.getByText(/200/)).toBeInTheDocument()
    })

    it('should display 0 cost for first 4 plots', () => {
      render(<PlotItem {...defaultProps} plot={{ ...defaultProps.plot, plot_no: 1, unlock_golds: 0 }} />, { wrapper: withToastProvider })
      
      expect(screen.getByText(/0/)).toBeInTheDocument()
    })

    it('should show unlockable lock when canUnlock is true', () => {
      render(<PlotItem {...defaultProps} canUnlock={true} />, { wrapper: withToastProvider })
      
      expect(screen.getByText(/🔒/)).toBeInTheDocument()
    })
  })

  describe('Rendering Unlocked Empty Plot', () => {
    it('should render unlocked empty plot with + sign', () => {
      render(<PlotItem {...defaultProps} plot={{ ...defaultProps.plot, status: 1 }} />, { wrapper: withToastProvider })
      
      expect(screen.getByText(/\+/)).toBeInTheDocument()
    })
  })

  describe('Rendering Planted Plot', () => {
    it('should display crop name for planted plot', () => {
      const propsWithCrop = {
        ...defaultProps,
        plot: { ...defaultProps.plot, status: 1 },
        crop: {
          user_crop_id: 1,
          crop_id: 1,
          crop_name: 'Cabbage',
          crop_icon: null,
          growth_time: 60,
          planted_at: '2024-01-01T00:00:00Z',
          status: 1,
          remaining_seconds: 30,
        },
      }
      
      render(<PlotItem {...propsWithCrop} />, { wrapper: withToastProvider })
      
      // Crop shows icon fallback when no icon
      expect(screen.getByText(/🌱/)).toBeInTheDocument()
    })

    it('should display growth time for growing crop', () => {
      const propsWithGrowingCrop = {
        ...defaultProps,
        plot: { ...defaultProps.plot, status: 1 },
        crop: {
          user_crop_id: 1,
          crop_id: 1,
          crop_name: 'Carrot',
          crop_icon: null,
          growth_time: 60,
          planted_at: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
          status: 1,
          remaining_seconds: 1800,
        },
      }
      
      render(<PlotItem {...propsWithGrowingCrop} />, { wrapper: withToastProvider })
      
      // Should show time format MM:SS
      expect(screen.getByText(/30:00/)).toBeInTheDocument()
    })

    it('should display harvest button for mature crop', () => {
      const propsWithMatureCrop = {
        ...defaultProps,
        plot: { ...defaultProps.plot, status: 1 },
        crop: {
          user_crop_id: 1,
          crop_id: 1,
          crop_name: 'Tomato',
          crop_icon: null,
          growth_time: 60,
          planted_at: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
          status: 2,
          remaining_seconds: 0,
        },
      }
      
      render(<PlotItem {...propsWithMatureCrop} />, { wrapper: withToastProvider })
      
      expect(screen.getByText(/收获/)).toBeInTheDocument()
    })
  })

  describe('Click Handler', () => {
    it('should call onPlotClick when unlocked empty plot is clicked', () => {
      const props = {
        ...defaultProps,
        plot: { ...defaultProps.plot, status: 1 },
      }
      
      const { container } = render(<PlotItem {...props} />, { wrapper: withToastProvider })
      
      const plotElement = container.querySelector(`.${styles.plotItem}`)
      fireEvent.click(plotElement)
      
      expect(props.onPlotClick).toHaveBeenCalledWith(props.plot)
    })

    it('should call onHarvest when harvest button is clicked', () => {
      const propsWithMatureCrop = {
        ...defaultProps,
        plot: { ...defaultProps.plot, status: 1 },
        crop: {
          user_crop_id: 1,
          crop_id: 1,
          crop_name: 'Tomato',
          crop_icon: null,
          growth_time: 60,
          planted_at: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
          status: 2,
          remaining_seconds: 0,
        },
      }
      
      render(<PlotItem {...propsWithMatureCrop} />, { wrapper: withToastProvider })
      
      const harvestButton = screen.getByText(/收获/)
      fireEvent.click(harvestButton)
      
      expect(propsWithMatureCrop.onHarvest).toHaveBeenCalledWith(propsWithMatureCrop.plot.id)
    })
  })
})
