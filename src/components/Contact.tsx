const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-[#090909]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="text-[#C89B3C] text-xs tracking-[0.45em] uppercase">Find Us</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F8F5F0] mt-2 tracking-[0.1em]"
            style={{fontFamily: 'Playfair Display, serif'}}>Contact Us</h2>
          <div className="w-16 h-0.5 bg-[#C89B3C] mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Left - Contact Info */}
          <div className="space-y-6">

            {/* Phone */}
            <div className="bg-[#1A1A1A] border border-[#C89B3C]/20 rounded-xl p-5 flex items-start gap-4">
              <span className="text-2xl">📞</span>
              <div>
              <h3 className="text-[#C89B3C] font-semibold text-sm uppercase tracking-[0.18em] mb-1">Phone</h3>
              <a href="tel:+919440701730"
                className="text-[#F8F5F0] font-medium hover:text-[#C89B3C] transition-colors tracking-[0.04em] leading-relaxed">
                +91 94407 01730
              </a>
              <p className="text-[#F8F5F0]/40 text-xs mt-1 tracking-[0.04em] leading-relaxed">Tap to call directly</p>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="bg-[#1A1A1A] border border-[#C89B3C]/20 rounded-xl p-5 flex items-start gap-4">
              <span className="text-2xl">💬</span>
              <div>
              <h3 className="text-[#C89B3C] font-semibold text-sm uppercase tracking-[0.18em] mb-1">WhatsApp</h3>
              <a href="https://wa.me/919440701730" target="_blank" rel="noopener noreferrer"
                className="text-[#F8F5F0] font-medium hover:text-[#C89B3C] transition-colors tracking-[0.04em] leading-relaxed">
                +91 94407 01730
              </a>
              <p className="text-[#F8F5F0]/40 text-xs mt-1 tracking-[0.04em] leading-relaxed">Chat with us anytime</p>
              </div>
            </div>

            {/* Email */}
            <div className="bg-[#0B0B0B] border border-[#C89B3C]/20 rounded-3xl p-6 flex items-start gap-4 shadow-[0_25px_70px_-45px_rgba(200,158,88,0.5)]">
              <span className="text-2xl">📧</span>
              <div>
                <h3 className="text-[#C89B3C] font-semibold text-sm uppercase tracking-[0.18em] mb-1">Email</h3>
                <a href="mailto:custcare.b3@gmail.com"
                  className="text-[#F8F5F0] font-medium hover:text-[#C89B3C] transition-colors tracking-[0.04em] leading-relaxed">
                  custcare.b3@gmail.com
                </a>
                <p className="text-[#F8F5F0]/40 text-xs mt-1 tracking-[0.04em] leading-relaxed">We reply within 24 hours</p>
              </div>
            </div>

            <div className="bg-[#0B0B0B] border border-[#C89B3C]/20 rounded-3xl p-6 flex items-start gap-4 shadow-[0_25px_70px_-45px_rgba(200,158,88,0.5)]">
              <span className="text-2xl">📍</span>
              <div>
                <h3 className="text-[#C89B3C] font-semibold text-sm uppercase tracking-[0.18em] mb-1">Address</h3>
                <p className="text-[#F8F5F0] font-medium text-sm tracking-[0.04em] leading-relaxed">
                  60/18/5/4, Metropolitan Hotel Rd,<br />
                  SBI Colony 1, Siddhartha Nagar,<br />
                  Vijayawada, AP 520010
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-[#1A1A1A] border border-[#C89B3C]/20 rounded-xl p-5 flex items-start gap-4">
              <span className="text-2xl">🕐</span>
              <div>
                <h3 className="text-[#C89B3C] font-semibold text-sm uppercase tracking-[0.18em] mb-2">Opening Hours</h3>
                <div className="flex justify-between text-sm mb-1 tracking-[0.04em] leading-relaxed">
                  <span className="text-[#F8F5F0]/60">Monday – Saturday</span>
                  <span className="text-[#F8F5F0]">11AM – 10:30PM</span>
                </div>
                <div className="flex justify-between text-sm tracking-[0.04em] leading-relaxed">
                  <span className="text-[#F8F5F0]/60">Sunday</span>
                  <span className="text-[#F8F5F0]">2PM – 10:30PM</span>
                </div>
              </div>
            </div>

            <a href="https://instagram.com/b3cafe_vja" target="_blank" rel="noopener noreferrer"
              className="rounded-3xl border border-[#C89B3C]/20 bg-[#0B0B0B] p-5 flex items-center gap-4 hover:border-[#C89B3C]/40 hover:bg-[#111111] transition-all duration-200 shadow-[0_25px_70px_-45px_rgba(200,158,88,0.55)]">
              <span className="text-2xl">📸</span>
              <div>
                <h3 className="text-[#C89B3C] font-semibold text-sm uppercase tracking-[0.18em] mb-1">Instagram</h3>
                <p className="text-[#F8F5F0] font-medium tracking-[0.04em] leading-relaxed">@b3cafe_vja</p>
              </div>
            </a>
          </div>

          {/* Right - Google Maps */}
          <div className="rounded-3xl overflow-hidden border border-[#C89B3C]/20 bg-[#080808] h-full min-h-100 shadow-[0_30px_90px_-50px_rgba(200,158,88,0.45)]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.6!2d80.6237!3d16.5062!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDMwJzIyLjMiTiA4MMKwMzcnMjUuMyJF!5e0!3m2!1sen!2sin!4v1234567890!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{border: 0, minHeight: '400px'}}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="B3 Cafe Location">
            </iframe>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact