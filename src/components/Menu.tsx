import { useState } from 'react'

const menuData = {
  'Combos': [
    { name: 'Chicken Sandwich + Fries + Drink', price: 160, desc: 'Non-Veg Combo', veg: false },
    { name: 'Chicken Burger + Fries + Drink', price: 180, desc: 'Non-Veg Combo', veg: false },
    { name: 'Chicken Wrap + Fries + Drink', price: 180, desc: 'Non-Veg Combo', veg: false },
    { name: 'Veg Burger + Fries + Drink', price: 140, desc: 'Pure Veg Combo', veg: true },
    { name: 'Paneer Burger + Fries + Drink', price: 160, desc: 'Pure Veg Combo', veg: true },
    { name: 'Veg Wrap + Fries + Drink', price: 140, desc: 'Pure Veg Combo', veg: true },
    { name: 'Paneer Wrap + Fries + Drink', price: 170, desc: 'Pure Veg Combo', veg: true },
    { name: 'Veg Sandwich + Fries + Drink', price: 130, desc: 'Pure Veg Combo', veg: true },
    { name: 'Paneer Sandwich + Fries + Drink', price: 150, desc: 'Pure Veg Combo', veg: true },
  ],
  'Burgers': [
    { name: 'Veg Burger', price: 80, desc: 'Fresh veggie patty with special sauce', veg: true },
    { name: 'Paneer Burger', price: 100, desc: 'Grilled paneer with mint chutney', veg: true },
    { name: 'Chicken Burger', price: 120, desc: 'Crispy chicken patty with fresh veggies', veg: false },
  ],
  'Sandwiches': [
    { name: 'Veg Sandwich', price: 70, desc: 'Fresh veg sandwich', veg: true },
    { name: 'Paneer Sandwich', price: 90, desc: 'Grilled paneer sandwich', veg: true },
    { name: 'Chicken Sandwich', price: 100, desc: 'Crispy chicken sandwich', veg: false },
    { name: 'Extra Cheese', price: 10, desc: 'Add extra cheese', veg: true },
  ],
  'Wraps': [
    { name: 'Veg Wrap', price: 100, desc: 'Fresh veg wrap', veg: true },
    { name: 'Paneer Wrap', price: 120, desc: 'Spiced paneer in soft tortilla', veg: true },
    { name: 'Chicken Wrap', price: 140, desc: 'Grilled chicken with veggies in tortilla', veg: false },
    { name: 'Extra Cheese', price: 20, desc: 'Add extra cheese', veg: true },
  ],
  'Veg Snacks': [
    { name: 'Pani Puri', price: 40, desc: 'Classic street style', veg: true },
    { name: 'Dahi Puri', price: 60, desc: 'With fresh curd', veg: true },
    { name: 'Masala Puri', price: 50, desc: 'Spicy masala puri', veg: true },
    { name: 'Chocolate Panipuri', price: 70, desc: 'Sweet chocolate twist', veg: true },
    { name: 'Batani Chat', price: 50, desc: 'Tangy batani chaat', veg: true },
    { name: 'Samosa Chat', price: 60, desc: 'Crispy samosa chaat', veg: true },
    { name: 'French Fries Small', price: 80, desc: 'Crispy salted fries', veg: true },
    { name: 'French Fries Medium', price: 100, desc: 'Crispy salted fries', veg: true },
    { name: 'Paneer Momos Small', price: 120, desc: 'Steamed/fried with chutney', veg: true },
    { name: 'Paneer Momos Medium', price: 150, desc: 'Steamed/fried with chutney', veg: true },
    { name: 'Veg Momos Small', price: 120, desc: 'Steamed/fried with chutney', veg: true },
    { name: 'Veg Momos Medium', price: 150, desc: 'Steamed/fried with chutney', veg: true },
    { name: 'Maggie', price: 50, desc: 'Classic masala maggie', veg: true },
    { name: 'Peri Peri Maggie', price: 60, desc: 'Spicy peri peri maggie', veg: true },
    { name: 'Cheese Maggie', price: 70, desc: 'Cheesy maggie delight', veg: true },
    { name: 'Bread Pizza', price: 100, desc: 'Toasted bread pizza', veg: true },
    { name: 'Choco Lava Cake', price: 70, desc: 'Warm chocolate lava cake', veg: true },
  ],
  'Non-Veg Snacks': [
    { name: 'Chicken Momos Small', price: 120, desc: 'Juicy chicken momos', veg: false },
    { name: 'Chicken Momos Medium', price: 160, desc: 'Juicy chicken momos', veg: false },
    { name: 'Chicken Wings Small', price: 120, desc: 'Spicy crispy wings', veg: false },
    { name: 'Chicken Wings Medium', price: 160, desc: 'Spicy crispy wings', veg: false },
    { name: 'Chicken Bites Small', price: 120, desc: 'Crispy chicken bites', veg: false },
    { name: 'Chicken Bites Medium', price: 160, desc: 'Crispy chicken bites', veg: false },
    { name: 'Chicken Popcorn Small', price: 100, desc: 'Crunchy popcorn chicken', veg: false },
    { name: 'Chicken Popcorn Medium', price: 120, desc: 'Crunchy popcorn chicken', veg: false },
    { name: 'Chicken Strips Boneless', price: 200, desc: 'Crispy boneless strips', veg: false },
    { name: 'Chicken Strips Small', price: 160, desc: 'Crispy chicken strips', veg: false },
  ],
  'Pizza': [
    { name: 'Veg Pizza (Sm/Md)', price: 140, desc: 'Small ₹140 / Medium ₹180', veg: true },
    { name: 'Mushroom Pizza (Sm/Md)', price: 140, desc: 'Small ₹140 / Medium ₹140', veg: true },
    { name: 'Sweetcorn Pizza (Sm/Md)', price: 150, desc: 'Small ₹150 / Medium ₹200', veg: true },
    { name: 'Paneer Pizza (Sm/Md)', price: 150, desc: 'Small ₹150 / Medium ₹200', veg: true },
    { name: 'Paneer Tikka Pizza (Sm/Md)', price: 170, desc: 'Small ₹170 / Medium ₹220', veg: true },
    { name: 'Chicken Pizza (Sm/Md)', price: 170, desc: 'Small ₹170 / Medium ₹220', veg: false },
    { name: 'Barbeque Veg Pizza (Sm/Md)', price: 150, desc: 'Small ₹150 / Medium ₹200', veg: true },
    { name: 'Barbeque Paneer Pizza (Sm/Md)', price: 180, desc: 'Small ₹180 / Medium ₹200', veg: true },
    { name: 'Barbeque Chicken Pizza (Sm/Md)', price: 180, desc: 'Small ₹180 / Medium ₹220', veg: false },
    { name: 'Extra Cheese', price: 30, desc: 'Add extra cheese to any pizza', veg: true },
  ],
  'Milkshakes': [
    { name: 'Strawberry Milkshake', price: 120, desc: 'Fresh strawberry shake', veg: true },
    { name: 'Vanilla Milkshake', price: 120, desc: 'Classic vanilla shake', veg: true },
    { name: 'Chocolate Milkshake', price: 120, desc: 'Rich & creamy chocolate shake', veg: true },
    { name: 'Sitaphal Milkshake', price: 120, desc: 'Seasonal sitaphal shake', veg: true },
    { name: 'Kit Kat Milkshake', price: 150, desc: 'Kit Kat crunch shake', veg: true },
    { name: 'Oreo Milkshake', price: 150, desc: 'Oreo cookies shake', veg: true },
    { name: 'Black Current Milkshake', price: 150, desc: 'Black current shake', veg: true },
    { name: 'Cold Coffee', price: 150, desc: 'Chilled coffee delight', veg: true },
  ],
  'Mocktails': [
    { name: 'Virgin Mojito', price: 80, desc: 'Classic mint mojito', veg: true },
    { name: 'Blue Moon', price: 100, desc: 'Refreshing blue mocktail', veg: true },
    { name: 'Green Apple', price: 100, desc: 'Fresh green apple mocktail', veg: true },
    { name: 'Pine Apple', price: 100, desc: 'Tropical pineapple mocktail', veg: true },
    { name: 'Orange', price: 100, desc: 'Fresh orange mocktail', veg: true },
    { name: 'Watermelon', price: 100, desc: 'Refreshing watermelon mocktail', veg: true },
    { name: 'Strawberry', price: 100, desc: 'Fresh strawberry mocktail', veg: true },
    { name: 'B3 Special', price: 120, desc: 'Our signature mocktail', veg: true },
    { name: 'Bassil Seed Drink', price: 99, desc: 'Any flavour healthy drink', veg: true },
  ],
  'Ice Creams': [
    { name: 'Strawberry (per scoop)', price: 30, desc: 'Fresh strawberry ice cream', veg: true },
    { name: 'Vanilla (per scoop)', price: 30, desc: 'Classic vanilla ice cream', veg: true },
    { name: 'Chocolate (per scoop)', price: 30, desc: 'Rich chocolate ice cream', veg: true },
    { name: 'Butter Scotch (per scoop)', price: 30, desc: 'Creamy butterscotch ice cream', veg: true },
    { name: 'Chiku (per scoop)', price: 50, desc: 'Chiku flavour ice cream', veg: true },
    { name: 'Sitaphal (per scoop)', price: 50, desc: 'Sitaphal ice cream', veg: true },
    { name: 'Black Current (per scoop)', price: 50, desc: 'Black current ice cream', veg: true },
  ],
}

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('Burgers')
  const categories = Object.keys(menuData)

  return (
    <section id="menu" className="relative py-24 bg-[#090909] overflow-hidden">
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#C89B3C]/12 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-24 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-[#C89B3C] text-xs tracking-[0.45em] uppercase">Fine Casual Dining</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-[#F8F5F0] tracking-[0.1em]" style={{fontFamily: 'Playfair Display, serif'}}>
            Premium Menu Selection
          </h2>
          <p className="mt-4 text-[#F8F5F0]/60 text-base md:text-lg leading-relaxed tracking-[0.05em] mb-6">
            Curated dishes, bold flavors, and elevated presentation crafted for memorable evenings.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-5 py-3 rounded-full text-sm font-semibold tracking-[0.12em] transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-linear-to-r from-[#d9b75b] to-[#c89b3c] text-[#111111] shadow-[0_15px_45px_-30px_rgba(200,158,88,0.7)]'
                  : 'border border-[#C89B3C]/30 text-[#F8F5F0]/70 hover:border-[#C89B3C]/50 hover:text-[#F8F5F0] hover:bg-[#0B0B0B]/90'
              }`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {menuData[activeCategory as keyof typeof menuData].map((item) => (
              <div key={item.name}
                className="group relative overflow-hidden rounded-3xl border border-[#C89B3C]/15 bg-linear-to-br from-[#090909] to-[#0A0A0A]/95 p-6 shadow-[0_35px_90px_-70px_rgba(200,158,88,0.85)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C89B3C]/40 hover:shadow-[0_40px_110px_-70px_rgba(200,158,88,0.95)]">
                <div className="absolute inset-0 bg-linear-to-r from-[#C89B3C]/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex items-center gap-3 tracking-[0.04em]">
                      <span className={`w-3 h-3 rounded-full border-2 ${
                        item.veg ? 'border-emerald-400 bg-emerald-400' : 'border-rose-400 bg-rose-400'
                      }`} />
                      <h3 className="text-[#F8F5F0] text-lg font-semibold">{item.name}</h3>
                    </div>
                    <p className="mt-3 text-[#F8F5F0]/60 text-sm">{item.desc}</p>
                  </div>
                  <p className="text-[#C89B3C] font-semibold text-lg">₹{item.price}</p>
                </div>
              </div>
            ))}
          </div>

          <aside className="space-y-6 rounded-4xl border border-[#C89B3C]/15 bg-[#0B0B0B]/90 p-6 shadow-[0_35px_90px_-80px_rgba(200,158,88,0.85)]">
            <div>
              <span className="text-[#C89B3C] uppercase tracking-[0.35em] text-xs font-semibold">Chef’s Edit</span>
              <h3 className="mt-4 text-2xl font-bold text-[#F8F5F0]">A Taste of Luxury</h3>
              <p className="mt-3 text-[#F8F5F0]/60 leading-relaxed">
                Each dish is designed to deliver bold flavors, premium ingredients, and a dining experience worth remembering.
              </p>
            </div>
            <div className="space-y-3">
              <div className="rounded-3xl border border-[#C89B3C]/15 bg-[#0E0E0E]/90 p-4">
                <p className="text-[#F8F5F0]/70 text-sm">House-made sauces, fresh locally sourced ingredients, and refined plating.</p>
              </div>
              <div className="rounded-3xl border border-[#C89B3C]/15 bg-[#0E0E0E]/90 p-4">
                <p className="text-[#F8F5F0]/70 text-sm">Signature combos for celebrations, sharing, and premium comfort dining.</p>
              </div>
              <div className="rounded-3xl border border-[#C89B3C]/15 bg-[#0E0E0E]/90 p-4">
                <p className="text-[#F8F5F0]/70 text-sm">Ask our staff about seasonal specials and chef recommendations.</p>
              </div>
            </div>
          </aside>
        </div>

        <div className="text-center mt-12">
          <p className="text-[#F8F5F0]/50 text-sm mb-4">Reserve your table for an elevated tasting experience.</p>
          <a href="#reservation"
            className="inline-flex items-center justify-center rounded-full bg-[#C89B3C] px-8 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#111111] transition-colors duration-200 hover:bg-[#b8863c]">
            Reserve Now
          </a>
        </div>
      </div>
    </section>
  )
}

export default Menu