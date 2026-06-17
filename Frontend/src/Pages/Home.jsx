import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import WhoAreWe from '../components/WhoAreWe'
import Qualtiites from '../components/Qualtiites'
import Menu from '../components/Menu'
import About from '../components/About'
import Reservation from '../components/Reservation'
import Team from '../components/Team'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <WhoAreWe />
      <Qualtiites />
      <Menu />
      <About />
      <Reservation />
      <Team />
      <Footer />
    </>
  )
}
