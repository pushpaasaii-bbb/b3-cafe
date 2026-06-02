import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import WhyUs from './components/WhyUs'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Reservation from './components/Reservation'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'
import './index.css'

function App() {
  useEffect(() => {
    document.title = 'B3 Café — Luxury Café Lounge | Vijayawada'
  }, [])

  return (
    <div
      className="bg-[#060606] min-h-screen"
      style={{
        backgroundImage:
          'radial-gradient(circle at top,rgba(200,158,88,0.08),transparent 28%),radial-gradient(circle at bottom right,rgba(255,255,255,0.04),transparent 30%)',
      }}
    >
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <WhyUs />
      <Gallery />
      <Testimonials />
      <Reservation />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  )
}

export default App