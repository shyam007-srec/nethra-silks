function StoreExperience() {
  const images = [
    { src: '/images/whyus_trust_1_1777626271166.png', alt: 'Boutique exterior view' },
    { src: '/images/whyus_trust_2_1777626318911.png', alt: 'Customer exploring collections' },
    { src: '/images/whyus_story_1777626218611.png', alt: 'Saree racks and displays' },
    { src: '/images/whyus_trust_3_1777626338244.png', alt: 'Staff assisting customer' },
  ]

  return (
    <section className="py-24 bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-stone-900 mb-4">Experience the Boutique</h2>
          <p className="text-stone-500 text-lg max-w-2xl mx-auto">
            A sanctuary of heritage and elegance. We invite you to experience the texture, colors, and craftsmanship in person.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {images.map((img, index) => (
            <div key={index} className="relative aspect-[4/3] rounded-3xl overflow-hidden premium-shadow group">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <span className="text-white font-sans text-sm font-semibold uppercase tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {img.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StoreExperience
