const pillars = [
  { icon: "🌿", title: "Fresh Ingredients",  body: "Sourced daily from trusted local markets. No shortcuts — every ingredient chosen with care." },
  { icon: "😋", title: "Authentic Taste",     body: "Generations of African cooking wisdom in every dish. Flavours that remind you of home." },
  { icon: "✅", title: "Reliable & Trusted",  body: "Consistent quality, on-time delivery, and a service that genuinely cares about your experience." },
];

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 lg:py-32 bg-[#FDF6EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* ── Text column ── */}
          <div className="reveal">
            <span className="inline-block bg-[#D94F1E]/10 text-[#D94F1E] text-[11px] font-bold tracking-[.2em] uppercase px-4 py-2 rounded-full mb-5 sm:mb-6">
              Our Story
            </span>
            <h2 className="serif text-[clamp(2rem,5vw,4rem)] font-bold text-[#1A0F08] leading-tight mb-5 sm:mb-6">
              More Than a Meal —
              <br />
              <em className="text-fire">An Experience</em>
            </h2>
            <p className="text-[#6B3F24] text-base sm:text-lg leading-relaxed mb-4 sm:mb-5">
              <strong className="text-[#D94F1E]">Chizzychops &amp; Grillz</strong> is a women-owned restaurant 
              known for delicious African dishes, grilled meals, and fast delivery services in Lagos.
            </p>
            <p className="text-[#6B3F24] text-sm sm:text-base leading-relaxed mb-8 sm:mb-10">
              Born from a passion for home cooking and a vision to make authentic flavours accessible 
              to everyone — we serve Alimosho, Akowonjo and surrounding communities with warm food 
              and even warmer service. Every dish is made fresh, packed with love, and delivered 
              with pride.
            </p>

            {/* Stats row */}
            <div className="flex gap-6 sm:gap-10 mb-8 sm:mb-10">
              {[
                { num: "4.9★", label: "Rating" },
                { num: "500+", label: "Happy Customers" },
                { num: "3+",   label: "Years in Lagos" },
              ].map(s => (
                <div key={s.label}>
                  <div className="serif text-2xl sm:text-3xl font-bold text-[#D94F1E]">{s.num}</div>
                  <div className="text-[#C4956A] text-xs mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/2348094946923?text=Hi%2C%20I%27d%20like%20to%20know%20more!"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1A0F08] text-white font-semibold px-6 sm:px-7 py-3 sm:py-3.5 rounded-full hover:bg-[#D94F1E] transition-colors duration-300 text-sm sm:text-base"
            >
              Chat With Us →
            </a>
          </div>

          {/* ── Visual column ── */}
          <div className="reveal flex flex-col gap-4 sm:gap-5">
            {/* Hero image */}
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden h-52 sm:h-[280px] shadow-2xl">
              <div
                className="absolute inset-0 bg-cover bg-center dish-img"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1567364816519-cbc9c4ffe1eb?w=900&q=80')" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0F08]/60 to-transparent" />
              <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 shadow-xl">
                <p className="text-[#D94F1E] font-bold text-xs sm:text-sm">💚 Women-Owned</p>
                <p className="text-[#6B3F24] text-[10px] sm:text-xs">Proudly serving Lagos</p>
              </div>
            </div>

            {/* Pillars */}
            {pillars.map(p => (
              <div key={p.title} className="card-hover flex gap-3 sm:gap-4 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-sm border border-[#F5E8D0]">
                <div className="text-2xl sm:text-3xl shrink-0 mt-0.5">{p.icon}</div>
                <div>
                  <h3 className="font-bold text-[#1A0F08] mb-1 text-sm sm:text-base">{p.title}</h3>
                  <p className="text-[#C4956A] text-xs sm:text-sm leading-relaxed">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
