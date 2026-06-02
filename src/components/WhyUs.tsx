const WhyUs = () => {
  const features = [
    { icon: '🍔', title: 'Premium Quality', desc: 'Fresh ingredients sourced daily. Every burger made with love and care.' },
    { icon: '💰', title: 'Student Friendly', desc: 'Great food at pocket-friendly prices. Because good food should be for everyone.' },
    { icon: '📶', title: 'Free WiFi', desc: 'Stay connected on orders above ₹250. Work, study, or just scroll away!' },
    { icon: '🛵', title: 'Online Delivery', desc: 'Order on Swiggy & Zomato. Hot food delivered straight to your door.' },
    { icon: '🎂', title: 'Party Packages', desc: 'Special packages for Birthdays and Kitty Party celebrations.' },
    { icon: '😊', title: 'Cozy Vibe', desc: 'A place where back benchers belong. Chill atmosphere, great company.' },
  ]

  return (
    <section id="whyus" className="py-20 bg-[#090909]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="text-[#C89B3C] text-xs tracking-[0.45em] uppercase">Why Choose Us</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F8F5F0] mt-2 tracking-[0.1em]"
            style={{fontFamily: 'Playfair Display, serif'}}>
            The B3 Experience
          </h2>
          <div className="w-16 h-0.5 bg-[#C89B3C] mx-auto mt-4"></div>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title}
              className="bg-[#0B0B0B] border border-[#C89B3C]/20 rounded-3xl p-6 hover:border-[#C89B3C]/60 transition-all duration-300 group shadow-[0_30px_80px_-50px_rgba(200,158,88,0.45)]">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-[#C89B3C] font-bold text-lg mb-2 tracking-[0.08em]"
                style={{fontFamily: 'Playfair Display, serif'}}>{f.title}</h3>
              <p className="text-[#F8F5F0]/60 text-sm leading-relaxed tracking-[0.04em]">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyUs