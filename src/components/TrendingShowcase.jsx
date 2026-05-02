import { Link } from 'react-router-dom'

const trendingProducts = [
  {
    name: 'Kanchipuram Classic',
    subtitle: 'Deep Maroon & Antique Gold',
    tag: 'Trending',
    tagColor: 'bg-rose-600',
    image: '/images/trending_kanchipuram_1777612849675.png',
  },
  {
    name: 'Royal Banarasi',
    subtitle: 'Soft Peach Floral Motif',
    tag: 'Best Seller',
    tagColor: 'bg-amber-600',
    image: '/images/trending_banarasi_1777612872745.png',
  },
  {
    name: 'Midnight Kora',
    subtitle: 'Navy Blue & Silver Zari',
    tag: 'New',
    tagColor: 'bg-green-600',
    image: '/images/trending_midnight_1777612913171.png',
  },
  {
    name: 'Heritage Weaves',
    subtitle: 'Assorted Festive Silks',
    tag: 'Trending',
    tagColor: 'bg-rose-600',
    image: '/images/trending_heritage_1777612957880.png',
  },
  {
    name: 'Pattu Pavadai',
    subtitle: 'Golden Yellow Festive Wear',
    tag: 'Best Seller',
    tagColor: 'bg-amber-600',
    image: '/images/trending_pattu_1777612974978.png',
  },
]

function TrendingShowcase() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-12">
        <div className="flex items-end justify-between">
          <div>
            <div className="gold-accent-line mb-4"></div>
            <h2 className="font-display-lg text-3xl md:text-4xl text-stone-900 mb-2 tracking-tight">Trending Now</h2>
            <p className="text-stone-500 text-sm">Our most loved pieces this season</p>
          </div>
          <Link
            to="/trending"
            className="hidden sm:inline-flex items-center gap-2 text-rose-900 font-semibold text-sm uppercase tracking-wider hover:text-rose-700 transition-colors group"
          >
            View All
            <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
          </Link>
        </div>
      </div>

      {/* Horizontal Scroll */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex gap-4 md:gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide">
          {trendingProducts.map((product) => (
            <div
              key={product.name}
              className="group flex-shrink-0 w-[260px] sm:w-[300px] snap-start cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl premium-shadow premium-shadow-hover transition-all duration-500">
                <img
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  src={product.image}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                {/* Inquire button on hover */}
                <div className="absolute bottom-0 left-0 w-full p-4 md:p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <button className="w-full bg-white/95 backdrop-blur-sm text-stone-900 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-lg hover:bg-white transition-colors">
                    <svg className="w-4 h-4 text-green-600" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Inquire on WhatsApp
                  </button>
                </div>
                {/* Tag */}
                <div className="absolute top-4 left-4">
                  <span className={`${product.tagColor} text-white px-3 py-1 text-[10px] sm:text-[11px] font-bold uppercase rounded-full tracking-wider shadow-md`}>
                    {product.tag}
                  </span>
                </div>
              </div>
              <div className="mt-4 px-1">
                <h3 className="font-semibold text-stone-900 text-base mb-0.5">{product.name}</h3>
                <p className="text-stone-400 text-xs sm:text-sm">{product.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sm:hidden text-center mt-6">
        <Link
          to="/trending"
          className="inline-flex items-center gap-2 text-rose-900 font-semibold text-sm uppercase tracking-wider"
        >
          View All Collections <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </Link>
      </div>
    </section>
  )
}

export default TrendingShowcase
