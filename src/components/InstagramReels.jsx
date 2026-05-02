const reels = [
  { id: 'DXwmRUjCBin' },
  { id: 'DXxqfxkT2mr' },
  { id: 'DXmE1ahTgix' },
  { id: 'DXg7oLfEubK' },
]

function InstagramReels() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="text-center animate-fade-in-up">
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-stone-900 mb-4">Real Moments from Our Customers</h2>
          <p className="text-stone-500 text-lg max-w-2xl mx-auto">
            See how our collections look in real life, worn by real people.
          </p>
        </div>
      </div>

      {/* Horizontal Scroll for Reels */}
      <div className="flex gap-6 overflow-x-auto pl-6 md:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] pr-6 pb-10 snap-x snap-mandatory scrollbar-hide animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        {reels.map((reel, index) => (
          <div
            key={reel.id}
            className="flex-shrink-0 w-[300px] sm:w-[320px] snap-center bg-stone-50 rounded-3xl overflow-hidden premium-shadow relative"
          >
            {/* The iframe container */}
            <div className="relative w-full h-[540px] bg-stone-100 flex items-center justify-center">
              {/* Fallback loading state/bg */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-stone-400">
                <span className="material-symbols-outlined text-4xl mb-2 animate-pulse">video_library</span>
                <span className="text-sm font-semibold uppercase tracking-widest">Loading Reel...</span>
              </div>
              
              {/* Actual Instagram Embed */}
              <iframe
                src={`https://www.instagram.com/reel/${reel.id}/embed`}
                className="absolute inset-0 w-full h-full z-10"
                frameBorder="0"
                scrolling="no"
                allowtransparency="true"
                title={`Instagram Reel ${index + 1}`}
              ></iframe>
            </div>
            
            {/* Overlay to catch clicks if we wanted a custom play button, but IG embed handles its own play */}
            <div className="absolute top-4 left-4 z-20 pointer-events-none">
              <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1.5">
                <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" alt="Instagram" className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-900 mt-0.5">Reels</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="text-center mt-4">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-rose-900 font-semibold text-sm uppercase tracking-widest hover:text-rose-700 transition-colors group"
        >
          Follow us on Instagram <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
        </a>
      </div>
    </section>
  )
}

export default InstagramReels
