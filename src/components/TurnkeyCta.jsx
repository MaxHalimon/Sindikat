import { ArrowRight } from 'lucide-react'
import styles from './TurnkeyCta.module.css'
import { turnkeyData } from '../data/turnkeyData'
import { pitchData } from '../data/pitchData'
import { fmt } from '../data/calc'
import { navigate } from '../nav'

export default function TurnkeyCta() {
  const a = pitchData.summary
  const b = turnkeyData.summary
  return (
    <section id="turnkey" className="section">
      <div className="container">
        <div className={styles.box}>
          <div>
            <p className="eyebrow">Альтернатива</p>
            <h2 className="sectionTitle">Є швидший шлях: готове СТО в оренду</h2>
            <p className="sectionLead">
              Замість обладнання з нуля можна взяти в оренду діючий автосервіс у густонаселеному районі Гданська. Стартові вкладення
              ≈ {fmt(b.capex)} zł замість ≈ {fmt(a.capex)} zł, відкриття за кілька тижнів. Окремий розрахунок на тих самих припущеннях.
            </p>
            <a className="btn btnPrimary" href="/turnkey" onClick={(e) => { e.preventDefault(); navigate('/turnkey') }}>
              Переглянути варіант оренди готового СТО <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
