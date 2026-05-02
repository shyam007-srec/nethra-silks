function WhyChooseSection() {
  return (
    <section id="why-us">
      {/* 1. HERO SECTION (EMOTIONAL IMPACT) */}
      <div className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden animate-fade-in">
        <div className="absolute inset-0 z-0">
          <img
            alt="Nethras Silks Boutique Interior"
            className="w-full h-full object-cover"
            src="/images/whyus_hero_1777626200234.png"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-900/50 to-stone-900/30"></div>
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white/90 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.15em] mb-6 shadow-lg">
            <span className="text-yellow-400">⭐</span> Trusted by 88+ happy customers
          </div>
          <h2 className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight drop-shadow-lg">
            More Than a Store —<br />A Tradition You Can Wear
          </h2>
          <p className="font-sans text-white/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Serving Erode with timeless silk collections and trusted craftsmanship
          </p>
        </div>
      </div>

      {/* 2. BRAND STORY SECTION (HUMANIZED CONTENT) */}
      <div className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 md:order-1 animate-fade-in-up">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-stone-900 mb-8">A Local Favorite in Erode</h2>
            
            <div className="space-y-6 text-stone-600 text-lg leading-relaxed mb-10">
              <p>
                Nestled in the heart of Erode, Nethras Silks began as a passionate endeavor to preserve the rich textile heritage of our region.
              </p>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-rose-800 shrink-0 mt-1">check_circle</span>
                  <span><strong>10+ years of trusted service</strong> to our local community.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-rose-800 shrink-0 mt-1">check_circle</span>
                  <span><strong>Serving families across generations</strong> for their most precious moments.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-rose-800 shrink-0 mt-1">check_circle</span>
                  <span><strong>Blending tradition with modern elegance</strong> to offer true quiet luxury.</span>
                </li>
              </ul>
            </div>

            <div className="pl-6 border-l-4 border-yellow-500 py-2 my-8">
              <p className="font-serif italic text-2xl text-stone-800 leading-snug">
                "Every saree we offer carries a story."
              </p>
            </div>

            <a
              className="inline-flex items-center gap-2 text-rose-900 font-semibold text-sm uppercase tracking-widest hover:text-rose-700 transition-colors group"
              href="#"
            >
              Discover Our Roots <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
            </a>
          </div>
          
          <div className="order-1 md:order-2 relative h-[500px] lg:h-[600px] w-full rounded-2xl overflow-hidden premium-shadow group animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <img
              alt="Elegant boutique interior with racks of vibrant silk sarees"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              src="/images/whyus_story_1777626218611.png"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseSection
