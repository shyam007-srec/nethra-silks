import { useState, useEffect, useCallback } from 'react'

const reviews = [
  {
    name: 'Priya R.',
    stars: 5,
    text: '"The collection is simply stunning. I found the perfect saree for my cousin\'s wedding. The modern patterns combined with traditional weaving techniques are exactly what I was looking for."',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDt_P903jzxGGWrPXgRQxzh1xJgksF3rrEsOp3I9BbZ6ElOfwEXY-s8PpmTIe7faqcghBtVErKtiA-qxcZgiIj70kdrqoUJcbvarkUDHYn2vWbqODGqxd21D4QUxEDtdthXAgQky4sF4b52VqU-KQH8GY-RpWFoXgOYqMGJiLdB7KFwzENZtXCDdeztYWQEQULT3gOhhrsmWJUU8buxISJyyJ_A8gFXQYZQsine045b74dpSbtLDADQkZefEu6hHy3PSwK0PnmtbVjv',
    featured: true,
  },
  {
    name: 'Ananya K.',
    stars: 4,
    text: '"Quality is excellent — the silk feels incredibly luxurious. You can truly tell these pieces are crafted with care and heritage expertise."',
    avatar: null,
    letter: 'A',
  },
  {
    name: 'Karthik S.',
    stars: 5,
    text: '"Good shopping experience — the staff was incredibly helpful in guiding me through the different weaves and colors."',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGJqeYyZFGdhcbdLnBBF9CQPcC2BtcKuukRIGzmvx7dsRkA8uQ7IRNu-aanXI1gRxmbBAJ7ruvlNzJmylijXPHci__xBOO3-IbpfwZFag9aPnsVux-9IyANSNAFxsV3AU9fwHS8Au4Sbg4kAugyflgyDzu26pg83NtEaWjeaoee1TZwYVHQroqgJIf0UCY9P_djB3vHI8meX9VXQTL17SSPFyRdjR3Dmc2P3E_GNzk1hiK9nFtzTiH28AZZ-KbfB1s8vUe7QMXzUvm',
  },
]

function ReviewsCarousel() {
  const [active, setActive] = useState(0)

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % reviews.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="gold-accent-line mx-auto mb-4"></div>
          <h2 className="font-display-lg text-3xl md:text-4xl text-stone-900 mb-3 tracking-tight">What Customers Say</h2>
          <p className="text-stone-500 text-sm">Real reviews from real people</p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className={`relative rounded-2xl p-7 transition-all duration-500 cursor-pointer ${
                i === active
                  ? 'bg-stone-900 text-white scale-[1.03] shadow-[0_20px_60px_rgba(0,0,0,0.15)]'
                  : 'bg-stone-50 text-stone-900 hover:bg-stone-100'
              }`}
              onClick={() => setActive(i)}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: r.stars }).map((_, j) => (
                  <span
                    key={j}
                    className={`material-symbols-outlined text-base ${i === active ? 'text-amber-400' : 'text-amber-500'}`}
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
              </div>

              {/* Text */}
              <p className={`text-sm leading-relaxed mb-6 ${i === active ? 'text-white/80' : 'text-stone-500'}`}>
                {r.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 mt-auto">
                {r.avatar ? (
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/20">
                    <img alt={r.name} className="w-full h-full object-cover" src={r.avatar} />
                  </div>
                ) : (
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${i === active ? 'bg-white/20 text-white' : 'bg-rose-100 text-rose-800'}`}>
                    {r.letter}
                  </div>
                )}
                <div>
                  <span className={`font-semibold text-sm block ${i === active ? 'text-white' : 'text-stone-900'}`}>{r.name}</span>
                  <span className={`text-[11px] ${i === active ? 'text-white/50' : 'text-stone-400'}`}>Verified Customer</span>
                </div>
              </div>

              {/* Active indicator */}
              {i === active && (
                <div className="absolute top-4 right-4">
                  <span className="text-amber-400 text-2xl font-serif">&ldquo;</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-10">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === active ? 'bg-rose-900 w-8' : 'bg-stone-300 w-2 hover:bg-stone-400'
              }`}
              aria-label={`Review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ReviewsCarousel
