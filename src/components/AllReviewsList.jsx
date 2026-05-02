import { useState } from 'react'

const allReviewsData = [
  { id: 1, name: 'Sujatha V.', stars: 5, date: '2 days ago', text: 'Absolutely thrilled with my purchase. The Kanchipuram silk is authentic and the colors are even more vibrant in person. Highly recommend Nethras for bridal shopping.' },
  { id: 2, name: 'Karthik S.', stars: 4, date: '1 week ago', text: 'Bought a gift for my mother. The staff was incredibly helpful in guiding me through the different weaves and helping me choose the perfect color.' },
  { id: 3, name: 'Lakshmi N.', stars: 5, date: '2 weeks ago', text: 'The readymade collection is fantastic. Perfect fit and premium quality. Will definitely be visiting again for Diwali shopping.' },
  { id: 4, name: 'Radhika M.', stars: 5, date: '1 month ago', text: 'A true gem in Erode. The heritage designs combined with modern elegance is truly beautiful. Their pure zari work is impeccable.' },
  { id: 5, name: 'Deepa T.', stars: 4, date: '1 month ago', text: 'Beautiful collection of Kurtis. The fabric quality is very good for the price. I just wish they had more pastel shades.' },
  { id: 6, name: 'Bhavani R.', stars: 5, date: '2 months ago', text: 'I have been buying from Nethras for 8 years. Their festive collection never disappoints, and their attention to detail is just exceptional.' },
]

function AllReviewsList() {
  const [activeFilter, setActiveFilter] = useState('All')

  // Simple filtering logic
  const filteredReviews = allReviewsData.filter(review => {
    if (activeFilter === '5 Star') return review.stars === 5;
    if (activeFilter === '4 Star') return review.stars === 4;
    // 'Latest' can just be 'All' for this static demo, or we could sort
    return true; 
  })

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-stone-200 pb-8 animate-fade-in-up">
          <div>
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-stone-900 mb-3">Customer Experiences</h2>
            <p className="text-stone-500 text-lg">Read what others are saying about Nethras Silks.</p>
          </div>
          
          {/* Filters */}
          <div className="flex gap-3 mt-6 md:mt-0 overflow-x-auto scrollbar-hide w-full md:w-auto pb-2 md:pb-0">
            {['All', 'Latest', '5 Star', '4 Star'].map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`whitespace-nowrap px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 border ${
                  activeFilter === filter
                    ? 'bg-rose-900 border-rose-900 text-white shadow-md'
                    : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {filteredReviews.map(review => (
            <div key={review.id} className="bg-stone-50 p-8 rounded-2xl border border-stone-100 flex flex-col hover:shadow-lg transition-shadow duration-300">
              <div className="flex justify-between items-start mb-6">
                <div className="flex text-yellow-500">
                  {[...Array(review.stars)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
                <span className="text-stone-400 text-xs font-semibold uppercase tracking-wider">{review.date}</span>
              </div>
              
              <p className="text-stone-700 leading-relaxed flex-grow mb-8">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 font-bold font-serif">
                  {review.name.charAt(0)}
                </div>
                <h4 className="font-bold text-stone-900 text-sm">{review.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AllReviewsList
