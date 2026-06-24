import styles from './ShopModal.module.less'

export default function ShopModal({
  show,
  isBatchMode,
  onClose,
  children
}) {
  if (!show) return null

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h3>🌾 {isBatchMode ? '批量种植' : '选择作物种植'}</h3>
          <button className={styles.modalClose} onClick={onClose}>×</button>
        </div>
        <div className={styles.modalBody}>
          {children}
        </div>
      </div>
    </div>
  )
}
