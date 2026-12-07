import { Timer, Percent, ShieldCheck } from 'lucide-react'
import styles from './Synergy.module.css'
import { pitchData } from '../data/pitchData'

const icons = { timer: Timer, percent: Percent, shield: ShieldCheck }

export default function Synergy() {
  const { title, items } = pitchData.synergy
  return (
    <section id="synergy" className="section">
      <div className="container">
        <p className="eyebrow">Переваги</p>
        <h2 className="sectionTitle">{title}</h2>
        <div className={styles.grid}>
          {items.map((it, i) => {
            const Icon = icons[it.icon]
            return (
              <article key={it.title} className={styles.card}>
                <div className={styles.top}>
                  <span className={styles.code}>CODE 0{i + 1}</span>
                  <Icon className={styles.icon} size={22} aria-hidden="true" />
                </div>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </article>
            )
          })}
        </div>
        <div className={`tint ${styles.band}`} aria-hidden="true">
          <img src="/images/work-sprinter.jpg" alt="" loading="lazy" style={{ objectPosition: '50% 62%' }} />
        </div>
      </div>
    </section>
  )
}
