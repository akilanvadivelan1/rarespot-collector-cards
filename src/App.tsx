import { lazy, Suspense, useState } from 'react'
import { hasWebGL } from './store'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Lineup } from './components/Lineup'
import { StepScenes, type Step } from './components/StepScenes'
import { Finale } from './components/Finale'
import { OddsEthics, PackFallback } from './components/PackOdds'
import { ConversionBanner, Footer } from './components/ConversionFooter'
import { SceneBackdrop, useSceneTracking } from './components/SceneBackdrop'

// three.js loads after the page text, so first paint stays fast.
const Scene = lazy(() => import('./three/Scene'))

const WHY: Step[] = [
  {
    title: '45-Card Checklist',
    body: 'Curated across JDM icons, European hypercars, American muscle, and vintage rally legends. One binder, every era.',
    meta: '45 CARDS / 4 GENRES',
  },
  {
    title: 'Stat Battles',
    body: 'Compare verified power-to-weight ratios, torque, and 0-60 times with friends at car meets. The better number takes the round.',
    meta: 'HP/TON · LB-FT · 0-60',
  },
  {
    title: 'Numbered Scarcity',
    body: 'Set 1: Genesis is strictly capped at 10,000 packs, featuring individually stamped /100 Apex Holo chase variants.',
    meta: '10,000 PACKS · /100 APEX',
  },
]

const INSIDE: Step[] = [
  { title: '5 Base Class', body: 'The core of the checklist. Every base card carries the same verified spec sheet as the chase cards.', meta: 'SLOTS 01-05' },
  { title: '2 Spec Rare', body: 'Chrome-trim rares with a light foil finish, pulled twice in every pack.', meta: 'SLOTS 06-07' },
  { title: '1 Holo Foil', body: 'A guaranteed full holographic foil in every pack, so no pack opens flat.', meta: 'SLOT 08 · GUARANTEED' },
  { title: 'Apex Chase /100', body: 'The hunt. Cold-foil Apex Holo variants, each stamped with its own serial out of 100.', meta: 'TARGET ODDS 1 IN 20 PACKS' },
]

export default function App() {
  const [webgl] = useState(hasWebGL)
  useSceneTracking()

  return (
    <>
      <SceneBackdrop />
      {webgl && (
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      )}
      <Header />
      <main id="main" className="relative z-10">
        <Hero webgl={webgl} />
        <Lineup webgl={webgl} />
        <StepScenes
          id="spec"
          scene="spec"
          eyebrow="Spec sheet"
          heading="From the Street to Your Sleeve"
          counter="WHY RARESPOT"
          steps={WHY}
          webgl={webgl}
        />
        <StepScenes
          id="pack"
          scene="pack"
          eyebrow="$5.99 8-card foil pack"
          heading="What's inside every pack"
          counter="WHAT'S INSIDE"
          steps={INSIDE}
          webgl={webgl}
          fallback={<PackFallback />}
        />
        <Finale />
        <div data-scene="after" className="relative bg-obsidian">
          <OddsEthics />
          <ConversionBanner />
          <Footer />
        </div>
      </main>
    </>
  )
}
