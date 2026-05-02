import { Link } from 'react-router-dom'

function ContactCta() {
  return (
    <section className="py-24 bg-rose-950 text-white text-center px-6 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[150%] bg-white blur-[150px] rounded-full"></div>
      </div>
      
      <div className="max-w-3xl mx-auto relative z-10 animate-fade-in-up">
        <span className="material-symbols-outlined text-6xl mb-8 block text-yellow-500/80">help_center</span>
        <h2 className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
          Need Help Choosing the Perfect Outfit?
        </h2>
        <p className="font-sans text-xl opacity-80 mb-12 max-w-2xl mx-auto leading-relaxed">
          Our team is ready to assist you instantly. Drop us a message or visit our store for a personalized shopping experience.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white font-bold py-4 px-10 rounded-xl hover:bg-green-500 transition-all duration-300 w-full sm:w-auto tracking-widest uppercase flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(22,163,74,0.3)] hover:shadow-[0_8px_30px_rgba(22,163,74,0.4)] hover:-translate-y-1"
          >
            <span className="material-symbols-outlined text-[20px]">chat</span> Chat on WhatsApp
          </a>
          <Link
            to="/contact"
            className="bg-transparent border-2 border-white/30 text-white font-bold py-4 px-10 rounded-xl hover:bg-white/10 hover:border-white/50 transition-all duration-300 w-full sm:w-auto tracking-widest uppercase inline-flex items-center justify-center gap-2 hover:-translate-y-1"
          >
            Visit Store
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ContactCta
