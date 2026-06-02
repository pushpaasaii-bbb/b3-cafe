const About = () => {
  const stats = [
    { number: '500+', label: 'Happy Customers' },
    { number: '50+', label: 'Menu Items' },
    { number: '4.5★', label: 'Average Rating' },
    { number: '2+', label: 'Years of Love' },
  ]

  return (
    <section id="about" className="py-24 bg-[#090909]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#C89B3C] text-xs tracking-[0.45em] uppercase">Our Story</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F8F5F0] mt-3 tracking-[0.1em]"
            style={{fontFamily: 'Playfair Display, serif'}}>
            The Luxury of B3 Café
          </h2>
          <div className="mx-auto mt-5 h-0.5 w-20 rounded-full bg-[#C89B3C]" />
          <p className="mt-6 text-[#F8F5F0]/60 max-w-3xl mx-auto leading-relaxed tracking-[0.05em] mb-4">
            B3 Café brings a refined café experience to Vijayawada with elegant flavors, luxurious ingredients, and a warm atmosphere made for modern food lovers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <div className="rounded-4xl border border-[#C89B3C]/15 bg-[#0B0B0B]/90 p-8 shadow-[0_35px_80px_-50px_rgba(200,158,88,0.65)]">
              <h3 className="text-2xl font-bold text-[#C89B3C] mb-4 tracking-[0.08em]"
                style={{fontFamily: 'Playfair Display, serif'}}>
                Where Premium Meets Comfort
              </h3>
              <p className="text-[#F8F5F0]/70 leading-relaxed mb-4 tracking-[0.04em]">
                Our café combines gourmet presentation with easygoing warmth, making every meal feel special without losing its approachable charm.
              </p>
              <p className="text-[#F8F5F0]/70 leading-relaxed tracking-[0.04em]">
                From signature burgers to creative mocktails and decadent desserts, B3 is the place where great taste and luxury meet.
              </p>
            </div>

            <div className="rounded-4xl border border-[#C89B3C]/15 bg-[#0B0B0B]/90 p-6">
              <h4 className="text-[#C89B3C] text-sm uppercase tracking-[0.18em] mb-4">Opening Hours</h4>
              <div className="space-y-3 text-[#F8F5F0]/70 text-sm leading-relaxed tracking-[0.04em]">
                <div className="flex justify-between"><span>Monday – Saturday</span><span className="text-[#F8F5F0]">11AM – 10:30PM</span></div>
                <div className="flex justify-between"><span>Sunday</span><span className="text-[#F8F5F0]">2PM – 10:30PM</span></div>
                <div className="flex justify-between"><span>Location</span><span className="text-[#F8F5F0]">Siddhartha Nagar</span></div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div key={stat.label}
                className="rounded-3xl border border-[#C89B3C]/20 bg-[#0F0F0F]/90 p-6 text-center hover:border-[#C89B3C]/50 transition-all duration-300">
                <div className="text-4xl font-black text-[#C89B3C] mb-3 tracking-[0.1em]"
                  style={{fontFamily: 'Playfair Display, serif'}}>
                  {stat.number}
                </div>
                <div className="text-[#F8F5F0]/60 text-sm tracking-[0.1em] leading-normal">{stat.label}</div>
              </div>
            ))}

            <div className="col-span-2 rounded-3xl border border-[#C89B3C]/20 bg-[#0F0F0F]/90 p-6">
              <div className="grid grid-cols-1 gap-3">
                {['📶 Free WiFi', '🛵 Swiggy & Zomato', '🍔 50+ Signature Items', '☕ Daily Fresh Brews'].map((feature) => (
                  <div key={feature} className="text-[#F8F5F0]/70 text-sm flex items-center gap-3 tracking-[0.04em] leading-relaxed">
                    <span className="text-[#C89B3C]">•</span>
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About