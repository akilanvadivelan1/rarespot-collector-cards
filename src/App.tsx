import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Breakdown } from './components/Breakdown'
import { PackOdds } from './components/PackOdds'
import { ConversionBanner, Footer } from './components/ConversionFooter'

export default function App() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Breakdown />
        <PackOdds />
        <ConversionBanner />
      </main>
      <Footer />
    </>
  )
}
