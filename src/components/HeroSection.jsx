import { Link } from 'react-router-dom'

function HeroSection() {
  return (
    <header className="relative w-full h-[100vh] min-h-[640px] max-h-[960px] flex items-center bg-black overflow-hidden">
      {/* Background with slow zoom */}
      <div
        className="absolute inset-0 bg-cover bg-center animate-[slowZoom_25s_ease-in-out_infinite_alternate]"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=2574&auto=format&fit=crop')"
        }}
      ></div>

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
        <div className="max-w-2xl animate-fade-in-up">
          {/* Urgency badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 mb-8 float-badge">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-white/90 text-xs font-medium uppercase tracking-widest">New arrivals available this week</span>
          </div>

          <h1 className="font-display-lg text-[clamp(36px,5vw,56px)] leading-[1.1] text-white mb-6 tracking-tight">
            Elegant Silk Sarees<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-200">&amp; Trendy Readymades</span>
            <br />in Erode
          </h1>

          <p className="font-body-lg text-white/70 mb-10 max-w-lg leading-relaxed text-lg">
            Discover boutique-style collections with premium fabrics at prices you&apos;ll love.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-6">
            <a
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold text-sm rounded-lg hover:from-green-500 hover:to-green-600 transition-all duration-300 uppercase tracking-wider shadow-[0_8px_30px_rgba(22,163,74,0.3)] hover:shadow-[0_12px_40px_rgba(22,163,74,0.4)] hover:-translate-y-0.5 pulse-glow"
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Shop on WhatsApp
            </a>
            <Link
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white font-semibold text-sm rounded-lg hover:bg-white/20 transition-all duration-300 uppercase tracking-wider hover:-translate-y-0.5"
              to="/contact"
            >
              <span className="material-symbols-outlined text-[18px]">storefront</span>
              Visit Store
            </Link>
          </div>

          {/* Micro Trust */}
          <div className="flex items-center gap-3 text-white/50 text-sm">
            <div className="flex -space-x-2">
              <div className="w-7 h-7 rounded-full bg-amber-700 border-2 border-white/20 flex items-center justify-center text-[10px] text-white font-bold">P</div>
              <div className="w-7 h-7 rounded-full bg-rose-800 border-2 border-white/20 flex items-center justify-center text-[10px] text-white font-bold">A</div>
              <div className="w-7 h-7 rounded-full bg-amber-600 border-2 border-white/20 flex items-center justify-center text-[10px] text-white font-bold">K</div>
            </div>
            <span>Trusted by <strong className="text-white/80">88+ happy customers</strong> · 4.3★ rating</span>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/40 text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="material-symbols-outlined text-white/40 text-sm">expand_more</span>
      </div>
    </header>
  )
}

export default HeroSection
