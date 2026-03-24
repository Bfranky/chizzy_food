export default function Footer() {
  return (
    <footer className="bg-[#0D0906] py-12 sm:py-14 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 mb-10 sm:mb-12">

          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#D94F1E] to-[#E8A020] flex items-center justify-center text-white text-xs font-bold shrink-0">C&amp;G</div>
              <div className="serif text-white font-bold text-sm sm:text-base leading-snug">Chizzychops &amp; Grillz</div>
            </div>
            <p className="text-white/35 text-sm leading-relaxed mb-4">
              Women-owned restaurant serving authentic African meals and grills in Lagos. Fresh, fast, and made with love.
            </p>
            <div className="flex items-center gap-1">
              {["a","b","c","d","e"].map((_, i) => <span key={i} className="text-[#E8A020] text-sm">★</span>)}
              <span className="text-white/30 text-xs ml-2">4.9 / 5.0</span>
            </div>
          </div>

          <div>
            <p className="text-white text-xs font-bold tracking-[.2em] uppercase mb-4 sm:mb-5">Quick Links</p>
            <div className="grid grid-cols-2 sm:grid-cols-1 gap-2 sm:gap-3">
              {[["About Us","#about"],["Menu","#menu"],["Services","#services"],["Reviews","#reviews"],["Contact","#contact"]].map(([label,href]) => (
                <a key={href} href={href} className="text-white/35 hover:text-[#F07030] text-sm transition-colors">{label}</a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-white text-xs font-bold tracking-[.2em] uppercase mb-4 sm:mb-5">Contact</p>
            <div className="space-y-2.5 text-sm text-white/35">
              <p>📍 5 Obadare Close, Akowonjo, Lagos</p>
              <a href="tel:+2348094946923" className="block hover:text-[#F07030] transition-colors">📞 0809 494 6923</a>
              <p>🕐 Open · Closes 8:00 PM</p>
            </div>
            <a href="https://wa.me/2348094946923" target="_blank" rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 bg-[#25D366]/15 border border-[#25D366]/25 text-[#25D366] text-xs font-bold px-4 py-2.5 rounded-full hover:bg-[#25D366]/25 transition-colors">
              💬 WhatsApp Us
            </a>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-center">
          <p className="text-white/20 text-xs">© 2025 Chizzychops &amp; Grillz. All rights reserved. | Akowonjo, Lagos.</p>
          <p className="text-white/15 text-xs">Made with love for food lovers</p>
        </div>
      </div>
    </footer>
  );
}
