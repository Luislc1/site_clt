import { Faq } from './components/Faq'
import { Hero } from './components/Hero'
import { Install } from './components/Install'
import { Phrasebook } from './components/Phrasebook'
import { Privacy } from './components/Privacy'
import { Screens } from './components/Screens'

export function App() {
  return (
    <>
      <Hero />
      <main>
        <Phrasebook />
        <Screens />
        <Privacy />
        <Faq />
      </main>
      <Install />
    </>
  )
}
