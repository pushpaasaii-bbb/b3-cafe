import cafe1 from '../assets/gallery/gallery/cafe 1.jpeg'
import cafe2 from '../assets/gallery/gallery/cafe 2.jpeg'
import cafe3 from '../assets/gallery/gallery/cafe3.jpeg'
import cafe4 from '../assets/gallery/gallery/cafe4.jpeg'
import cafe5 from '../assets/gallery/gallery/cafe5.jpeg'
import cafe6 from '../assets/gallery/gallery/cafe6.jpeg'

const Gallery = () => {
  const images = [
    { id: 1, label: 'Signature Burgers', subtitle: 'Handcrafted classics', src: cafe1 },
    { id: 2, label: 'Wood-fired Pizzas', subtitle: 'Artisan crusts', src: cafe2 },
    { id: 3, label: 'Refined Mocktails', subtitle: 'Crafted with fresh ingredients', src: cafe3 },
    { id: 4, label: 'Artisan Snacks', subtitle: 'Small bites with big flavor', src: cafe4 },
    { id: 5, label: 'Decadent Desserts', subtitle: 'Luxury sweets', src: cafe5 },
    { id: 6, label: 'Velvet Milkshakes', subtitle: 'Silky indulgence', src: cafe6 },
  ]

  return (
    <section id="gallery" className="py-20 bg-[#090909]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="text-[#C89B3C] text-xs tracking-[0.35em] uppercase">Our Culinary Gallery</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F8F5F0] mt-3 tracking-[0.1em]"
            style={{fontFamily: 'Playfair Display, serif'}}>A Premium Visual Menu</h2>
          <div className="w-20 h-0.5 bg-[#C89B3C] mx-auto mt-5 rounded-full"></div>
          <p className="text-[#F8F5F0]/60 text-sm mt-4 max-w-2xl mx-auto leading-relaxed tracking-[0.05em]">
            Discover the refined flavors and elegant dining moments that define B3 Café.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {images.map((img) => (
            <div key={img.id} className="relative overflow-hidden rounded-3xl border border-[#C89B3C]/15 bg-[#080808]/90 shadow-[0_30px_80px_-45px_rgba(200,158,88,0.6)] group cursor-pointer transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_40px_100px_-50px_rgba(200,158,88,0.75)]">
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/10 to-transparent transition-opacity duration-500" />
              <div className="absolute left-5 bottom-5 right-5 rounded-3xl border border-[#C89B3C]/15 bg-black/60 backdrop-blur-xl p-4 text-white">
                <h3 className="text-lg font-semibold tracking-[0.08em]">{img.label}</h3>
                <p className="text-xs text-[#D3C9B5] mt-1 tracking-[0.05em] leading-relaxed">{img.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="text-center mt-10">
          <a href="https://instagram.com/b3cafe_vja" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#C89B3C] text-[#C89B3C] px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#C89B3C]/10 transition-colors duration-200 tracking-[0.12em]">
            📸 Follow @b3cafe_vja on Instagram
          </a>
        </div>
      </div>
    </section>
  )
}

export default Gallery