const categories = [
  {
    name: 'Silk Sarees',
    count: '120+ Designs',
    image: '/images/category_sarees_1777612626386.png',
  },
  {
    name: 'Kurtis',
    count: '80+ Styles',
    image: '/images/category_kurtis_1777612649542.png',
  },
  {
    name: 'Kids Wear',
    count: '50+ Picks',
    image: '/images/category_kids_1777612722835.png',
  },
  {
    name: 'Festive',
    count: '40+ Specials',
    image: '/images/category_festive_1777612749834.png',
  },
]

function CollectionsGrid() {
  return (
    <section className="py-20 bg-stone-50" id="collections">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="gold-accent-line mx-auto mb-4"></div>
          <h2 className="font-display-lg text-3xl md:text-4xl text-stone-900 mb-3 tracking-tight">Shop by Category</h2>
          <p className="text-stone-500 max-w-md mx-auto text-sm">
            Explore our curated collections — something for every occasion.
          </p>
        </div>

        {/* Mobile grid (2 cols) / Desktop grid (4 cols) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {categories.map((cat) => (
            <a
              key={cat.name}
              className="group relative overflow-hidden rounded-2xl bg-white premium-shadow premium-shadow-hover transition-all duration-500 cursor-pointer"
              href="#"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src={cat.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-full p-4 md:p-5">
                  <h3 className="text-white font-bold text-lg md:text-xl mb-0.5">{cat.name}</h3>
                  <span className="text-white/60 text-[10px] md:text-xs uppercase tracking-wider">{cat.count}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CollectionsGrid
