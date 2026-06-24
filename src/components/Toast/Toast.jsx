import { useEffect } from 'react'
import styles from './Toast.module.less'

export default function Toast({ message, type = 'info', onClose, duration = 3000 }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, duration)
    return () => clearTimeout(timer)
  }, [duration, onClose])

  const iconMap = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️'
  }

  const typeStyles = {
    success: styles.toastSuccess,
    error: styles.toastError,
    warning: styles.toastWarning,
    info: styles.toastInfo
  }

  return (
    <div className={`${styles.toastContainer} ${typeStyles[type]}`}>
      <span className={styles.toastIcon}>{iconMap[type]}</span>
      <span className={styles.toastMessage}>{message}</span>
      <button className={styles.toastClose} onClick={onClose}>✕</button>
    </div>
  )
}