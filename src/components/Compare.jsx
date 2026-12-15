import styles from './Compare.module.css'
import { fmt } from '../data/calc'

const months = (n) => (n == null ? 'понад 36 міс.' : `${n} міс.`)
const zl = (n) => `${fmt(n)} zł`

export default function Compare({ main, tk }) {
  const a = main.summary
  const b = tk.summary
  const rows = [
    ['Час до відкриття', 'близько 60 днів', 'близько 4 тижнів'],
    ['Стартові вкладення (кошторис)', zl(a.capex), zl(b.capex)],
    ['Пікова потреба в коштах (консервативний сценарій)', zl(a.capex + a.peakSafe), zl(b.capex + b.peakSafe)],
    ['Постійні витрати на місяць', zl(a.fixedMonthly), zl(b.fixedMonthly)],
    ['Прибуток на плато, базовий сценарій', zl(a.netBase) + ' / міс', zl(b.netBase) + ' / міс'],
    ['Прибуток на плато, консервативний сценарій', zl(a.netSafe) + ' / міс', zl(b.netSafe) + ' / міс'],
    ['Окупність, базовий / консервативний', `${months(a.beBase)} / ${months(a.beSafe)}`, `${months(b.beBase)} / ${months(b.beSafe)}`],
  ]
  return (
    <section id="compare" className="section">
      <div className="container">
        <p className="eyebrow">Порівняння</p>
        <h2 className="sectionTitle">Власне СТО з нуля чи готове СТО в оренду</h2>
        <p className="sectionLead">
          Припущення про завантаження, ціни, зарплати й маржу в обох варіантах однакові. Різниця в тому, що у готовому СТО ми не купуємо
          обладнання, зате платимо вищу оренду й природний знос інструменту.
        </p>
        <div className={styles.wrap}>
          <table className={styles.table}>
            <thead>
              <tr><th></th><th>Власне СТО з нуля</th><th>Готове СТО в оренду</th></tr>
            </thead>
            <tbody>
              {rows.map(([label, x, y]) => (
                <tr key={label}><td>{label}</td><td>{x}</td><td className={styles.hl}>{y}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
