import PlotItem from './PlotItem'
import styles from './LandBlock.module.less'

export default function LandBlock({ title, plots, nextUnlockPlotNo, onPlotClick, onHarvest, onUnlock }) {
  return (
    <div className={styles.landBlock}>
      <div className={styles.landBlockTitle}>{title}</div>
      <div className={styles.plotsGrid}>
        {plots.map((plot) => {
          const canUnlock = plot.status === 0 && plot.plot_no === nextUnlockPlotNo
          return (
            <PlotItem
              key={plot.id}
              plot={plot}
              crop={plot.crop}
              canUnlock={canUnlock}
              onPlotClick={onPlotClick}
              onHarvest={onHarvest}
              onUnlock={onUnlock}
            />
          )
        })}
      </div>
    </div>
  )
}