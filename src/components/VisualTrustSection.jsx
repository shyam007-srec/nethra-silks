function VisualTrustSection() {
  const images = [
    { src: '/images/whyus_trust_1_1777626271166.png', alt: 'Premium boutique exterior in warm evening lighting' },
    { src: '/images/whyus_trust_2_1777626318911.png', alt: 'Customers browsing colorful silk sarees' },
    { src: '/images/whyus_trust_3_1777626338244.png', alt: 'Elegant display racks of neatly folded silk sarees' },
    { src: '/images/whyus_trust_4_1777626361812.png', alt: 'Friendly boutique staff assisting a customer' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14 animate-fade-in-up">
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-stone-900 mb-4">Experience Our Store</h2>
          <p className="text-stone-500 text-lg max-w-2xl mx-auto">
            A welcoming space where every visit is a celebration of culture and elegance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-children">
          {images.map((img, idx) => (
            <div key={idx} className="relative aspect-[4/3] rounded-2xl overflow-hidden premium-shadow group">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default VisualTrustSection
