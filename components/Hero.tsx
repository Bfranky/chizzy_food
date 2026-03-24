export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden grain">
      {/* BG image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1800&q=80')" }}
      />
      {/* Layered dark overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A0F08]/90 via-[#2E1A0E]/75 to-[#D94F1E]/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A0F08] via-[#1A0F08]/40 to-transparent" />

      {/* Ambient glows */}
      <div className="absolute top-1/3 right-[10%] w-[500px] h-[500px] rounded-full bg-[#F07030]/15 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-[5%]  w-[320px] h-[320px] rounded-full bg-[#D94F1E]/15 blur-[80px]  pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">

        {/* Trust badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-[10px] sm:text-xs font-semibold px-3 sm:px-5 py-2 sm:py-2.5 rounded-full mb-6 sm:mb-8 tracking-[.12em] uppercase">
          <span className="star-shimmer text-[#E8A020] text-xs sm:text-sm">★★★★★</span>
          4.9 Rated · Women-Owned · Lagos
        </div>

        {/* Headline */}
        <h1 className="serif text-[clamp(2.2rem,7vw,7rem)] font-bold text-white leading-[1.05] mb-4 sm:mb-5">
          Delicious{" "}
          <em className="text-fire not-italic">Home-Made</em>
          <br />
          Meals &amp; Grills
          <br />
          <span className="font-light italic opacity-90 text-[clamp(1.6rem,5vw,5rem)]">in Lagos</span>
        </h1>

        {/* Subheading */}
        <p className="text-white/65 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10 px-2">
          Fresh, tasty, and delivered fast to your doorstep.
          Authentic African flavours crafted with love, every single day.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center px-2 sm:px-0">
          <a
            href="https://wa.me/2348094946923?text=Hi%2C%20I%27d%20like%20to%20place%20an%20order!"
            target="_blank" rel="noopener noreferrer"
            className="group flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1db855] text-white font-bold text-base px-8 py-4 rounded-full shadow-2xl shadow-green-900/40 hover:shadow-green-800/60 hover:scale-105 active:scale-100 transition-all duration-300 w-full sm:w-auto"
          >
            <WAIcon />
            Order on WhatsApp
          </a>
          <a
            href="#menu"
            className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/25 text-white font-semibold text-base px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 w-full sm:w-auto"
          >
            View Menu
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
            </svg>
          </a>
        </div>

        {/* Micro trust pills */}
        <div className="mt-8 sm:mt-12 flex flex-wrap justify-center gap-2 sm:gap-3 px-2">
          {["🔥 Fresh Daily","⚡ Fast Delivery","🏆 4.9★ Rated","💚 Women-Owned","🍗 African Dishes"].map(t => (
            <span key={t} className="bg-white/8 backdrop-blur-sm border border-white/12 text-white/80 text-[10px] sm:text-[11px] font-medium px-3 sm:px-4 py-1.5 rounded-full">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-40">
        <span className="text-white text-[10px] tracking-[.3em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
}

function WAIcon() {
  return (
    <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.528 5.858L0 24l6.335-1.508A11.933 11.933 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.652-.491-5.184-1.349l-.372-.22-3.762.896.908-3.672-.24-.381A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
    </svg>
  );
}
