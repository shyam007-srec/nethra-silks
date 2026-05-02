const featured = [
  {
    id: 1,
    name: 'Priya R.',
    role: 'Bride-to-be',
    quote: '"Designs are always trendy and unique. I found the perfect saree for my wedding here. The modern patterns combined with traditional weaving techniques are exactly what I was looking for. One of my favorite shops in Erode."',
    stars: 5,
  },
  {
    id: 2,
    name: 'Ananya K.',
    role: 'Regular Customer',
    quote: '"The silk feels incredibly luxurious against the skin. You can truly tell that these pieces are crafted with care and heritage expertise. A worthwhile investment for any collection."',
    stars: 5,
  },
]

function FeaturedReviews() {
  return (
    <section className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-stone-900 mb-4">Featured Stories</h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-yellow-600 to-yellow-300 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 stagger-children">
          {featured.map((review) => (
            <div key={review.id} className="bg-white p-10 md:p-14 rounded-3xl premium-shadow hover:shadow-[0_20px_40px_rgba(136,19,55,0.08)] transition-all duration-500 hover:-translate-y-2 border border-stone-100 relative group">
              <span className="absolute top-8 right-10 text-8xl font-serif text-stone-100 group-hover:text-rose-50 transition-colors duration-500 leading-none">"</span>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex text-yellow-500 mb-8">
                  {[...Array(review.stars)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
                
                <p className="font-serif italic text-stone-700 text-xl md:text-2xl leading-relaxed flex-grow mb-10">
                  {review.quote}
                </p>
                
                <div className="flex items-center gap-5 mt-auto pt-8 border-t border-stone-100">
                  <div className="w-14 h-14 rounded-full bg-rose-900 flex items-center justify-center text-white font-bold font-serif text-2xl shadow-md">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-lg">{review.name}</h4>
                    <p className="text-stone-500 text-sm uppercase tracking-wider">{review.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedReviews
