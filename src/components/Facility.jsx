import { ExternalLink } from 'lucide-react'
import styles from './Facility.module.css'

export default function Facility({ data }) {
  const f = data.facility
  return (
    <section id="facility" className="section">
      <div className="container">
        <p className="eyebrow">Об’єкт</p>
        <h2 className="sectionTitle">{f.title}</h2>
        <p className="sectionLead">{f.intro}</p>

        <div className={styles.grid}>
          <article className={styles.basis}>
            <span className={styles.label}>{f.basis.label}</span>
            <h3>{f.basis.title}</h3>
            <p>{f.basis.text}</p>
            <a className="btn btnPrimary" href={f.basis.url} target="_blank" rel="noopener noreferrer">
              {f.basis.linkText} <ExternalLink size={16} aria-hidden="true" />
            </a>
          </article>
          <div className={styles.costs}>
            <h3>{f.costsTitle}</h3>
            <ul>
              {f.costs.map((c) => (
                <li key={c.label}><span>{c.label}</span><strong>{c.value}</strong></li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.check}>
          <h3>{f.checklistTitle}</h3>
          <ul>{f.checklist.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
        <p className={styles.note}>{f.note}</p>
      </div>
    </section>
  )
}
