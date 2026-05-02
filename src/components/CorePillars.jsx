const pillars = [
  {
    icon: 'diamond',
    title: 'Unique Designs',
    description: 'Exclusive collections crafted to stand out and capture hearts.',
  },
  {
    icon: 'texture',
    title: 'Finest Fabrics',
    description: 'Handpicked, pure silks offering unparalleled drape, luster, and longevity.',
  },
  {
    icon: 'history_edu',
    title: 'Generational Trust',
    description: 'A legacy built over decades of serving our community\'s most cherished families.',
  },
  {
    icon: 'support_agent',
    title: 'Personal Styling',
    description: 'Dedicated attention to ensure your selection perfectly honors the occasion.',
  },
]

function CorePillars() {
  return (
    <section className="py-24 bg-stone-50 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-stone-900">Our Core Pillars</h2>
          <p className="text-stone-500 mt-4 max-w-xl mx-auto text-lg">
            The principles that guide our curation and define our relationship with every client.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 stagger-children">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="p-10 bg-white rounded-2xl premium-shadow hover:shadow-[0_20px_40px_rgba(136,19,55,0.1)] transition-all duration-300 hover:-translate-y-2 border border-stone-100 flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="material-symbols-outlined text-4xl text-rose-800">{pillar.icon}</span>
              </div>
              <h3 className="font-serif font-bold text-xl text-stone-900 mb-4">{pillar.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CorePillars
