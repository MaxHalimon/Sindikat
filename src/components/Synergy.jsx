import { Timer, Percent, ShieldCheck, Megaphone } from 'lucide-react'
import styles from './Synergy.module.css'
import { pitchData } from '../data/pitchData'

const icons = { timer: Timer, percent: Percent, shield: ShieldCheck, megaphone: Megaphone }

export default function Synergy({ data = pitchData }) {
  const { title, items } = data.synergy
  return (
    <section id="synergy" className="section">
      <div className="container">
        <p className="eyebrow">Переваги</p>
        <h2 className="sectionTitle">{title}</h2>
        <div className={styles.grid}>
          {items.map((it) => {
            const Icon = icons[it.icon]
            return (
              <article key={it.title} className={styles.card}>
                <div className={styles.top}>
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
