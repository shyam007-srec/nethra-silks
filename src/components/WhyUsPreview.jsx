function WhyUsPreview() {
  const reasons = [
    {
      icon: 'diamond',
      title: 'Boutique-Style Designs',
      desc: 'Curated motifs you won\'t find in big stores',
      color: 'bg-rose-50 text-rose-800',
    },
    {
      icon: 'new_releases',
      title: 'Fresh Arrivals Weekly',
      desc: 'New collections added every week',
      color: 'bg-amber-50 text-amber-800',
    },
    {
      icon: 'storefront',
      title: 'Trusted Local Store',
      desc: 'Serving Erode families with love',
      color: 'bg-green-50 text-green-800',
    },
    {
      icon: 'spa',
      title: 'Comfort-First Fabrics',
      desc: 'Hand-picked for drape, luster & feel',
      color: 'bg-blue-50 text-blue-800',
    },
  ]

  return (
    <section className="py-20 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl premium-shadow">
              <img
                alt="Elegant boutique interior with racks of vibrant silk sarees"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="/images/nethras stors.png"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 bg-white rounded-2xl p-4 premium-shadow float-badge z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center">
                  <span className="text-amber-500 text-lg">⭐</span>
                </div>
                <div>
                  <span className="font-bold text-lg text-stone-900 block leading-tight">4.3</span>
                  <span className="text-[10px] text-stone-400 uppercase tracking-wider">88+ Reviews</span>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div>
            <div className="gold-accent-line mb-4"></div>
            <h2 className="font-display-lg text-3xl md:text-4xl text-stone-900 mb-3 tracking-tight">Why Customers Choose Nethras</h2>
            <p className="text-stone-500 mb-10 text-sm max-w-md">
              We don&apos;t just sell sarees — we help you find pieces that feel like they were made for you.
            </p>
            <div className="space-y-5 stagger-children">
              {reasons.map((r) => (
                <div key={r.title} className="flex items-start gap-4 group/item cursor-default">
                  <div className={`w-12 h-12 flex-shrink-0 rounded-xl ${r.color} flex items-center justify-center transition-transform duration-300 group-hover/item:scale-110`}>
                    <span className="material-symbols-outlined text-xl">{r.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 text-base mb-0.5">{r.title}</h3>
                    <p className="text-stone-400 text-sm">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyUsPreview
