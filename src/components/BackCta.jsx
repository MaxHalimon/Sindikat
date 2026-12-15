import { ArrowLeft } from 'lucide-react'
import styles from './TurnkeyCta.module.css'
import { turnkeyData } from '../data/turnkeyData'
import { pitchData } from '../data/pitchData'
import { fmt } from '../data/calc'
import { navigate } from '../nav'

export default function BackCta() {
  const a = pitchData.summary
  const b = turnkeyData.summary
  return (
    <section id="main-variant" className="section">
      <div className="container">
        <div className={styles.box}>
          <div>
            <p className="eyebrow">Основний варіант</p>
            <h2 className="sectionTitle">Власне СТО з нуля</h2>
            <p className="sectionLead">
              Свій автосервіс із власним обладнанням: стартові вкладення ≈ {fmt(a.capex)} zł замість ≈ {fmt(b.capex)} zł, але все обладнання
              лишається нашою власністю. Окремий розрахунок на тих самих припущеннях.
            </p>
            <a className="btn btnPrimary" href="/" onClick={(e) => { e.preventDefault(); navigate('/') }}>
              <ArrowLeft size={18} aria-hidden="true" /> Основний варіант: власне СТО з нуля
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
