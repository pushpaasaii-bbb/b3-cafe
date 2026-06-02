const Testimonials = () => {
  const reviews = [
    { name: 'Ravi Kumar', rating: 5, text: 'Best burgers in Vijayawada! The B3 Special is absolutely amazing. Love the vibe here!', location: 'Siddhartha Nagar' },
    { name: 'Priya Reddy', rating: 5, text: 'Perfect place to hang out with friends. Great food, free WiFi and very affordable prices!', location: 'Vijayawada' },
    { name: 'Arjun Rao', rating: 5, text: 'Chicken wings are fire! 🔥 The mocktails are super refreshing. Will definitely come back!', location: 'Vijayawada' },
    { name: 'Sneha Varma', rating: 5, text: 'Ordered on Swiggy and the food arrived hot and fresh. Packaging was great too!', location: 'Vijayawada' },
    { name: 'Kiran Babu', rating: 4, text: 'Amazing atmosphere for students. Affordable combo meals and tasty food. Highly recommend!', location: 'Siddhartha Nagar' },
    { name: 'Divya Sri', rating: 5, text: 'Celebrated my birthday here. The special package was wonderful. Staff was so friendly!', location: 'Vijayawada' },
  ]

  return (
    <section id="testimonials" className="py-20 bg-[#090909]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="text-[#C89B3C] text-xs tracking-[0.45em] uppercase">Customer Love</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F8F5F0] mt-2 tracking-[0.1em]"
            style={{fontFamily: 'Playfair Display, serif'}}>What People Say</h2>
          <div className="w-16 h-0.5 bg-[#C89B3C] mx-auto mt-4"></div>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div key={review.name}
              className="bg-[#0B0B0B] border border-[#C89B3C]/20 rounded-3xl p-6 hover:border-[#C89B3C]/50 transition-all duration-300 shadow-[0_25px_70px_-40px_rgba(200,158,88,0.45)]">
              <div className="flex gap-1 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <span key={i} className="text-[#C89B3C] text-sm">★</span>
                ))}
              </div>
              <p className="text-[#F8F5F0]/70 text-sm leading-relaxed mb-4 tracking-[0.04em]">"{review.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#C89B3C]/20 flex items-center justify-center text-[#C89B3C] font-bold text-sm">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="text-[#F8F5F0] font-semibold text-sm tracking-[0.08em]">{review.name}</p>
                  <p className="text-[#F8F5F0]/40 text-xs tracking-[0.04em] leading-relaxed">{review.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials