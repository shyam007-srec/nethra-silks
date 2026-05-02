function ContactPreview() {
  return (
    <section className="py-20 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="gold-accent-line mx-auto mb-4"></div>
          <h2 className="font-display-lg text-3xl md:text-4xl text-stone-900 mb-3 tracking-tight">Visit Our Store</h2>
          <p className="text-stone-500 text-sm">We&apos;d love to see you in person</p>
        </div>

        <div className="grid md:grid-cols-5 gap-8 items-start">
          {/* Map */}
          <div className="md:col-span-3 rounded-2xl overflow-hidden premium-shadow aspect-[16/10]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3909.8!2d77.7172!3d11.341!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDIwJzI3LjYiTiA3N8KwNDMnMDIuMCJF!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Nethras Silks Store Location"
              className="hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>

          {/* Info */}
          <div className="md:col-span-2 space-y-6">
            {/* Address */}
            <div className="bg-white rounded-2xl p-6 premium-shadow">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex-shrink-0 rounded-xl bg-rose-50 flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg text-rose-800">location_on</span>
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 text-sm mb-1">Address</h3>
                  <p className="text-stone-500 text-sm leading-relaxed">
                    64, Gandhiji Rd, Periyar Nagar,<br />Erode, Tamil Nadu 638001
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl p-6 premium-shadow">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex-shrink-0 rounded-xl bg-green-50 flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg text-green-700">phone</span>
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 text-sm mb-1">Phone</h3>
                  <a href="tel:+919876543210" className="text-rose-900 font-semibold text-sm hover:text-rose-700 transition-colors">
                    +91 98765 43210
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl p-6 premium-shadow">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex-shrink-0 rounded-xl bg-amber-50 flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg text-amber-700">schedule</span>
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 text-sm mb-2">Store Hours</h3>
                  <div className="text-sm text-stone-500 space-y-1">
                    <p>Mon — Sat: <span className="text-stone-800 font-medium">10:00 AM — 9:00 PM</span></p>
                    <p>Sunday: <span className="text-amber-700 font-medium italic">By Appointment</span></p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="flex gap-3">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-rose-900 text-white font-semibold text-sm py-3.5 rounded-xl hover:bg-rose-800 transition-colors uppercase tracking-wider"
              >
                <span className="material-symbols-outlined text-[16px]">directions</span>
                Directions
              </a>
              <a
                href="tel:+919876543210"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-white border-2 border-stone-200 text-stone-900 font-semibold text-sm py-3.5 rounded-xl hover:border-rose-300 hover:text-rose-900 transition-colors uppercase tracking-wider"
              >
                <span className="material-symbols-outlined text-[16px]">call</span>
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactPreview
