import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { getCrops } from '../../api'
import { useToast } from '@/components/Toast/ToastContext'
import ShopContent from './ShopContent'
import styles from './Shop.module.less'

function Shop() {
  const navigate = useNavigate()
  const location = useLocation()
  const [loading, setLoading] = useState(true)
  const [crops, setCrops] = useState([])
  const plotId = location.state?.plotId
  const toast = useToast()

  async function loadData() {
    try {
      setLoading(true)
      const cropsData = await getCrops()
      setCrops(cropsData)
    } catch (err) {
      toast.error(err.message || '加载失败')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handlePlantSuccess = () => {
    setTimeout(() => navigate('/'), 1000)
  }

  if (loading) {
    return (
      <div className={styles.shopPage}>
        <div className={styles.loading}>加载中...</div>
      </div>
    )
  }

  return (
    <div className={styles.shopPage}>
      <ShopContent
        crops={crops}
        plotId={plotId}
        onPlantSuccess={handlePlantSuccess}
        showBackButton={true}
        onBack={() => navigate('/')}
      />
    </div>
  )
}

export default Shop
