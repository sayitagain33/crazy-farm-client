import styles from './Pagination.module.less'

export default function Pagination({
  currentPage,
  pageSize,
  total,
  totalPages,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 20, 50]
}) {
  const canGoPrev = currentPage > 1
  const canGoNext = totalPages > 0 && currentPage < totalPages

  return (
    <div className={styles.paginationContainer}>
      <div className={styles.paginationLeft}>
        <span className={styles.paginationInfo}>
          共 {total.toLocaleString()} 条记录，第 {currentPage} / {totalPages} 页
        </span>
      </div>
      <div className={styles.paginationRight}>
        <div className={styles.pageSizeSelector}>
          <span className={styles.pageSizeLabel}>每页:</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className={styles.pageSizeSelect}
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size}条
              </option>
            ))}
          </select>
        </div>
        <div className={styles.paginationButtons}>
          <button
            className={styles.paginationBtn}
            disabled={!canGoPrev}
            onClick={() => onPageChange(currentPage - 1)}
          >
            上一页
          </button>
          <button
            className={styles.paginationBtn}
            disabled={!canGoNext}
            onClick={() => onPageChange(currentPage + 1)}
          >
            下一页
          </button>
        </div>
      </div>
    </div>
  )
}