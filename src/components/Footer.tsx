const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#050505] border-t border-[#C89B3C]/20 py-20">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#C89B3C]/12 blur-3xl" />
      <div className="pointer-events-none absolute left-0 bottom-0 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">

          <div className="space-y-4">
            <h3 className="text-[#C89B3C] font-black text-3xl mb-2 tracking-[0.12em]" style={{fontFamily: 'Playfair Display, serif', letterSpacing: '0.18em'}}>
              B3
            </h3>
            <p className="text-[#F8F5F0] text-xs uppercase tracking-[0.18em]" style={{fontFamily: 'Playfair Display, serif'}}>Café</p>
            <p className="text-[#F8F5F0]/40 text-xs tracking-[0.18em] uppercase">Brew • Bite • Belong</p>
            <p className="text-[#F8F5F0]/60 text-sm leading-relaxed tracking-[0.04em]">
              A premium burger lounge delivering elevated flavors in Vijayawada.
            </p>
          </div>

          <div>
            <h4 className="text-[#F8F5F0] font-semibold text-sm uppercase tracking-[0.18em] mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: 'Home', href: '#home' },
                { name: 'About', href: '#about' },
                { name: 'Menu', href: '#menu' },
                { name: 'Gallery', href: '#gallery' },
                { name: 'Reserve Table', href: '#reservation' },
                { name: 'Contact', href: '#contact' },
              ].map(link => (
                <li key={link.name}>
                  <a href={link.href}
                    className="text-[#F8F5F0]/50 hover:text-[#C89B3C] text-sm transition-colors duration-200 tracking-[0.04em] leading-relaxed">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[#F8F5F0] font-semibold text-sm uppercase tracking-[0.18em] mb-4">Contact</h4>
            <ul className="space-y-3 tracking-[0.04em] leading-relaxed">
              <li>
                <a href="tel:+919440701730"
                  className="text-[#F8F5F0]/50 hover:text-[#C89B3C] text-sm transition-colors flex items-center gap-2">
                  📞 +91 94407 01730
                </a>
              </li>
              <li>
                <a href="mailto:custcare.b3@gmail.com"
                  className="text-[#F8F5F0]/50 hover:text-[#C89B3C] text-sm transition-colors flex items-center gap-2">
                  📧 custcare.b3@gmail.com
                </a>
              </li>
              <li>
                <a href="https://instagram.com/b3cafe_vja" target="_blank" rel="noopener noreferrer"
                  className="text-[#F8F5F0]/50 hover:text-[#C89B3C] text-sm transition-colors flex items-center gap-2">
                  📸 @b3cafe_vja
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-[#F8F5F0] font-semibold text-sm uppercase tracking-[0.18em] mb-4">Opening Hours</h4>
            <p className="text-[#F8F5F0]/50 text-sm tracking-[0.04em] leading-relaxed">Mon–Sat: 11AM–10:30PM</p>
            <p className="text-[#F8F5F0]/50 text-sm tracking-[0.04em] leading-relaxed">Sun: 2PM–10:30PM</p>
            <p className="text-[#F8F5F0]/50 text-sm tracking-[0.04em] leading-relaxed">📍 Siddhartha Nagar, Vijayawada</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3 border-t border-[#C89B3C]/10 pt-8">
          <div className="text-[#F8F5F0]/50 text-sm tracking-[0.04em] leading-relaxed">Stay connected for special offers, chef specials, and exclusive dining events.</div>
          <div className="flex flex-wrap gap-3 items-center justify-start md:justify-center">
            <a href="https://instagram.com/b3cafe_vja" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/20 bg-[#111111]/80 px-4 py-2 text-sm text-[#F8F5F0] transition-colors duration-200 hover:bg-[#C89B3C]/20 tracking-[0.12em]">
              📸 Follow on Instagram
            </a>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-start md:justify-end">
            <span className="bg-[#C89B3C]/20 text-[#F8F5F0] px-3 py-1 rounded-full text-xs font-semibold tracking-[0.1em]">🛵 Swiggy</span>
            <span className="bg-[#C89B3C]/20 text-[#F8F5F0] px-3 py-1 rounded-full text-xs font-semibold tracking-[0.1em]">🍽️ Zomato</span>
            <a href="#reservation" className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#d9b75b] to-[#c89b3c] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#111111] shadow-[0_15px_35px_-20px_rgba(200,158,88,0.8)] transition-all duration-200 hover:brightness-110">
              Reserve Table
            </a>
          </div>
        </div>

        <div className="border-t border-[#C89B3C]/10 pt-6 mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[#F8F5F0]/30 text-xs tracking-[0.04em] leading-relaxed">© 2026 B3 Café — Premium Burger Lounge. All rights reserved.</p>
          <p className="text-[#F8F5F0]/50 text-xs tracking-[0.04em] leading-relaxed">Designed for cozy gourmet dining and delightful evenings.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer