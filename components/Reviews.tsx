const reviews = [
  {
    name:   "Tolu Adeyemi",
    init:   "TA",
    role:   "Regular Customer",
    when:   "2 weeks ago",
    text:   "Yummy and tasty home-made food. Always a pleasant experience! The porridge is my absolute favourite — I order it at least twice a week! Genuinely feels like eating at home.",
    rating: 5,
    grad:   "from-[#D94F1E] to-[#F07030]",
  },
  {
    name:   "Chisom Obi",
    init:   "CO",
    role:   "Office Lunch Customer",
    when:   "1 month ago",
    text:   "Their fried rice and chicken is amazing and always delivered on time. My entire office now orders from Chizzychops regularly. The consistency is unmatched — 10/10 every time!",
    rating: 5,
    grad:   "from-[#F07030] to-[#E8A020]",
  },
  {
    name:   "Blessing Nwosu",
    init:   "BN",
    role:   "Event Client",
    when:   "3 weeks ago",
    text:   "They handled my birthday catering perfectly — guests are still asking where the food came from! The nkwobi was the talk of the night. Highly recommended for any event!",
    rating: 5,
    grad:   "from-[#E8A020] to-[#D94F1E]",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-16 sm:py-24 lg:py-32 bg-[#1A0F08] relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[400px] sm:w-[700px] h-[400px] sm:h-[700px] bg-[#D94F1E]/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10 sm:mb-16 reveal">
          <span className="inline-block bg-[#D94F1E]/20 text-[#F07030] border border-[#D94F1E]/30 text-[11px] font-bold tracking-[.2em] uppercase px-4 py-2 rounded-full mb-4 sm:mb-5">
            Customer Love
          </span>
          <h2 className="serif text-[clamp(2rem,5vw,4rem)] font-bold text-white mb-3 sm:mb-4">
            What Lagos Is <em className="text-fire">Saying</em>
          </h2>
          <p className="text-white/40 text-base sm:text-lg px-4">Don&apos;t take our word for it — hear from our happy family.</p>
        </div>

        {/* 1 col → 3 col */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className="card-hover relative bg-[#2E1A0E]/70 backdrop-blur border border-white/5 hover:border-[#D94F1E]/25 rounded-2xl sm:rounded-3xl p-5 sm:p-7 transition-colors duration-300 reveal"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <div className="absolute top-4 right-5 serif text-6xl sm:text-8xl text-[#D94F1E]/10 leading-none select-none">&ldquo;</div>

              <div className="flex gap-0.5 mb-4 sm:mb-5">
                {Array.from({ length: r.rating }).map((_, si) => (
                  <span key={si} className="text-[#E8A020] text-sm">★</span>
                ))}
              </div>

              <p className="text-white/70 leading-relaxed mb-5 sm:mb-7 relative z-10 italic serif text-[14px] sm:text-[15px]">
                &ldquo;{r.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br ${r.grad} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                  {r.init}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{r.name}</p>
                  <p className="text-white/35 text-xs">{r.role} · {r.when}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-10 text-center reveal">
          <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-5 sm:px-6 py-2.5 sm:py-3">
            <span className="flex gap-0.5">{Array.from({length:5}).map((_,i)=><span key={i} className="text-[#E8A020] text-sm">★</span>)}</span>
            <span className="text-white/60 text-xs sm:text-sm"><strong className="text-white font-semibold">4.9</strong> / 5.0 from 100+ reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
}
