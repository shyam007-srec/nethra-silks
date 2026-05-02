function QuickActions() {
  const actions = [
    {
      id: 'call',
      title: 'Call Us',
      text: 'Speak directly with our team',
      icon: 'call',
      href: 'tel:+919876543210',
      color: 'bg-stone-50',
      iconColor: 'text-stone-700',
    },
    {
      id: 'whatsapp',
      title: 'Chat on WhatsApp',
      text: 'Instant replies to your queries',
      icon: 'chat',
      href: 'https://wa.me/919876543210',
      color: 'bg-green-50',
      iconColor: 'text-green-600',
    },
    {
      id: 'directions',
      title: 'Get Directions',
      text: 'Visit our Erode boutique',
      icon: 'directions',
      href: 'https://maps.google.com/?q=Nethras+Silks+Erode',
      color: 'bg-rose-50',
      iconColor: 'text-rose-800',
    },
  ]

  return (
    <section className="relative z-20 -mt-10 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
        {actions.map((action) => (
          <a
            key={action.id}
            href={action.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center text-center p-8 bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_40px_rgba(136,19,55,0.12)] transition-all duration-300 hover:-translate-y-2 border border-stone-100 group"
          >
            <div className={`w-16 h-16 rounded-full ${action.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
              <span className={`material-symbols-outlined text-3xl ${action.iconColor}`}>{action.icon}</span>
            </div>
            <h3 className="font-serif font-bold text-xl text-stone-900 mb-2">{action.title}</h3>
            <p className="text-stone-500 text-sm">{action.text}</p>
          </a>
        ))}
      </div>
    </section>
  )
}

export default QuickActions
