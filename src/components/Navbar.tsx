import { useState, useEffect } from 'react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#020202]/90 backdrop-blur-xl border-b border-white/5 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.7)]' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="shrink-0">
            <a href="#home" className="flex flex-col items-start gap-0">
              <span className="text-[#C89B3C] font-black text-2xl uppercase tracking-[0.28em]"
                style={{fontFamily: 'Playfair Display, serif', letterSpacing: '0.18em'}}>
                B3
              </span>
              <span className="text-[#F8F5F0] text-[10px] uppercase tracking-[0.45em]"
                style={{fontFamily: 'Playfair Display, serif'}}>
                Café
              </span>
              <span className="text-[#F8F5F0]/60 text-[10px] uppercase tracking-[0.45em] mt-1">
                Brew · Bite · Belong
              </span>
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map(link => (
              <a key={link.name} href={link.href}
                className="text-[#F8F5F0] hover:text-[#C89B3C] transition-colors duration-200 text-sm font-medium tracking-[0.2em] leading-relaxed">
                {link.name}
              </a>
            ))}
            <a href="#reservation"
              className="bg-[#C89B3C] text-[#111111] px-5 py-2 rounded-full text-sm font-semibold hover:bg-[#b8863c] transition-colors duration-200 shadow-[0_15px_35px_-25px_rgba(200,158,88,0.9)] tracking-[0.15em]">
              Reserve Table
            </a>
          </div>

          <button onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-[#F8F5F0] hover:text-[#C89B3C] p-2 focus:outline-none focus:ring-2 focus:ring-[#C89B3C]/50 rounded-lg">
            <div className={`w-6 h-0.5 bg-current transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-1.5' : ''}`}></div>
            <div className={`w-6 h-0.5 bg-current my-1 transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></div>
            <div className={`w-6 h-0.5 bg-current transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></div>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden bg-[#090909]/95 border border-[#C89B3C]/10 rounded-3xl mt-4 p-4 shadow-xl backdrop-blur-xl">
            {navLinks.map(link => (
              <a key={link.name} href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-[#F8F5F0] hover:text-[#C89B3C] py-3 text-sm font-medium border-b border-white/5 last:border-none tracking-[0.2em] leading-relaxed">
                {link.name}
              </a>
            ))}
            <a href="#reservation" onClick={() => setIsOpen(false)}
              className="mt-4 block bg-[#C89B3C] text-[#111111] px-4 py-3 rounded-full text-sm font-semibold text-center hover:bg-[#b8863c] transition-colors duration-200 tracking-[0.15em]">
              Reserve Table
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar