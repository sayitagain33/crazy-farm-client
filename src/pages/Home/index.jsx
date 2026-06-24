import { useAuth } from '../../context/AuthContext'
import { getGameData, harvestCrop, getGoldLogs, unlockPlot, getInventory } from '../../api'
import { useEffect, useState, useCallback, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePagination } from '../../hooks/usePagination'
import { useToast } from '@/components/Toast/ToastContext'
import { Header, LandBlock, GoldLogsModal, ShopModal } from './components'
import ShopContent from '../Shop/ShopContent'
import styles from './Home.module.less'

export default function Home() {
  const navigate = useNavigate()
  const { logout, notification, clearNotification, wsConnected } = useAuth()
  const toast = useToast()
  const [plots, setPlots] = useState([])
  const [crops, setCrops] = useState([])
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [actionLoading, setActionLoading] = useState(false)
  const [showGoldLogs, setShowGoldLogs] = useState(false)
  const [goldLogs, setGoldLogs] = useState([])
  const [selectedBizType, setSelectedBizType] = useState(null)
  const [showShopModal, setShowShopModal] = useState(false)
  const [isBatchMode, setIsBatchMode] = useState(false)
  const [selectedPlotId, setSelectedPlotId] = useState(null)
  const [inventoryCount, setInventoryCount] = useState(0)

  const {
    currentPage,
    pageSize,
    total,
    totalPages,
    goToPage,
    setPageSize,
    setTotal,
    reset
  } = usePagination(0, 20)

  // 创建一个 pagination 对象供组件使用
  const pagination = useMemo(() => ({
    total,
    pages: totalPages
  }), [total, totalPages])

  // 计算下一个可解锁的地块编号
  const nextUnlockPlotNo = useMemo(() => {
    if (plots.length === 0) return null
    // 找到所有已解锁的地块，找到最大的编号
    const unlockedPlots = plots.filter(p => p.status === 1)
    if (unlockedPlots.length === 0) return 1
    const maxUnlockedNo = Math.max(...unlockedPlots.map(p => p.plot_no))
    // 下一个可解锁的就是 maxUnlockedNo + 1
    return maxUnlockedNo + 1
  }, [plots])

  // 重新加载数据（带 loading）
  const loadData = useCallback(async (withLoading = true) => {
    if (withLoading) {
      setLoading(true)
    }
    setError(null)

    const timeoutId = setTimeout(() => {
      if (withLoading) {
        setError('请求超时，请检查后端服务是否启动')
        setLoading(false)
      }
    }, 10000)

    try {
      // 使用合并接口，一次获取所有数据
      const [data, inventory] = await Promise.all([
        getGameData(),
        getInventory()
      ])
      setPlots(data.plots || [])
      setCrops(data.crops || [])
      setUser(data.user)
      // 计算背包物品总数量
      const totalItems = (inventory || []).reduce((sum, item) => sum + (item.quantity || 0), 0)
      setInventoryCount(totalItems)
    } catch (err) {
      if (withLoading) {
        setError(err.message || '加载失败，请检查后端服务是否启动')
      }
    } finally {
      clearTimeout(timeoutId)
      if (withLoading) {
        setLoading(false)
      }
    }
  }, [])

  // 静默刷新数据（不带 loading，用于操作后刷新）
  const refreshData = useCallback(async () => {
    await loadData(false)
  }, [loadData])

  useEffect(() => {
    loadData()
  }, [loadData])

  const handlePlotClick = (plot) => {
    setSelectedPlotId(plot.id)
    setIsBatchMode(false)
    setShowShopModal(true)
  }

  const handleBatchPlantClick = () => {
    setIsBatchMode(true)
    setShowShopModal(true)
  }

  const handleShopModalClose = () => {
    setShowShopModal(false)
    setSelectedPlotId(null)
    setIsBatchMode(false)
  }

  const handlePlantSuccess = () => {
    handleShopModalClose()
    refreshData()
  }

  const handleHarvest = async (plotId) => {
    setActionLoading(true)
    try {
      await harvestCrop(plotId)
      await refreshData()
      toast.success('收获成功！')
    } catch (err) {
      toast.error(err.message || '收获失败')
    } finally {
      setActionLoading(false)
    }
  }

  const handleUnlock = async (plotNo) => {
    setActionLoading(true)
    try {
      await unlockPlot(plotNo)
      await refreshData()
      toast.success(`成功解锁第 ${plotNo} 块土地！`)
    } catch (err) {
      toast.error(err.message || '解锁失败')
    } finally {
      setActionLoading(false)
    }
  }

  const loadGoldLogs = useCallback(async (page = 1, bizType = null, size = 20) => {
    try {
      const result = await getGoldLogs({ page, page_size: size, biz_type: bizType })
      if (result && result.list) {
        setGoldLogs(result.list || [])
        setTotal(result.total || 0)
        goToPage(page)
      } else {
        setGoldLogs([])
        setTotal(0)
      }
    } catch (err) {
      toast.error(err.message || '获取金币日志失败')
    }
  }, [setTotal, goToPage, toast])

  const handleShowGoldLogs = async () => {
    reset()
    await loadGoldLogs(1, null, pageSize)
    setShowGoldLogs(true)
  }

  const handlePageChangeWithLogs = useCallback((page) => {
    goToPage(page)
    loadGoldLogs(page, selectedBizType, pageSize)
  }, [goToPage, loadGoldLogs, selectedBizType, pageSize])

  const handleBizTypeChange = useCallback((bizType) => {
    setSelectedBizType(bizType)
    reset()
    loadGoldLogs(1, bizType, pageSize)
  }, [reset, loadGoldLogs, pageSize])

  const handlePageSizeChangeWithLogs = useCallback((size) => {
    setPageSize(size)
    loadGoldLogs(1, selectedBizType, size)
  }, [setPageSize, loadGoldLogs, selectedBizType])

  if (loading) {
    return (
      <div className={styles.homePage}>
        <div className={styles.loadingContainer}>
          <p>加载中...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.homePage}>
        <div className={styles.errorContainer}>
          <div className={styles.errorIcon}>❌</div>
          <div className={styles.errorMessage}>{error}</div>
          <button className={styles.retryButton} onClick={loadData}>
            重试
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.homePage}>
      {notification && (
        <div className={styles.notificationToast} onClick={clearNotification}>
          <div className={styles.notificationIcon}>🔔</div>
          <div className={styles.notificationContent}>
            <div className={styles.notificationTitle}>作物成熟通知</div>
            <div className={styles.notificationMessage}>{notification.message}</div>
          </div>
          <button className={styles.notificationClose}>×</button>
        </div>
      )}

      <Header
        user={user}
        onLogout={logout}
        onShowGoldLogs={handleShowGoldLogs}
        navigate={navigate}
        wsConnected={wsConnected}
        inventoryCount={inventoryCount}
      />

      <main className={styles.content}>
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2>📍 我的土地</h2>
            <button className={styles.batchPlantBtn} onClick={handleBatchPlantClick}>
              📦 批量种植
            </button>
          </div>
          <div className={styles.landContainer}>
            <LandBlock
              title="🌱 第一区"
              plots={plots.slice(0, 12)}
              nextUnlockPlotNo={nextUnlockPlotNo}
              onPlotClick={handlePlotClick}
              onHarvest={handleHarvest}
              onUnlock={handleUnlock}
            />
            <LandBlock
              title="🌿 第二区"
              plots={plots.slice(12, 24)}
              nextUnlockPlotNo={nextUnlockPlotNo}
              onPlotClick={handlePlotClick}
              onHarvest={handleHarvest}
              onUnlock={handleUnlock}
            />
          </div>
        </section>
      </main>

      <GoldLogsModal
        show={showGoldLogs}
        goldLogs={goldLogs}
        selectedBizType={selectedBizType}
        currentPage={currentPage}
        pageSize={pageSize}
        pagination={pagination}
        onClose={() => setShowGoldLogs(false)}
        onBizTypeChange={handleBizTypeChange}
        onPageChange={handlePageChangeWithLogs}
        onPageSizeChange={handlePageSizeChangeWithLogs}
      />

      <ShopModal
        show={showShopModal}
        isBatchMode={isBatchMode}
        onClose={handleShopModalClose}
      >
        <ShopContent
          crops={crops}
          plotId={selectedPlotId}
          isBatchMode={isBatchMode}
          onPlantSuccess={handlePlantSuccess}
        />
      </ShopModal>
    </div>
  )
}