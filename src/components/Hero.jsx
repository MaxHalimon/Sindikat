import styles from './Hero.module.css'
import { pitchData } from '../data/pitchData'

export default function Hero({ data = pitchData }) {
  const { title, text, kpis } = data.hero
  return (
    <section id="top" className={styles.hero}>
      <div className="container">
        <div className={styles.copy}>
          <p className="eyebrow">Нова локація · Гданськ</p>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.text}>{text}</p>
          <div className={styles.actions}>
            <a className="btn btnPrimary" href="#capex">Дивитись кошторис</a>
            <a className="btn" href="#models">Варіанти співпраці</a>
          </div>
        </div>
        <div className={`tint ${styles.photo}`} aria-hidden="true">
          <div className="tintBg" style={{ backgroundImage: 'url(/images/hero.jpg)' }} />
          <span className={styles.fade} />
        </div>
        <ul className={styles.kpis}>
          {kpis.map((k) => (
            <li key={k.label} className={styles.kpi}>
              <strong>{k.value}</strong>
              <span>{k.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
