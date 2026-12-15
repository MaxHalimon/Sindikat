import styles from './Header.module.css'
import { pitchData } from '../data/pitchData'

export default function Header({ data = pitchData }) {
  const { brand, nav } = data
  const n = brand.name
  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <a href="#top" className={styles.logo} aria-label={brand.name}>
          <img src="/logo.svg" alt="" width="34" height="37" />
          <span className={styles.word}>{n.slice(0, 5)}<b>{n[5]}</b>{n.slice(6)}</span>
          <span className={styles.tag}>{brand.tag}</span>
        </a>
        <nav className={styles.nav} aria-label="Розділи">
          {nav.map((i) => <a key={i.href} href={i.href}>{i.label}</a>)}
        </nav>
        <a className="btn btnPrimary" href="#contact">Пропозиція</a>
      </div>
    </header>
  )
}
