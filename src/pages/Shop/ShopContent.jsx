import { useState } from 'react'
import { plantCrop, batchPlantCrop } from '../../api'
import { useToast } from '@/components/Toast/ToastContext'
import styles from './ShopContent.module.less'

export default function ShopContent({
  crops,
  plotId,
  isBatchMode = false,
  onPlantSuccess,
  showBackButton = false,
  onBack
}) {
  const [plantingId, setPlantingId] = useState(null)
  const [batchPlantingId, setBatchPlantingId] = useState(null)
  const toast = useToast()

  function getCropIconUrl(icon) {
    if (!icon) return null
    return `/static/images/${icon}`
  }

  // 格式化时间显示
  function formatTime(seconds) {
    if (seconds < 60) {
      return `${seconds}秒`
    }
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    if (secs === 0) {
      return `${minutes}分`
    }
    return `${minutes}分${secs}秒`
  }

  async function handleBuy(crop) {
    if (!plotId) {
      toast.warning('请先选择一块土地')
      return
    }

    setPlantingId(crop.id)
    try {
      await plantCrop(plotId, crop.id)
      toast.success(`成功种植 ${crop.name}！`)
      onPlantSuccess?.()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setPlantingId(null)
    }
  }

  async function handleBatchPlant(crop) {
    setBatchPlantingId(crop.id)
    try {
      const result = await batchPlantCrop(crop.id)
      if (result.success_count > 0) {
        toast.success(`成功批量种植 ${result.success_count} 个 ${crop.name}！`)
        onPlantSuccess?.()
      } else {
        toast.warning(result.errors?.[0] || '没有可用的空余土地')
      }
    } catch (err) {
      toast.error(err.message)
    } finally {
      setBatchPlantingId(null)
    }
  }

  return (
    <div className={styles.shopContent}>
      {showBackButton && (
        <header className={styles.header}>
          <button className={styles.backBtn} onClick={onBack}>
            ← 返回农场
          </button>
          <h1>🌾 作物商店</h1>
          <div></div>
        </header>
      )}

      <div className={styles.shopGrid}>
        {crops.map((crop) => (
          <div key={crop.id} className={styles.shopItem}>
            <div className={styles.timeBadge}>⏱ {formatTime(crop.grow_seconds)}</div>
            {getCropIconUrl(crop.icon) ? (
              <img
                src={getCropIconUrl(crop.icon)}
                alt={crop.name}
                className={styles.cropIcon}
              />
            ) : (
              <span className={styles.cropIconFallback}>🌱</span>
            )}
            <h3>{crop.name}</h3>
            <div className={styles.priceRow}>
              <div className={styles.priceItem}>
                <div className={styles.priceValue}>{crop.seed_price}</div>
                <span className={styles.priceLabel}>种子</span>
              </div>
              <div className={styles.priceDivider}></div>
              <div className={styles.priceItem}>
                <div className={styles.priceValue}>{crop.sell_price || crop.base_reward_gold}</div>
                <span className={styles.priceLabel}>收获</span>
              </div>
            </div>
            {isBatchMode ? (
              <button
                className={`${styles.buyBtn} ${styles.batchBtn}`}
                onClick={() => handleBatchPlant(crop)}
                disabled={batchPlantingId === crop.id}
              >
                {batchPlantingId === crop.id ? '种植中...' : '批量购买并种植'}
              </button>
            ) : (
              <button
                className={styles.buyBtn}
                onClick={() => handleBuy(crop)}
                disabled={!plotId || plantingId === crop.id}
              >
                {plantingId === crop.id ? '种植中...' : plotId ? '购买并种植' : '请先选择土地'}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
