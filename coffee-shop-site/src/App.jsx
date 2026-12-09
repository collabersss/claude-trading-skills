import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Features from './components/Features'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import Reservation from './components/Reservation'
import Contacts from './components/Contacts'
import Footer from './components/Footer'

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <>
      {/* тонкая полоса прогресса прокрутки */}
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-coffee" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Features />
        <Gallery />
        <Reviews />
        <Reservation />
        <Contacts />
      </main>
      <Footer />
    </>
  )
}
