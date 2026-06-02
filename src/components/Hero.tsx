import logo from '../assets/logo.svg'

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#080808]">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at top, rgba(200,158,88,0.12), transparent 20%), radial-gradient(circle at bottom right, rgba(255,255,255,0.05), transparent 26%)',
        }}
      />
      <div className="absolute inset-0 bg-linear-to-br from-[#020202]/90 via-[#080808]/60 to-[#020202]/90" />
      <div className="absolute -left-10 top-24 w-80 h-80 rounded-full bg-[#C89B3C]/8 blur-3xl" />
      <div className="absolute right-20 bottom-10 w-72 h-72 rounded-full bg-[#C89B3C]/6 blur-3xl" />
      <div className="absolute inset-x-[15%] top-[20%] h-24 rounded-full bg-[#C89B3C]/5 blur-3xl" />

      <div className="relative z-10 px-6 sm:px-8 lg:px-0 max-w-4xl text-center">
        <div className="mx-auto mb-8 max-w-[240px] rounded-3xl border border-[#C89B3C]/20 bg-[#090909]/75 p-4 shadow-[0_20px_60px_-40px_rgba(200,158,88,0.35)]">
          <img src={logo} alt="B3 Cafe logo" className="mx-auto h-16 w-auto object-contain" />
        </div>
        <div className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C89B3C]/25 bg-[#090909]/90 px-5 py-2 text-[#C89B3C] text-xs uppercase tracking-[0.45em] shadow-[0_20px_80px_-65px_rgba(200,158,88,0.6)] mb-8">
          ✦ Luxury Café Lounge ✦
        </div>

        <div className="mb-10">
          <p className="text-[#C89B3C]/90 text-sm uppercase tracking-[0.6em] font-semibold mb-4">
            A premium destination for modern gourmands
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-[#F8F5F0] leading-snug sm:leading-tight tracking-[0.12em]" style={{ fontFamily: 'Playfair Display, serif' }}>
            A refined café experience
            <span className="block text-[#C89B3C] mt-4">crafted for modern gourmands</span>
          </h1>
        </div>

        <p className="mx-auto max-w-3xl text-[#F8F5F0]/70 text-base md:text-lg leading-relaxed mb-12 tracking-[0.05em]">
          Discover a premium menu of signature burgers, elegant mocktails, and luxurious café moments in Vijayawada.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <a
            href="#menu"
            className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#d9b75b] to-[#c89b3c] px-12 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-[#111111] shadow-[0_20px_80px_-40px_rgba(200,158,88,0.75)] transition-all duration-200 hover:brightness-110"
          >
            Explore Menu
          </a>
          <a
            href="#reservation"
            className="inline-flex items-center justify-center rounded-full border border-[#C89B3C]/30 bg-[#0D0D0D]/90 px-12 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-[#F8F5F0] transition-all duration-200 hover:bg-[#C89B3C]/10"
          >
            Reserve Table
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#F8F5F0]/75">
          <div className="rounded-full border border-[#C89B3C]/15 bg-[#0F0F0F]/95 px-4 py-3 tracking-[0.08em] leading-relaxed">
            📍 Siddhartha Nagar, Vijayawada
          </div>
          <div className="rounded-full border border-[#C89B3C]/15 bg-[#0F0F0F]/95 px-4 py-3 tracking-[0.08em] leading-relaxed">
            🕐 Mon–Sat: 11AM–10:30PM
          </div>
          <div className="rounded-full border border-[#C89B3C]/15 bg-[#0F0F0F]/95 px-4 py-3 tracking-[0.08em] leading-relaxed">
            📶 Free WiFi on ₹250+
          </div>
          <div className="rounded-full border border-[#C89B3C]/15 bg-[#0F0F0F]/95 px-4 py-3 tracking-[0.08em] leading-relaxed">
            🛵 Swiggy & Zomato Delivery
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[#F8F5F0]/40 text-xs tracking-widest uppercase">Scroll for more</span>
        <div className="w-0.5 h-8 bg-[#C89B3C]/70 rounded-full"></div>
      </div>
    </section>
  )
}

export default Hero