import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import styles from './CapexTabs.module.css'
import { pitchData } from '../data/pitchData'
import { fmt as num } from '../data/calc'

const fmt = (n) => num(n) + ' zł'

export default function CapexTabs({ data = pitchData }) {
  const { tabs, total, note } = data.capex
  const [active, setActive] = useState(tabs[0].id)
  const tab = tabs.find((t) => t.id === active)

  return (
    <section id="capex" className="section">
      <div className="container">
        <p className="eyebrow">Кошторис CAPEX</p>
        <h2 className="sectionTitle">Кошторис запуску на {num(total)} PLN</h2>
        <p className="sectionLead">Кожна позиція має посилання на ринкову пропозицію, щоб ти міг перевірити ціни самостійно.</p>

        <aside className={styles.note}>
          <h3>{note.title}</h3>
          <p>{note.text}</p>
        </aside>

        <div className={styles.tabs} role="tablist" aria-label="Статті кошторису">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={t.id === active}
              aria-controls={`panel-${t.id}`}
              className={`${styles.tab} ${t.id === active ? styles.tabActive : ''}`}
              onClick={() => setActive(t.id)}
            >
              <span>{t.label}</span>
              <strong>{fmt(t.total)}</strong>
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`panel-${tab.id}`} aria-labelledby={`tab-${tab.id}`} className={styles.panel}>
          {tab.image && (
            <figure className={`tint ${styles.photo}`} aria-hidden="true">
              <img key={tab.id} src={tab.image.src} alt="" loading="lazy" style={{ objectPosition: tab.image.pos }} />
            </figure>
          )}
          <div className={styles.main}>
            {tab.requirements?.length > 0 && (
              <div className={styles.reqs}>
                <h3>Технічні вимоги у Польщі</h3>
                <ul>{tab.requirements.map((r) => <li key={r}>{r}</li>)}</ul>
              </div>
            )}
            <ul className={styles.list}>
              {tab.items.map((it) => (
                <li key={it.name} className={styles.row}>
                  <span className={styles.name}>{it.name}</span>
                  <span className={styles.price}>{fmt(it.price)}</span>
                  {it.url && (
                    <a className={styles.link} href={it.url} target="_blank" rel="noopener noreferrer">
                      {it.linkText} <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <p className={styles.sum}>Разом по розділу: <strong>{fmt(tab.total)}</strong></p>
          </div>
        </div>
      </div>
    </section>
  )
}
