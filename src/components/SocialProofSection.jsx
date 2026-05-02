const reviews = [
  {
    id: 1,
    name: 'Ananya S.',
    role: 'Bride-to-be',
    quote: '"The silk quality is unmatched. I found the perfect Kanchipuram for my wedding. The staff made the whole experience so personal and memorable."',
    stars: 5,
  },
  {
    id: 2,
    name: 'Meenakshi R.',
    role: 'Regular Customer',
    quote: '"I have been buying from Nethras for 8 years. Their festive collection never disappoints, and their attention to detail is just exceptional."',
    stars: 5,
  },
  {
    id: 3,
    name: 'Priya V.',
    role: 'First-time Visitor',
    quote: '"Walking into the boutique feels like stepping into a different era. The heritage designs combined with modern elegance is truly beautiful."',
    stars: 5,
  },
]

function SocialProofSection() {
  return (
    <section className="py-24 bg-stone-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.15em] mb-4 shadow-sm text-stone-600">
            <span className="text-yellow-500 text-sm">⭐</span> 4.9/5 Average Rating
          </div>
          <h2 className="font-serif font-bold text-3xl md:text-5xl text-stone-900 mb-6">Loved by Our Customers</h2>
          <p className="text-stone-500 text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Read what our extended family of customers has to say.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 stagger-children">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white p-10 rounded-3xl premium-shadow hover:shadow-[0_20px_40px_rgba(136,19,55,0.08)] transition-all duration-300 hover:-translate-y-2 border border-stone-100 flex flex-col">
              <div className="flex text-yellow-500 mb-6">
                {[...Array(review.stars)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined text-xl">star</span>
                ))}
              </div>
              <p className="font-serif italic text-stone-700 text-lg leading-relaxed flex-grow mb-8">
                {review.quote}
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 font-bold font-serif text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-stone-900">{review.name}</h4>
                  <p className="text-stone-500 text-sm">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SocialProofSection
