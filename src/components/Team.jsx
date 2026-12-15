import { UserCog, Wrench, ClipboardList } from 'lucide-react'
import styles from './Team.module.css'
import { pitchData } from '../data/pitchData'

const icons = { manager: UserCog, mechanic: Wrench, reception: ClipboardList }

export default function Team({ data = pitchData }) {
  const { title, intro, roles } = data.team
  return (
    <section id="team" className="section">
      <div className="container">
        <p className="eyebrow">Команда</p>
        <h2 className="sectionTitle">{title}</h2>
        <p className="sectionLead">{intro}</p>
        <div className={styles.grid}>
          {roles.map((r) => {
            const Icon = icons[r.icon]
            return (
              <article key={r.title} className={styles.card}>
                <div className={styles.top}>
                  <span className={styles.count}>× {r.count}</span>
                  <Icon className={styles.icon} size={22} aria-hidden="true" />
                </div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
