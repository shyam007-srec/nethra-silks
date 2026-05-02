function TrustStats() {
  return (
    <section className="py-8 bg-white border-b border-stone-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {/* Rating */}
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
              <span className="text-amber-500 text-xl">⭐</span>
            </div>
            <div>
              <span className="font-bold text-lg text-stone-900 block leading-tight">4.3 / 5</span>
              <span className="text-[11px] text-stone-400 uppercase tracking-wider">88+ Reviews</span>
            </div>
          </div>

          {/* Trendy */}
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-xl text-rose-800">auto_awesome</span>
            </div>
            <div>
              <span className="font-bold text-sm text-stone-900 block leading-tight">Trendy Designs</span>
              <span className="text-[11px] text-stone-400 uppercase tracking-wider">Updated Weekly</span>
            </div>
          </div>

          {/* Quality */}
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-xl text-amber-700">workspace_premium</span>
            </div>
            <div>
              <span className="font-bold text-sm text-stone-900 block leading-tight">Premium Fabrics</span>
              <span className="text-[11px] text-stone-400 uppercase tracking-wider">Hand-picked</span>
            </div>
          </div>

          {/* Service */}
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-xl text-green-700">verified</span>
            </div>
            <div>
              <span className="font-bold text-sm text-stone-900 block leading-tight">Trusted Store</span>
              <span className="text-[11px] text-stone-400 uppercase tracking-wider">Local Favorite</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrustStats
