import { useState } from 'react'

const filters = ['All', 'Silk Sarees', 'Kurtis', 'Kids Wear', 'Festive']

const featuredProduct = {
  name: 'Bridal Kanchipuram Masterpiece',
  desc: 'A testament to generational craftsmanship. Handwoven over 45 days with pure gold zari, designed for the modern bride who honors her roots.',
  price: 'From ₹14,999',
  badge: "EDITOR'S PICK",
  image: '/images/trending_featured_1777613850097.png',
}

const products = [
  {
    name: 'Kanchipuram Classic',
    subtitle: 'Dark maroon silk with antique gold drape — a wardrobe essential for festive elegance.',
    tag: 'Trending',
    tagColor: 'bg-gradient-to-r from-yellow-600 to-yellow-500',
    aspect: 'aspect-[3/4]',
    image: '/images/trending_kanchipuram_1777612849675.png',
    category: 'Silk Sarees',
  },
  {
    name: 'Royal Banarasi',
    subtitle: 'Soft peach floral motifs on luxurious silk — perfect for intimate ceremonies.',
    tag: 'Best Seller',
    tagColor: 'bg-gradient-to-r from-rose-800 to-rose-700',
    aspect: 'aspect-[4/5]',
    image: '/images/trending_banarasi_1777612872745.png',
    category: 'Silk Sarees',
  },
  {
    name: 'Midnight Kora',
    subtitle: 'Dark navy silk with subtle silver zari — moody, elegant, and effortlessly striking.',
    tag: 'New',
    tagColor: 'bg-gradient-to-r from-green-700 to-green-600',
    aspect: 'aspect-[3/4]',
    image: '/images/trending_midnight_1777612913171.png',
    category: 'Silk Sarees',
  },
  {
    name: 'Heritage Weaves',
    subtitle: 'Assorted rich festive silks — curated for grand celebrations and traditions.',
    tag: 'Limited',
    tagColor: 'bg-gradient-to-r from-red-900 to-red-800',
    aspect: 'aspect-square',
    image: '/images/trending_heritage_1777612957880.png',
    category: 'Festive',
  },
  {
    name: 'Pattu Pavadai',
    subtitle: 'Traditional golden yellow & pink — keeping our heritage alive in the little ones.',
    tag: 'Best Seller',
    tagColor: 'bg-gradient-to-r from-rose-800 to-rose-700',
    aspect: 'aspect-[3/4]',
    image: '/images/trending_pattu_1777612974978.png',
    category: 'Kids Wear',
  },
  {
    name: 'Designer Anarkali',
    subtitle: 'Flowing pastel georgette with intricate hand-embroidery.',
    tag: 'New',
    tagColor: 'bg-gradient-to-r from-green-700 to-green-600',
    aspect: 'aspect-[3/4]',
    image: '/images/category_kurtis_1777612649542.png',
    category: 'Kurtis',
  },
]

