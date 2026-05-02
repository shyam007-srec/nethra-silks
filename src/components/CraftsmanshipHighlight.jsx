function CraftsmanshipHighlight() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="grid md:grid-cols-12 gap-12 lg:gap-20 items-center">
        <div className="md:col-span-7 relative h-[500px] lg:h-[650px] rounded-3xl overflow-hidden premium-shadow group animate-fade-in-up">
          <img
            alt="Macro shot of golden zari embroidery on deep maroon silk fabric showing intricate artisan detailing"
            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.08]"
            src="/images/whyus_craft_1777626238217.png"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent opacity-80"></div>
          <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/20 transform transition-transform duration-500 group-hover:-translate-y-2">
            <span className="font-sans text-xs text-rose-800 uppercase tracking-[0.2em] block mb-2 font-bold">The Detail</span>
            <span className="font-serif font-bold text-stone-900 block text-2xl">Pure Gold Zari Work</span>
          </div>
        </div>
        <div className="md:col-span-5 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="font-serif font-bold text-3xl md:text-5xl text-stone-900 mb-8 leading-tight">
            The Art of Craftsmanship
          </h2>
          <p className="text-stone-600 mb-8 leading-relaxed text-lg">
            True luxury is found in the details that often go unnoticed at first glance. At Nethras, we celebrate the painstakingly slow process of traditional handloom weaving.
          </p>
          <div className="pl-6 border-l-4 border-yellow-500 mb-8 py-2 bg-stone-50/50 rounded-r-lg">
            <p className="font-serif italic text-xl text-stone-800 leading-snug">
              "Every thread reflects <span className="text-yellow-600 font-bold">patience</span>, <span className="text-yellow-600 font-bold">precision</span>, and <span className="text-yellow-600 font-bold">heritage craftsmanship</span>."
            </p>
          </div>
          <p className="text-stone-600 leading-relaxed text-lg mb-8">
            Every saree in our collection is a canvas where master weavers employ techniques passed down through generations, utilizing pure zari and intricate jacquard looms to create masterpieces that transcend fleeting trends.
          </p>
          <a
            className="inline-flex items-center gap-2 text-rose-900 font-semibold text-sm uppercase tracking-widest hover:text-rose-700 transition-colors group"
            href="#"
          >
            Learn About Our Process <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default CraftsmanshipHighlight
