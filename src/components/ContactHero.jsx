function ContactHero() {
  return (
    <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden bg-stone-900">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Nethras Silks Boutique Interior"
          className="w-full h-full object-cover opacity-50 mix-blend-overlay"
          src="/images/whyus_hero_1777626200234.png"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-900/60 to-stone-900/80"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center animate-fade-in-up">
        {/* Trust Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white/90 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.15em] mb-8 shadow-lg">
          <span className="text-yellow-400">⭐</span> Trusted by 88+ happy customers
        </div>

        {/* Heading & Subtext */}
        <h1 className="font-serif font-bold text-4xl md:text-5xl lg:text-7xl text-white mb-6 leading-tight drop-shadow-lg">
          Visit Us & Explore Our Latest Collections
        </h1>
        <p className="font-sans text-white/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed drop-shadow-md mb-12">
          We’re here to help you find the perfect outfit. Drop by our store or connect with us instantly.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 hover:brightness-110 text-white font-bold py-4 px-10 rounded-xl transition-all duration-300 shadow-[0_8px_30px_rgba(22,163,74,0.3)] hover:shadow-[0_12px_40px_rgba(22,163,74,0.4)] hover:-translate-y-1 uppercase tracking-widest text-sm"
          >
            <span className="material-symbols-outlined text-[20px]">chat</span>
            Chat on WhatsApp
          </a>
          <a
            href="tel:+919876543210"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 font-bold py-4 px-10 rounded-xl transition-all duration-300 hover:-translate-y-1 uppercase tracking-widest text-sm"
          >
            <span className="material-symbols-outlined text-[20px]">call</span>
            Call Now
          </a>
        </div>
      </div>
    </section>
  )
}

export default ContactHero
