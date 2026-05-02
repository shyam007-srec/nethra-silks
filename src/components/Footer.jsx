import { Link } from 'react-router-dom'

const footerLinks = [
  { label: 'Collections', to: '/' },
  { label: 'Trending', to: '/trending' },
  { label: 'Why Us', to: '/why-us' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
]

function Footer() {
  return (
    <footer className="bg-stone-950 text-white w-full pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="text-2xl font-serif italic text-white/90 mb-4 block tracking-tight">
              Nethras Silks
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">
              Timeless Heritage, Modern Elegance. Premium silk sarees &amp; readymades in Erode, Tamil Nadu.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              <a href="https://www.instagram.com/nethrassilks" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/8 hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500 flex items-center justify-center transition-all duration-300 group">
                <span className="material-symbols-outlined text-lg text-white/60 group-hover:text-white">photo_camera</span>
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/8 hover:bg-green-600 flex items-center justify-center transition-all duration-300 group">
                <span className="material-symbols-outlined text-lg text-white/60 group-hover:text-white">chat</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/8 hover:bg-red-600 flex items-center justify-center transition-all duration-300 group">
                <span className="material-symbols-outlined text-lg text-white/60 group-hover:text-white">play_circle</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white/50 text-xs uppercase tracking-[0.2em] mb-5 font-semibold">Quick Links</h3>
            <div className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="text-white/40 text-sm hover:text-white/80 transition-colors hover:translate-x-1 transform inline-block"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white/50 text-xs uppercase tracking-[0.2em] mb-5 font-semibold">Get in Touch</h3>
            <div className="space-y-4 text-sm">
              <a href="tel:+919876543210" className="flex items-center gap-3 text-white/40 hover:text-white/80 transition-colors">
                <span className="material-symbols-outlined text-[18px]">call</span>
                +91 98765 43210
              </a>
              <p className="flex items-center gap-3 text-white/40">
                <span className="material-symbols-outlined text-[18px]">location_on</span>
                64, Gandhiji Rd, Erode
              </p>
              <p className="flex items-center gap-3 text-white/40">
                <span className="material-symbols-outlined text-[18px]">schedule</span>
                Mon-Sat: 10AM — 9PM
              </p>
            </div>
          </div>
        </div>

        {/* Divider + Bottom */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/25 text-xs">
            © 2024 Nethras Silks &amp; Readymades. All rights reserved.
          </p>
          <div className="flex gap-6 text-white/25 text-xs">
            <a href="#" className="hover:text-white/50 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/50 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
