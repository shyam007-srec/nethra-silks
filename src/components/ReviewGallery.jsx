function ReviewGallery() {
  const images = [
    { src: '/images/whyus_trust_2_1777626318911.png', aspect: 'aspect-square md:col-span-2 md:row-span-2' },
    { src: '/images/trending_kanchipuram_1777612849675.png', aspect: 'aspect-[3/4]' },
    { src: '/images/whyus_trust_4_1777626361812.png', aspect: 'aspect-[4/3]' },
    { src: '/images/whyus_craft_1777626238217.png', aspect: 'aspect-[4/3]' },
    { src: '/images/trending_banarasi_1777612872745.png', aspect: 'aspect-[3/4]' },
  ];

  return (
    <section className="py-24 bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-stone-900 mb-4">The Nethras Experience</h2>
          <p className="text-stone-500 text-lg max-w-2xl mx-auto">
            Moments of joy, elegance, and heritage captured by our wonderful community.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 stagger-children">
          {images.map((img, index) => (
            <div 
              key={index} 
              className={`relative rounded-2xl overflow-hidden premium-shadow group cursor-pointer ${img.aspect} ${img.aspect.includes('col-span-2') ? 'col-span-2' : 'col-span-1 md:col-span-1'}`}
            >
              <img
                src={img.src}
                alt={`Customer Experience ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur-sm w-12 h-12 rounded-full flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="material-symbols-outlined text-stone-900">zoom_in</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ReviewGallery
