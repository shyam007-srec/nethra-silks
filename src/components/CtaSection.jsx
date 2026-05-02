import { Link } from 'react-router-dom'

function CtaSection() {
  return (
    <section className="py-24 bg-rose-950 text-white text-center px-6 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[120%] bg-white blur-[120px] rounded-full"></div>
      </div>
      
      <div className="max-w-3xl mx-auto relative z-10 animate-fade-in-up">
        <span className="material-symbols-outlined text-6xl mb-8 block text-yellow-500/80">storefront</span>
        <h2 className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
          Visit Us & Experience True Silk Craftsmanship
        </h2>
        <p className="font-sans text-xl opacity-80 mb-12 max-w-2xl mx-auto leading-relaxed">
          Explore our latest collections in-store or connect instantly on WhatsApp to find your perfect outfit.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link
            to="/contact"
            className="bg-white text-rose-950 font-bold py-4 px-10 rounded-xl hover:bg-stone-100 transition-all duration-300 w-full sm:w-auto tracking-widest uppercase inline-flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:-translate-y-1"
          >
            Visit Store
          </Link>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-transparent border-2 border-white/30 text-white font-bold py-4 px-10 rounded-xl hover:bg-white/10 hover:border-white/50 transition-all duration-300 w-full sm:w-auto tracking-widest uppercase flex items-center justify-center gap-2 hover:-translate-y-1"
          >
            <span className="material-symbols-outlined text-[20px]">chat</span> Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

export default CtaSection
