import { ArrowLeft } from 'lucide-react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Synergy from '../components/Synergy'
import Facility from '../components/Facility'
import CapexTabs from '../components/CapexTabs'
import Compare from '../components/Compare'
import FinancialModel from '../components/FinancialModel'
import Sensitivity from '../components/Sensitivity'
import Team from '../components/Team'
import PartnershipCards from '../components/PartnershipCards'
import Roadmap from '../components/Roadmap'
import BackCta from '../components/BackCta'
import Footer from '../components/Footer'
import { turnkeyData as tk } from '../data/turnkeyData'
import { pitchData as main } from '../data/pitchData'
import { navigate } from '../nav'
import styles from './TurnkeyPage.module.css'

export default function TurnkeyPage() {
  return (
    <>
      <div className={styles.back}>
        <div className="container">
          <a href="/" onClick={(e) => { e.preventDefault(); navigate('/') }}>
            <ArrowLeft size={14} aria-hidden="true" /> Основний варіант: власне СТО з нуля
          </a>
        </div>
      </div>
      <Header data={tk} />
      <main>
        <Hero data={tk} />
        <Synergy data={tk} />
        <Facility data={tk} />
        <CapexTabs data={tk} />
        <Compare main={main} tk={tk} />
        <Team data={tk} />
        <FinancialModel data={tk} />
        <Sensitivity data={tk} />
        <BackCta />
        <PartnershipCards data={tk} />
        <Roadmap data={tk} />
      </main>
      <Footer data={tk} />
    </>
  )
}
