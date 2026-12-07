import { useEffect, useRef, useState } from 'react'
import { Send, MessageCircle, Phone, Check, Volume2, VolumeX } from 'lucide-react'
import styles from './Footer.module.css'
import { pitchData } from '../data/pitchData'

const icons = { telegram: Send, whatsapp: MessageCircle, phone: Phone }

export default function Footer() {
  const { next, contacts, brand, author } = pitchData
  const video = useRef(null)
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(false)

  // Відео стартує без звуку. Звук вмикається кнопкою в куті екрана.
  useEffect(() => {
    const v = video.current
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    v.muted = true
    v.play().then(() => setPlaying(true)).catch(() => {})
  }, [])

  const toggle = () => {
    const v = video.current
    if (!v) return
    if (v.paused) {
      v.muted = false
      v.play().then(() => setPlaying(true)).catch(() => {})
      setMuted(false)
    } else {
      v.muted = !v.muted
      setMuted(v.muted)
    }
  }

  return (
    <footer id="contact" className={styles.footer}>
      <div className={`container ${styles.layout}`}>
        <div>
          <p className="eyebrow">Контакт</p>
          <h2 className="sectionTitle">Наступні кроки перед зустріччю</h2>
          <ul className={styles.steps}>
            {next.map((n) => <li key={n}><Check size={18} aria-hidden="true" /> {n}</li>)}
          </ul>
          <div className={styles.actions}>
            {contacts.map((c, i) => {
              const Icon = icons[c.type]
              return (
                <a key={c.type} href={c.href} className={`btn ${i === 0 ? 'btnPrimary' : ''}`} target={c.type === 'phone' ? undefined : '_blank'} rel="noopener noreferrer">
                  <Icon size={18} aria-hidden="true" /> {c.label}
                </a>
              )
            })}
          </div>
        </div>
        <figure className={styles.video}>
          <video ref={video} src="/video/bmw-cinematic.mp4" poster="/video/bmw-cinematic.jpg" loop playsInline preload="auto" aria-hidden="true" />
        </figure>
      </div>
      <div className="container">
        <p className={styles.small}>{brand.name} // {brand.tag}. Конфіденційна презентація створена {author}</p>
      </div>
      <button type="button" data-sound-toggle className={styles.sound} onClick={toggle} aria-label={!playing ? 'Увімкнути відео зі звуком' : muted ? 'Увімкнути звук' : 'Вимкнути звук'}>
        {muted || !playing ? <VolumeX size={20} aria-hidden="true" /> : <Volume2 size={20} aria-hidden="true" />}
      </button>
    </footer>
  )
}
