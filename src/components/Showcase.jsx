import { useEffect, useRef } from 'react'
import styles from './Showcase.module.css'
import { pitchData } from '../data/pitchData'

export default function Showcase() {
  const { eyebrow, title, text, stats, media } = pitchData.showcase
  const video = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.current?.pause()
  }, [])

  return (
    <section id="brand" className="section">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="sectionTitle">{title}</h2>
        <p className="sectionLead">{text}</p>

        <ul className={styles.stats}>
          {stats.map((s) => (
            <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>
          ))}
        </ul>

        <div className={styles.grid}>
          {media.map((m) => (
            <figure key={m.src} className={styles.tile}>
              {m.type === 'video' ? (
                <video ref={video} className={styles.media} src={m.src} poster={m.poster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
              ) : (
                <img className={styles.media} src={m.src} alt={m.alt} loading="lazy" />
              )}
              <figcaption>{m.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
