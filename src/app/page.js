// app/page.jsx
import Header from './components/Header'
import Hero from './components/Hero'
import Events from './components/Events'
import Sponsors from './components/Sponsors'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SponsorCarousel from './components/SponsorCarousal'

export default function Home() {
  return (
    <div>
      <main>
        <Hero />
        <SponsorCarousel/>
        <Events />
        {/* <Sponsors /> */}
        <Contact />
      </main>
    </div>
  )
}