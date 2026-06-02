import { useState } from 'react'

const Reservation = () => {
  const [form, setForm] = useState({
    name: '', phone: '', date: '', time: '', guests: '', message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = `Hello B3 Café! I'd like to reserve a table.%0A%0A👤 Name: ${form.name}%0A📞 Phone: ${form.phone}%0A📅 Date: ${form.date}%0A🕐 Time: ${form.time}%0A👥 Guests: ${form.guests}%0A💬 Message: ${form.message}`
    window.open(`https://wa.me/919440701730?text=${msg}`, '_blank')
    setSubmitted(true)
  }

  return (
    <section id="reservation" className="py-20 bg-[#090909]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <span className="text-[#C89B3C] text-xs tracking-[0.45em] uppercase">Book Your Spot</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F8F5F0] mt-2 tracking-[0.1em]"
            style={{fontFamily: 'Playfair Display, serif'}}>Reserve a Table</h2>
          <div className="w-16 h-0.5 bg-[#C89B3C] mx-auto mt-4"></div>
          <p className="text-[#F8F5F0]/50 text-sm mt-3 tracking-[0.05em] leading-relaxed">Fill the form below — we'll confirm via WhatsApp!</p>
        </div>

        {submitted ? (
          <div className="text-center bg-[#0B0B0B] border border-[#C89B3C]/30 rounded-3xl p-12 shadow-[0_30px_80px_-45px_rgba(200,158,88,0.6)]">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-[#C89B3C] text-2xl font-bold mb-2 tracking-[0.1em]"
              style={{fontFamily: 'Playfair Display, serif'}}>Reservation Sent!</h3>
            <p className="text-[#F8F5F0]/60 text-sm mb-6 tracking-[0.05em] leading-relaxed">We'll confirm your table on WhatsApp shortly.</p>
            <button onClick={() => setSubmitted(false)}
              className="border border-[#C89B3C] text-[#C89B3C] px-6 py-2 rounded-full text-sm hover:bg-[#C89B3C]/10 transition-all duration-200 tracking-[0.12em]">
              Make Another Reservation
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-[#0C0C0C] border border-[#C89B3C]/20 rounded-3xl p-8 space-y-4 shadow-[0_30px_90px_-50px_rgba(200,158,88,0.55)]">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[#F8F5F0]/60 text-xs uppercase tracking-[0.18em] mb-1 block">Your Name *</label>
                <input type="text" name="name" required value={form.name} onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full bg-[#1A1A1A] border border-[#C89B3C]/20 rounded-lg px-4 py-3 text-[#F8F5F0] text-sm focus:outline-none focus:border-[#C89B3C] transition-colors" />
              </div>
              <div>
                <label className="text-[#F8F5F0]/60 text-xs uppercase tracking-[0.18em] mb-1 block">Phone Number *</label>
                <input type="tel" name="phone" required value={form.phone} onChange={handleChange}
                  placeholder="Your WhatsApp number"
                  className="w-full bg-[#1A1A1A] border border-[#C89B3C]/20 rounded-lg px-4 py-3 text-[#F8F5F0] text-sm focus:outline-none focus:border-[#C89B3C] transition-colors" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-[#F8F5F0]/60 text-xs uppercase tracking-[0.18em] mb-1 block">Date *</label>
                <input type="date" name="date" required value={form.date} onChange={handleChange}
                  className="w-full bg-[#1A1A1A] border border-[#C89B3C]/20 rounded-lg px-4 py-3 text-[#F8F5F0] text-sm focus:outline-none focus:border-[#C89B3C] transition-colors" />
              </div>
              <div>
                <label className="text-[#F8F5F0]/60 text-xs uppercase tracking-[0.18em] mb-1 block">Time *</label>
                <select name="time" required value={form.time} onChange={handleChange}
                  className="w-full bg-[#1A1A1A] border border-[#C89B3C]/20 rounded-lg px-4 py-3 text-[#F8F5F0] text-sm focus:outline-none focus:border-[#C89B3C] transition-colors">
                  <option value="">Select time</option>
                  <option>11:00 AM</option><option>12:00 PM</option>
                  <option>1:00 PM</option><option>2:00 PM</option>
                  <option>3:00 PM</option><option>4:00 PM</option>
                  <option>5:00 PM</option><option>6:00 PM</option>
                  <option>7:00 PM</option><option>8:00 PM</option>
                  <option>9:00 PM</option><option>10:00 PM</option>
                </select>
              </div>
              <div>
                <label className="text-[#F8F5F0]/60 text-xs uppercase tracking-[0.18em] mb-1 block">Guests *</label>
                <select name="guests" required value={form.guests} onChange={handleChange}
                  className="w-full bg-[#1A1A1A] border border-[#C89B3C]/20 rounded-lg px-4 py-3 text-[#F8F5F0] text-sm focus:outline-none focus:border-[#C89B3C] transition-colors">
                  <option value="">No. of guests</option>
                  <option>1</option><option>2</option><option>3</option>
                  <option>4</option><option>5</option><option>6+</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[#F8F5F0]/60 text-xs uppercase tracking-wide mb-1 block">Special Request</label>
              <textarea name="message" value={form.message} onChange={handleChange} rows={3}
                placeholder="Any special requests? (Birthday, Anniversary, etc.)"
                className="w-full bg-[#1A1A1A] border border-[#C89B3C]/20 rounded-lg px-4 py-3 text-[#F8F5F0] text-sm focus:outline-none focus:border-[#C89B3C] transition-colors resize-none" />
            </div>

            <button type="submit"
              className="w-full bg-[#C89B3C] text-[#111111] py-3 rounded-lg font-semibold text-sm tracking-[0.12em] hover:bg-[#b8863c] transition-colors duration-200">
              📲 Reserve via WhatsApp
            </button>

            <p className="text-[#F8F5F0]/30 text-xs text-center tracking-[0.04em] leading-relaxed">
              Mon–Sat: 11AM–10:30PM | Sun: 2PM–10:30PM
            </p>
          </form>
        )}
      </div>
    </section>
  )
}

export default Reservation