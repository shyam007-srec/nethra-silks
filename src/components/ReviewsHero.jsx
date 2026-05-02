function ReviewsHero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-stone-900">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Atmospheric boutique interior"
          className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          src="/images/whyus_story_1777626218611.png"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/90 via-stone-900/80 to-stone-900/90"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          
          {/* Left: Hero Text */}
          <div className="lg:w-1/2 text-center lg:text-left animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white/90 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.15em] mb-6 shadow-lg">
              <span className="text-yellow-400">⭐</span> Trusted by our community
            </div>
            <h1 className="font-serif font-bold text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight drop-shadow-lg">
              Loved by Our<br />Customers
            </h1>
            <p className="font-sans text-white/80 text-xl max-w-lg mx-auto lg:mx-0 leading-relaxed drop-shadow-md">
              Real experiences and moments of elegance from people who trust our collections.
            </p>
          </div>

          {/* Right: Rating Overview Card */}
          <div className="lg:w-1/2 w-full max-w-md animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="bg-white rounded-3xl p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-500 to-rose-700"></div>
              
              <div className="flex items-center justify-between border-b border-stone-100 pb-8 mb-8">
                <div className="text-center">
                  <span className="font-serif font-bold text-6xl text-stone-900 block mb-1">4.3</span>
                  <div className="flex text-yellow-500 text-lg justify-center mb-2">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined text-stone-300" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
                  </div>
                  <span className="text-stone-500 text-sm font-semibold uppercase tracking-wider">88+ Reviews</span>
                </div>
                
                {/* Progress Bars */}
                <div className="flex-1 ml-8 space-y-3">
                  {[
                    { stars: 5, pct: '75%' },
                    { stars: 4, pct: '15%' },
                    { stars: 3, pct: '7%' },
                    { stars: 2, pct: '2%' },
                    { stars: 1, pct: '1%' },
                  ].map((row) => (
                    <div key={row.stars} className="flex items-center gap-3">
                      <span className="text-sm font-bold text-stone-600 w-3">{row.stars}</span>
                      <span className="material-symbols-outlined text-[14px] text-yellow-500" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <div className="flex-1 h-2 bg-stone-100 rounded-full overflow-hidden">
                        <div className="h-full bg-rose-800 rounded-full" style={{ width: row.pct }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center">
                <p className="font-serif italic text-stone-600 text-lg">
                  "A legacy of trust woven through eighty-eight beautiful stories."
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default ReviewsHero