function TrendingSection() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProducts = activeFilter === 'All' 
    ? products 
    : products.filter(p => p.category === activeFilter)

  return (
    <section className="py-24 bg-stone-50 overflow-hidden" id="trending">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* 1. HEADER UPGRADE */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-stone-200 pb-8">
          <div className="animate-fade-in-up">
            <div className="w-16 h-[2px] bg-gradient-to-r from-yellow-600 to-yellow-300 mb-6"></div>
            <h2 className="font-serif font-bold text-4xl md:text-5xl text-stone-900 mb-4 tracking-tight">Trending Collections</h2>
            <p className="font-sans text-stone-500 text-lg md:text-xl">Handpicked designs loved by our customers this season.</p>
          </div>
          <a
            href="#"
            className="hidden md:inline-flex items-center gap-2 text-rose-900 font-semibold uppercase tracking-widest text-sm hover:text-rose-700 transition-colors group mt-6 md:mt-0"
          >
            View Full Collection
            <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">arrow_forward</span>
          </a>
        </div>

        {/* 2. FILTER BAR */}
        <div className="flex overflow-x-auto scrollbar-hide gap-4 mb-16 pb-2 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`whitespace-nowrap px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 relative ${
                activeFilter === filter
                  ? 'bg-rose-900 text-white shadow-[0_6px_20px_rgba(136,19,55,0.3)] scale-105'
                  : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-900 border border-stone-200 hover:shadow-sm'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* 3. FEATURED PRODUCT */}
        <div className="bg-white rounded-3xl overflow-hidden premium-shadow mb-16 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex flex-col md:flex-row">
            {/* Image Side */}
            <div className="md:w-[55%] relative aspect-[4/3] md:aspect-auto">
              <img
                src={featuredProduct.image}
                alt={featuredProduct.name}
                className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
              />
              <div className="absolute top-6 left-6">
                <span className="bg-white/95 backdrop-blur-sm text-stone-900 px-5 py-2 text-xs font-bold uppercase rounded-full shadow-sm tracking-[0.2em]">
                  {featuredProduct.badge}
                </span>
              </div>
            </div>
            {/* Content Side */}
            <div className="md:w-[45%] p-10 md:p-14 flex flex-col justify-center bg-gradient-to-br from-stone-50 to-white">
              <h3 className="font-serif font-bold text-4xl md:text-[2.75rem] leading-tight text-stone-900 mb-6">{featuredProduct.name}</h3>
              <p className="text-stone-600 mb-10 leading-relaxed text-lg">
                {featuredProduct.desc}
              </p>
              
              <div className="w-12 h-0.5 bg-yellow-500/60 mb-4"></div>
              <div className="text-2xl text-rose-900 font-serif font-semibold mb-12 tracking-wide">
                {featuredProduct.price}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-5 mt-auto">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 hover:brightness-110 text-white font-semibold text-sm py-4 px-6 rounded-xl transition-all duration-300 shadow-[0_4px_16px_rgba(22,163,74,0.3)] hover:-translate-y-1 uppercase tracking-wider"
                >
                  <span className="material-symbols-outlined text-[20px]">chat</span>
                  Chat on WhatsApp
                </a>
                <a
                  href="#"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-transparent border border-stone-300 hover:border-stone-900 text-stone-900 hover:bg-stone-50 font-semibold text-sm py-4 px-6 rounded-xl transition-all duration-300 hover:-translate-y-1 uppercase tracking-wider"
                >
                  View Details
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 4. PRODUCT GRID */}
        {/* Mobile: Horizontal scroll. Desktop: CSS Grid */}
        <div className="flex overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-12 gap-y-12 gap-x-8 pb-8 md:pb-0 scrollbar-hide snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 stagger-children min-h-[400px]">
          
          {filteredProducts.length === 0 ? (
            <div className="lg:col-span-12 py-20 text-center text-stone-500 font-serif text-xl w-full">
              No exclusive designs available right now. Please check back later.
            </div>
          ) : (
            filteredProducts.map((product, i) => {
              const isLarge = i < 2;
              return (
                <div key={product.name} className={`${isLarge ? 'lg:col-span-6 w-[300px]' : 'lg:col-span-4 w-[280px]'} md:w-full flex-shrink-0 snap-center group relative bg-white rounded-2xl premium-shadow hover:shadow-[0_20px_50px_-12px_rgba(87,0,0,0.15)] transition-all duration-300 hover:-translate-y-1.5 cursor-pointer overflow-hidden`}>
                  <div className={`relative w-full ${product.aspect} overflow-hidden`}>
                    <img
                      alt={product.name}
                      className="w-full h-full object-cover object-[center_15%] transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      src={product.image}
                    />
                    {/* Badges */}
                    <div className={`absolute z-10 ${isLarge ? 'top-5 left-5' : 'top-4 left-4'}`}>
                      <span className={`${product.tagColor} text-white font-bold uppercase rounded-full tracking-[0.15em] shadow-sm ${isLarge ? 'px-4 py-1.5 text-[11px]' : 'px-3.5 py-1 text-[10px]'}`}>
                        {product.tag}
                      </span>
                    </div>
                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3">
                      <button className={`bg-white text-stone-900 rounded-full font-semibold flex items-center justify-center gap-2 shadow-xl hover:scale-105 transition-transform uppercase tracking-wider ${isLarge ? 'px-6 py-3 text-sm' : 'px-5 py-2.5 text-xs'}`}>
                        <span className={`material-symbols-outlined ${isLarge ? 'text-[18px]' : 'text-[16px]'}`}>visibility</span>
                        Quick View
                      </button>
                      <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className={`bg-green-600 text-white rounded-full font-semibold flex items-center justify-center gap-2 shadow-xl hover:scale-105 transition-transform uppercase tracking-wider ${isLarge ? 'px-6 py-3 text-sm' : 'px-5 py-2.5 text-xs'}`}>
                        <span className={`material-symbols-outlined ${isLarge ? 'text-[18px]' : 'text-[16px]'}`}>chat</span>
                        {isLarge ? 'Chat on WhatsApp' : 'WhatsApp'}
                      </a>
                    </div>
                  </div>
                  <div className={isLarge ? 'p-8' : 'p-6'}>
                    <h3 className={`font-serif font-bold text-stone-900 ${isLarge ? 'text-xl mb-3' : 'text-lg mb-2'}`}>{product.name}</h3>
                    <p className={`text-stone-500 leading-relaxed ${isLarge ? 'text-sm' : 'text-sm line-clamp-2'}`}>{product.subtitle}</p>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="md:hidden text-center mt-10">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-rose-900 font-semibold text-sm uppercase tracking-widest"
          >
            View Full Collection <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>

        {/* 10. SECTION CTA */}
        <div className="mt-28">
          <div className="bg-stone-950 rounded-3xl py-14 px-8 md:py-20 md:px-14 flex flex-col md:flex-row items-center justify-between gap-10 premium-shadow">
            <div className="text-center md:text-left">
              <h3 className="font-serif font-bold text-white text-3xl md:text-4xl mb-4 tracking-tight">Explore More Exclusive Designs</h3>
              <p className="text-white/60 max-w-md text-lg">Our collection updates weekly. Let us help you find the perfect outfit for your next occasion.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-5 w-full md:w-auto">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 hover:brightness-110 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 shadow-[0_8px_30px_rgba(22,163,74,0.3)] hover:-translate-y-1 uppercase tracking-wider whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px]">chat</span>
                Chat on WhatsApp
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/30 hover:border-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 hover:-translate-y-1 uppercase tracking-wider whitespace-nowrap"
              >
                View Full Collection
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default TrendingSection
