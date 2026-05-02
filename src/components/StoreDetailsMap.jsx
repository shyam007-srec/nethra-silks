function StoreDetailsMap() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-stretch">
          
          {/* Left: Store Details Card */}
          <div className="lg:w-5/12 flex flex-col justify-center animate-fade-in-up">
            <span className="font-sans text-xs font-bold text-rose-800 uppercase tracking-widest mb-4 block">Physical Atelier</span>
            <h2 className="font-serif font-bold text-4xl md:text-5xl text-stone-900 mb-10 leading-tight">Our Erode Sanctuary</h2>
            
            <div className="bg-stone-50 rounded-3xl p-8 md:p-10 border border-stone-100 premium-shadow relative">
              {/* Open Now Indicator */}
              <div className="absolute top-8 right-8 flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-stone-100">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                </span>
                <span className="text-[10px] font-bold text-stone-600 uppercase tracking-widest">Open Now</span>
              </div>

              <div className="space-y-8">
                {/* Address */}
                <div>
                  <h3 className="font-sans text-xs text-stone-400 uppercase tracking-widest font-semibold mb-3">Location</h3>
                  <p className="font-serif text-lg text-stone-900 leading-relaxed">
                    64, Gandhiji Rd, Periyar Nagar,<br />Erode, Tamil Nadu 638001
                  </p>
                </div>

                {/* Contact */}
                <div>
                  <h3 className="font-sans text-xs text-stone-400 uppercase tracking-widest font-semibold mb-3">Contact</h3>
                  <a href="tel:+919876543210" className="font-serif text-lg text-rose-900 hover:text-rose-700 font-semibold transition-colors">
                    +91 98765 43210
                  </a>
                </div>

                <div className="w-full h-px bg-stone-200"></div>

                {/* Hours */}
                <div>
                  <h3 className="font-sans text-xs text-stone-400 uppercase tracking-widest font-semibold mb-5">Opening Hours</h3>
                  <div className="space-y-3 font-sans text-sm text-stone-600">
                    <div className="flex justify-between">
                      <span>Mon — Fri</span>
                      <span className="font-semibold text-stone-900">10:00 AM — 08:30 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span className="font-semibold text-stone-900">10:00 AM — 09:00 PM</span>
                    </div>
                    <div className="flex justify-between text-stone-400">
                      <span>Sunday</span>
                      <span className="italic">By Appointment Only</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Map Embed */}
          <div className="lg:w-7/12 flex flex-col animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden premium-shadow mb-6 flex-grow">
              {/* Fallback styling for loading */}
              <div className="absolute inset-0 bg-stone-100 flex items-center justify-center">
                <span className="material-symbols-outlined text-stone-300 text-5xl">map</span>
              </div>
              
              {/* Google Maps iframe (Generic Erode center for now) */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125322.44173167123!2d77.65345714470942!3d11.33962660144933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba96f46762f4671%3A0xd97da6e3d9c7facb!2sErode%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="absolute inset-0 w-full h-full border-0 z-10"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Store Location Map"
              ></iframe>
            </div>

            <a
              href="https://maps.google.com/?q=Nethras+Silks+Erode"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white border border-stone-200 text-stone-900 font-bold py-4 px-8 rounded-xl hover:bg-stone-50 hover:border-stone-300 transition-all duration-300 shadow-sm uppercase tracking-widest text-xs self-start lg:self-end group w-full lg:w-auto"
            >
              <span className="material-symbols-outlined text-rose-800 transition-transform group-hover:translate-x-1">directions</span>
              Open in Google Maps
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}

export default StoreDetailsMap
