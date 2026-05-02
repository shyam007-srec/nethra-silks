function ContactForm() {
  return (
    <section className="py-24 bg-white border-t border-stone-200">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-stone-900 mb-4">Send an Inquiry</h2>
          <p className="text-stone-500 text-lg">
            Looking for something specific? Leave a message and our team will get back to you shortly.
          </p>
        </div>

        <div className="bg-white p-10 md:p-14 rounded-3xl premium-shadow animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative">
                <label className="block font-sans text-xs uppercase tracking-widest text-stone-500 mb-2 font-semibold" htmlFor="contact-name">
                  Full Name
                </label>
                <input
                  className="w-full bg-stone-50 border border-stone-200 focus:border-rose-900 focus:ring-1 focus:ring-rose-900 transition-all font-sans text-stone-900 py-4 px-5 rounded-xl outline-none"
                  id="contact-name"
                  placeholder="e.g. Arjun Nair"
                  type="text"
                />
              </div>
              <div className="relative">
                <label className="block font-sans text-xs uppercase tracking-widest text-stone-500 mb-2 font-semibold" htmlFor="contact-phone">
                  Phone Number
                </label>
                <input
                  className="w-full bg-stone-50 border border-stone-200 focus:border-rose-900 focus:ring-1 focus:ring-rose-900 transition-all font-sans text-stone-900 py-4 px-5 rounded-xl outline-none"
                  id="contact-phone"
                  placeholder="+91 90000 00000"
                  type="tel"
                />
              </div>
            </div>

            <div className="relative">
              <label className="block font-sans text-xs uppercase tracking-widest text-stone-500 mb-2 font-semibold" htmlFor="contact-message">
                How can we help?
              </label>
              <textarea
                className="w-full bg-stone-50 border border-stone-200 focus:border-rose-900 focus:ring-1 focus:ring-rose-900 transition-all font-sans text-stone-900 py-4 px-5 rounded-xl outline-none resize-none"
                id="contact-message"
                placeholder="I am looking for a bridal Kanchipuram silk saree..."
                rows="4"
              ></textarea>
            </div>

            <div className="text-center pt-6">
              <button
                className="bg-rose-900 text-white font-semibold text-sm px-10 py-4 rounded-xl hover:bg-rose-800 transition-all duration-300 uppercase tracking-widest shadow-[0_8px_20px_rgba(136,19,55,0.2)] hover:-translate-y-1 w-full md:w-auto"
                type="submit"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default ContactForm
