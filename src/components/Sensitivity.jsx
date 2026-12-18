import styles from './Sensitivity.module.css'
import { fmt } from '../data/calc'

export default function Sensitivity({ data }) {
  const s = data.finance.sens
  if (!s) return null
  const net = (load, rate) => data.calc.plateauNet(load, rate)
  return (
    <section id="sensitivity" className="section">
      <div className="container">
        <p className="eyebrow">Чутливість</p>
        <h2 className="sectionTitle">Що буде, якщо завантаження чи ціна нормогодини інші</h2>
        <p className="sectionLead">
          Чистий прибуток на плато за місяць (після податку на прибуток), zł. Виділено наші два сценарії: базовий ({s.baseLoad}%, {s.rate} zł)
          і консервативний ({s.safeLoad}%, {s.rate} zł).
        </p>
        <div className={styles.wrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Завантаження</th>
                {s.rates.map((r) => <th key={r}>{r} zł за годину</th>)}
              </tr>
            </thead>
            <tbody>
              {s.loads.map((l) => (
                <tr key={l}>
                  <td>{l}%</td>
                  {s.rates.map((r) => {
                    const v = net(l, r)
                    const mark = r === s.rate && (l === s.baseLoad || l === s.safeLoad)
                    return <td key={r} className={`${v < 0 ? styles.neg : ''} ${mark ? styles.mark : ''}`}>{fmt(v)}</td>
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
