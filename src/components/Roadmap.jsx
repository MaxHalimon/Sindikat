import styles from './Roadmap.module.css'
import { pitchData } from '../data/pitchData'

export default function Roadmap({ data = pitchData }) {
  return (
    <section id="roadmap" className={`section ${styles.root}`}>
      <div className={`tint ${styles.bg}`} aria-hidden="true">
        <img src="/images/work-yellow.jpg" alt="" loading="lazy" style={{ objectPosition: '50% 55%' }} />
      </div>
      <div className={`container ${styles.inner}`}>
        <p className="eyebrow">План запуску</p>
        <h2 className="sectionTitle">{data.roadmapTitle}</h2>
        <ol className={styles.list}>
          {data.roadmap.map((s) => (
            <li key={s.weeks} className={styles.step}>
              <span className={styles.weeks}>{s.weeks}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
