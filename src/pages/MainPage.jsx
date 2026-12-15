import Header from '../components/Header'
import Hero from '../components/Hero'
import Synergy from '../components/Synergy'
import CapexTabs from '../components/CapexTabs'
import Team from '../components/Team'
import FinancialModel from '../components/FinancialModel'
import TurnkeyCta from '../components/TurnkeyCta'
import PartnershipCards from '../components/PartnershipCards'
import Roadmap from '../components/Roadmap'
import Footer from '../components/Footer'

export default function MainPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Synergy />
        <CapexTabs />
        <Team />
        <FinancialModel />
        <TurnkeyCta />
        <PartnershipCards />
        <Roadmap />
      </main>
      <Footer />
    </>
  )
}
