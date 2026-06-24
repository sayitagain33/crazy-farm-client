import { useState, useEffect, useRef } from 'react'
import { useToast } from '@/components/Toast/ToastContext'
import styles from './PlotItem.module.less'

function formatTime(seconds) {
  if (seconds <= 0) return '00:00'
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

function getCropIconUrl(icon) {
  if (!icon) return null
  return `/static/images/${icon}`
}

export default function PlotItem({ plot, crop, canUnlock, onPlotClick, onHarvest, onUnlock }) {
  const toast = useToast()
  const [remainingSeconds, setRemainingSeconds] = useState(crop?.remaining_seconds || 0)
  const [showConfirm, setShowConfirm] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    if (crop && crop.status === 1 && remainingSeconds > 0) {
      timerRef.current = setInterval(() => {
        setRemainingSeconds(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [crop, remainingSeconds])

  useEffect(() => {
    if (crop) {
      setRemainingSeconds(crop.remaining_seconds)
    }
  }, [crop?.user_crop_id])

  const handleClick = () => {
    if (plot.status !== 1) {
      if (canUnlock) {
        setShowConfirm(true)
      } else {
        toast.warning('请先解锁前面的土地！')
      }
      return
    }
    if (crop) return
    onPlotClick(plot)
  }

  const handleUnlock = () => {
    onUnlock(plot.plot_no)
    setShowConfirm(false)
  }

  return (
    <>
      <div
        className={`
          ${styles.plotItem}
          ${plot.status === 1 ? styles.unlocked : styles.locked}
          ${plot.status === 0 && !canUnlock ? styles.lockedDisabled : ''}
          ${crop ? styles.hasCrop : ''}
          ${crop?.status === 2 || remainingSeconds <= 0 ? styles.ready : ''}
        `}
        onClick={handleClick}
      >
        <span className={styles.plotNumber}>#{plot.plot_no}</span>
        {plot.status === 1 ? (
          crop ? (
            <>
              {crop.crop_icon && getCropIconUrl(crop.crop_icon) ? (
                <img
                  src={getCropIconUrl(crop.crop_icon)}
                  alt={crop.crop_name}
                  className={styles.plotCropIcon}
                />
              ) : (
                <span className={`${styles.plotCropIcon} ${styles.fallback}`}>🌱</span>
              )}
              <span className={styles.plotCropStatus}>
                {crop.status === 2 || remainingSeconds <= 0 ? '✅' : formatTime(remainingSeconds)}
              </span>
              {(crop.status === 2 || remainingSeconds <= 0) && (
                <button
                  className={styles.btnHarvest}
                  onClick={(e) => {
                    e.stopPropagation()
                    onHarvest(plot.id)
                  }}
                >
                  收获
                </button>
              )}
            </>
          ) : (
            <span className={styles.plotEmpty}>+</span>
          )
        ) : (
          <>
            <span className={styles.plotLocked}>{canUnlock ? '🔒' : '🔐'}</span>
            <span className={styles.unlockCost}>{plot.unlock_golds}💰</span>
          </>
        )}
      </div>

      {/* 解锁确认弹窗 */}
      {showConfirm && plot.status === 0 && (
        <div className={styles.confirmModal} onClick={() => setShowConfirm(false)}>
          <div className={styles.confirmContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.confirmTitle}>解锁土地</div>
            <div className={styles.confirmMessage}>
              确定要花费 <span className={styles.cost}>{plot.unlock_golds}</span> 金币
              <br />
              解锁第 {plot.plot_no} 块土地吗？
            </div>
            <div className={styles.confirmButtons}>
              <button className={styles.btnCancel} onClick={() => setShowConfirm(false)}>
                取消
              </button>
              <button className={styles.btnConfirm} onClick={handleUnlock}>
                确定解锁
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}