import { useEffect, useRef, useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import styles from './PartnershipCards.module.css'
import { pitchData } from '../data/pitchData'

function Block({ title, children }) {
  return (
    <section className={styles.block}>
      <h4>{title}</h4>
      {children}
    </section>
  )
}

const List = ({ items, ordered }) => {
  const Tag = ordered ? 'ol' : 'ul'
  return <Tag className={styles.list}>{items.map((t) => <li key={t}>{t}</li>)}</Tag>
}

export default function PartnershipCards({ data = pitchData }) {
  const { models } = data
  const [openId, setOpenId] = useState(null)
  const dialog = useRef(null)
  const body = useRef(null)
  const idx = models.findIndex((m) => m.id === openId)
  const model = models[idx]

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (openId && !d.open) {
      d.showModal()
      document.body.style.overflow = 'hidden'
    }
    if (!openId && d.open) d.close()
    if (openId) body.current?.scrollTo(0, 0)
  }, [openId])

  useEffect(() => () => { document.body.style.overflow = '' }, [])

  const close = () => {
    setOpenId(null)
    document.body.style.overflow = ''
  }
  const go = (step) => setOpenId(models[(idx + step + models.length) % models.length].id)
  const d = model?.details

  return (
    <section id="models" className="section">
      <div className="container">
        <p className="eyebrow">Варіанти співпраці</p>
        <h2 className="sectionTitle">4 моделі співпраці</h2>
        <p className="sectionLead">Натисни на будь-який варіант аби ознайомитись подробно</p>
        <div className={styles.grid}>
          {models.map((m) => (
            <button key={m.id} type="button" className={styles.card} onClick={() => setOpenId(m.id)} aria-haspopup="dialog">
              <h3>{m.title}</h3>
              <strong className={styles.key}>{m.key}</strong>
              {m.ownerBenefit && (
                <p className={styles.benefit}><span>Головна вигода для тебе:</span> {m.ownerBenefit}</p>
              )}
              <p>{m.text}</p>
              <span className={styles.more}>Детальніше <ChevronRight size={16} aria-hidden="true" /></span>
            </button>
          ))}
        </div>
      </div>

      <dialog ref={dialog} className={styles.dialog} onClose={close} onClick={(e) => { if (e.target === e.currentTarget) close() }} aria-labelledby="model-title">
        {model && (
          <div className={styles.shell}>
            <header className={styles.head}>
              <div>
                <p className="eyebrow">Модель {idx + 1} з {models.length}</p>
                <h3 id="model-title">{model.title}</h3>
                <p className={styles.headKey}>{model.key}</p>
                {model.ownerBenefit && (
                  <p className={styles.headBenefit}><span>Головна вигода для тебе:</span> {model.ownerBenefit}</p>
                )}
              </div>
              <button type="button" className={styles.close} onClick={close} aria-label="Закрити"><X size={20} aria-hidden="true" /></button>
            </header>

            <div className={styles.body} ref={body}>
              <p className={styles.lead}>{d.summary}</p>
              <Block title="Як це працює"><List ordered items={d.how} /></Block>
              <Block title="Гроші: хто що вкладає і що отримує"><List items={d.money} /></Block>
              {d.kpi && <Block title="Приклад матриці KPI"><List items={d.kpi} /></Block>}
              <Block title="Приклад із цифрами">
                <table className={styles.table}>
                  <tbody>
                    {d.example.rows.map(([a, b]) => (
                      <tr key={a} className={b ? '' : styles.sub}>
                        <td>{a}</td>
                        <td>{b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className={styles.note}>{d.example.note}</p>
              </Block>
              <Block title="Хто чим керує"><List items={d.rights} /></Block>
              <div className={styles.cols}>
                <Block title="Плюси"><List items={d.pros} /></Block>
                <Block title="Мінуси і ризики"><List items={d.cons} /></Block>
              </div>
              <Block title="Що треба зафіксувати в договорі"><List items={d.contract} /></Block>
              <Block title="Кому підходить"><p>{d.forWhom}</p></Block>
              <p className={styles.disclaimer}>Приклади розраховані на базовий сценарій фінансової моделі. Юридичні та податкові деталі оформлюються з польським юристом і бухгалтером.</p>
            </div>

            <footer className={styles.nav}>
              <button type="button" className="btn" onClick={() => go(-1)}><ChevronLeft size={16} aria-hidden="true" /> Попередня</button>
              <button type="button" className="btn" onClick={() => go(1)}>Наступна <ChevronRight size={16} aria-hidden="true" /></button>
            </footer>
          </div>
        )}
      </dialog>
    </section>
  )
}
