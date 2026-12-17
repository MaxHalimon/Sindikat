import { useMemo, useState } from 'react'
import styles from './FinancialModel.module.css'
import { pitchData } from '../data/pitchData'
import { fmt, peakDeficit } from '../data/calc'

export default function FinancialModel({ data = pitchData }) {
  const { investment, scenarios } = data.finance
  const [scId, setScId] = useState(scenarios[0].id)
  const sc = scenarios.find((s) => s.id === scId)

  // розрахунок живе в data/calc.js, щоб цифри збігалися з усіма іншими місцями сайту
  const sim = useMemo(() => data.calc.simulate(sc.load), [sc, data]) // 36 місяців, щоб знайти окупність
  const rows = sim.rows.slice(0, 12)
  const breakEven = sim.breakEven
  const deficit = peakDeficit(sim.rows)

  const maxV = Math.max(rows[rows.length - 1].cum, investment) * 1.05
  const last = rows[rows.length - 1]
  const recovered = Math.min(100, Math.max(0, (last.cum / investment) * 100))

  return (
    <section id="finance" className="section">
      <div className="container">
        <p className="eyebrow">Фінансова модель</p>
        <h2 className="sectionTitle">Фінансова модель: місяці 1–12</h2>
        <p className="sectionLead">Розрахунок не остаточний, я брав цифри з відкритих джерел, розумію що реальні цифри можуть дещо відрізнятися. Графік усереднений і наочний.</p>

        {data.finance.how && (
          <aside className={styles.how}>
            <h3>{data.finance.how.title}</h3>
            <ul>{data.finance.how.items.map((t) => <li key={t}>{t}</li>)}</ul>
          </aside>
        )}

        <div className={styles.switch} role="group" aria-label="Сценарій">
          {scenarios.map((s) => (
            <button key={s.id} aria-pressed={s.id === scId} className={`${styles.opt} ${s.id === scId ? styles.optActive : ''}`} onClick={() => setScId(s.id)}>
              {s.label}
            </button>
          ))}
        </div>

        <div className={styles.summary}>
          <div><span>Окупність</span><strong>{breakEven ? `${breakEven}-й місяць` : 'понад 36 міс.'}</strong></div>
          <div><span>Чистий прибуток при виході на плато</span><strong>{fmt(last.net)} PLN/міс</strong></div>
          <div><span>Повернено за 12 місяців</span><strong>{fmt(last.cum)} PLN</strong></div>
          <div><span>Пікова потреба в коштах (кошторис + дефіцит перших місяців)</span><strong>{fmt(investment + deficit)} PLN</strong></div>
        </div>

        <div className={styles.progress} aria-label={`Повернуто ${Math.round(recovered)}% інвестицій`}>
          <div className={styles.progressFill} style={{ width: `${recovered}%` }} />
        </div>

        <div className={styles.chart} role="img" aria-label="Накопичений чистий прибуток за місяцями порівняно з інвестиціями">
          <div className={styles.line} style={{ bottom: `${(investment / maxV) * 100}%` }}><span>{fmt(investment)} PLN</span></div>
          {rows.map((r) => (
            <div key={r.month} className={styles.col}>
              <div className={`${styles.bar} ${r.balance >= 0 ? styles.barGood : ''}`} style={{ height: `${Math.max(1.5, (Math.max(r.cum, 0) / maxV) * 100)}%` }} />
              <span className={styles.tick}>{r.month}</span>
            </div>
          ))}
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr><th>Місяць</th><th>Завантаження</th><th>Валовий дохід</th><th>Витрати</th><th>Податок</th><th>Чистий прибуток</th><th>Баланс інвестицій</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.month} className={r.month === breakEven ? styles.be : ''}>
                  <td>{r.month}</td>
                  <td>{r.load}%</td>
                  <td>{fmt(r.gross)}</td>
                  <td>{fmt(r.costs)}</td>
                  <td>{fmt(r.tax)}</td>
                  <td>{fmt(r.net)}</td>
                  <td className={r.balance >= 0 ? styles.pos : styles.neg}>{fmt(r.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.note}>Усі суми в PLN. Рядок із зеленою підсвіткою показує місяць виходу в плюс.</p>
      </div>
    </section>
  )
}
