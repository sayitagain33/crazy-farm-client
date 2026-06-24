import Pagination from '../../../components/Pagination'
import styles from './GoldLogsModal.module.less'

export default function GoldLogsModal({
  show,
  goldLogs,
  selectedBizType,
  currentPage,
  pageSize,
  pagination,
  onClose,
  onBizTypeChange,
  onPageChange,
  onPageSizeChange
}) {
  if (!show) return null

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h3>📜 金币日志</h3>
          <button className={styles.modalClose} onClick={onClose}>×</button>
        </div>

        <div className={styles.modalFilters}>
          <div className={styles.filterGroup}>
            <span className={styles.filterLabel}>类型筛选:</span>
            <select
              value={selectedBizType || ''}
              onChange={(e) => onBizTypeChange(e.target.value ? Number(e.target.value) : null)}
              className={styles.filterSelect}
            >
              <option value="">全部类型</option>
              <option value="1">初始赠送</option>
              <option value="2">种植支出</option>
              <option value="3">收获收入</option>
              <option value="4">任务奖励</option>
              <option value="5">系统补偿</option>
              <option value="6">解锁土地</option>
            </select>
          </div>
        </div>

        <div className={styles.modalBody}>
          {goldLogs.length === 0 ? (
            <div className={styles.emptyLogs}>暂无金币日志</div>
          ) : (
            goldLogs.map((log) => (
              <div key={log.id} className={styles.logItem}>
                <div className={styles.logLeft}>
                  <div className={styles.logType}>{log.biz_type_name}</div>
                  <div className={styles.logRemark}>{log.remark}</div>
                  <div className={styles.logTime}>
                    {new Date(log.created_at).toLocaleString()}
                  </div>
                </div>
                <div className={styles.logRight}>
                  <div className={log.change_amount >= 0 ? styles.logIncome : styles.logExpense}>
                    {log.change_amount >= 0 ? '+' : ''}{log.change_amount}
                  </div>
                  <div className={styles.logBalance}>
                    余额: {log.balance_after}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {pagination.total > 0 && (
          <Pagination
            currentPage={currentPage}
            pageSize={pageSize}
            total={pagination.total}
            totalPages={pagination.pages}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
          />
        )}
      </div>
    </div>
  )
}