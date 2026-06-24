import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getInventory, sellItem } from '../../api'
import styles from './Inventory.module.less'

function Inventory() {
  const navigate = useNavigate()
  const [inventory, setInventory] = useState([])
  const [loading, setLoading] = useState(true)
  const [notification, setNotification] = useState('')
  const [sellingId, setSellingId] = useState(null)

  function getCropIconUrl(icon) {
    if (!icon) return null
    return `/static/images/${icon}`
  }

  async function loadData() {
    try {
      setLoading(true)
      const data = await getInventory()
      setInventory(data || [])
    } catch (err) {
      setNotification(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  async function handleSell(inventoryId) {
    setSellingId(inventoryId)
    try {
      const result = await sellItem(inventoryId)
      setNotification(`卖出 ${result.crop_name} x${result.quantity}，获得 ${result.earned_gold} 金币！`)
      await loadData()
    } catch (err) {
      setNotification(err.message)
    } finally {
      setSellingId(null)
    }
  }

  if (loading) {
    return (
      <div className={styles.inventoryPage}>
        <div className={styles.loading}>加载中...</div>
      </div>
    )
  }

  return (
    <div className={styles.inventoryPage}>
      <header className={styles.header}>
        <button className={styles.backBtn} onClick={() => navigate('/')}>
          ← 返回农场
        </button>
        <h1>🎒 我的背包</h1>
        <div></div>
      </header>

      {notification && (
        <div className={styles.notification}>{notification}</div>
      )}

      {inventory.length === 0 ? (
        <div className={styles.empty}>
          <p>背包空空如也</p>
          <p>去农场收获作物吧！</p>
        </div>
      ) : (
        <div className={styles.inventoryGrid}>
          {inventory.map((item) => (
            <div key={item.id} className={styles.inventoryItem}>
              <div className={styles.quantityBadge}>x{item.quantity}</div>
              {getCropIconUrl(item.icon) ? (
                <img
                  src={getCropIconUrl(item.icon)}
                  alt={item.crop_name}
                  className={styles.cropIcon}
                />
              ) : (
                <span className={styles.cropIconFallback}>🌱</span>
              )}
              <h3>{item.crop_name}</h3>
              <div className={styles.priceRow}>
                <div className={styles.priceItem}>
                  <div className={styles.priceValue}>{item.sell_gold}</div>
                  <span className={styles.priceLabel}>单价</span>
                </div>
                <div className={styles.priceDivider}></div>
                <div className={styles.priceItem}>
                  <div className={styles.priceValue}>{item.sell_gold * item.quantity}</div>
                  <span className={styles.priceLabel}>总计</span>
                </div>
              </div>
              <button
                className={styles.sellBtn}
                onClick={() => handleSell(item.id)}
                disabled={sellingId === item.id}
              >
                {sellingId === item.id ? '卖出中...' : '卖出全部'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Inventory