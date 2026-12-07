import Header from './components/Header'
import Hero from './components/Hero'
import Synergy from './components/Synergy'
import CapexTabs from './components/CapexTabs'
import FinancialModel from './components/FinancialModel'
import PartnershipCards from './components/PartnershipCards'
import Roadmap from './components/Roadmap'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Synergy />
        <CapexTabs />
        <FinancialModel />
        <PartnershipCards />
        <Roadmap />
      </main>
      <Footer />
    </>
  )
}
