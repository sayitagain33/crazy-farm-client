import styles from './Header.module.less'

export default function Header({ user, onLogout, onShowGoldLogs, navigate, wsConnected, inventoryCount = 0 }) {
  return (
    <header className={styles.header}>
      <div className={styles.headerTop}>
        <div className={styles.headerLeft}>
          <h1>🌻 我的农场</h1>
          <span className={`${styles.wsStatus} ${wsConnected ? styles.connected : styles.disconnected}`}>
            {wsConnected ? '🟢 在线' : '🔴 离线'}
          </span>
        </div>
        <div className={styles.headerRight}>
          <button onClick={() => navigate('/shop')} className={styles.btnShop}>
            🌾 商店
          </button>
          <button onClick={() => navigate('/inventory')} className={styles.btnInventory}>
            🎒 背包
            {inventoryCount > 0 && (
              <span className={styles.badge}>{inventoryCount > 99 ? '99+' : inventoryCount}</span>
            )}
          </button>
          <button onClick={onLogout} className={styles.btnLogout}>退出</button>
        </div>
      </div>
      <div className={styles.headerBottom}>
        <div className={styles.userNickname}>
          <span className={styles.nicknameLabel}>👤</span>
          <span className={styles.nicknameValue}>{user?.nickname || user?.username || '农场主'}</span>
        </div>
        <div className={styles.userStats}>
          <span className={styles.gold}>💰 {user?.gold?.toLocaleString() || 0} 金币</span>
          <span className={styles.level}>⭐ Lv.{user?.level || 1}</span>
          <button className={styles.btnGoldLogs} onClick={onShowGoldLogs}>
            📜 日志
          </button>
        </div>
      </div>
    </header>
  )
}