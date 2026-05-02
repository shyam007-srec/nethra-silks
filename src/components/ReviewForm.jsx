import { useState } from 'react'

function ReviewForm() {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)

  return (
    <section className="py-24 bg-stone-100 border-t border-stone-200">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-stone-900 mb-4">Share Your Experience</h2>
          <p className="text-stone-500 text-lg">We value your feedback and would love to hear about your visit.</p>
        </div>

        <div className="bg-white p-10 md:p-14 rounded-3xl premium-shadow animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            
            <div className="flex flex-col items-center mb-10">
              <span className="font-sans text-sm uppercase tracking-widest text-stone-500 mb-4 font-semibold">Your Rating</span>
              <div className="flex gap-2 cursor-pointer">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span 
                    key={star} 
                    className={`material-symbols-outlined text-4xl transition-colors duration-200 ${
                      (hoveredRating || rating) >= star ? 'text-yellow-500' : 'text-stone-200'
                    }`}
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    onClick={() => setRating(star)}
                  >
                    star
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative">
                <label className="block font-sans text-xs uppercase tracking-widest text-stone-500 mb-2 font-semibold" htmlFor="review-name">
                  Full Name
                </label>
                <input
                  className="w-full bg-stone-50 border border-stone-200 focus:border-rose-900 focus:ring-1 focus:ring-rose-900 transition-all font-sans text-stone-900 py-4 px-5 rounded-xl outline-none"
                  id="review-name"
                  placeholder="e.g. Priya R."
                  type="text"
                />
              </div>
              <div className="relative">
                <label className="block font-sans text-xs uppercase tracking-widest text-stone-500 mb-2 font-semibold" htmlFor="review-email">
                  Email Address (Optional)
                </label>
                <input
                  className="w-full bg-stone-50 border border-stone-200 focus:border-rose-900 focus:ring-1 focus:ring-rose-900 transition-all font-sans text-stone-900 py-4 px-5 rounded-xl outline-none"
                  id="review-email"
                  placeholder="For internal use only"
                  type="email"
                />
              </div>
            </div>

            <div className="relative">
              <label className="block font-sans text-xs uppercase tracking-widest text-stone-500 mb-2 font-semibold" htmlFor="review-text">
                Your Review
              </label>
              <textarea
                className="w-full bg-stone-50 border border-stone-200 focus:border-rose-900 focus:ring-1 focus:ring-rose-900 transition-all font-sans text-stone-900 py-4 px-5 rounded-xl outline-none resize-none"
                id="review-text"
                placeholder="Tell us about your experience, the fabric quality, or the staff..."
                rows="4"
              ></textarea>
            </div>

            <div className="text-center pt-6">
              <button
                className="bg-rose-900 text-white font-semibold text-sm px-10 py-4 rounded-xl hover:bg-rose-800 transition-all duration-300 uppercase tracking-widest shadow-[0_8px_20px_rgba(136,19,55,0.2)] hover:-translate-y-1 w-full md:w-auto"
                type="submit"
              >
                Submit Review
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default ReviewForm
