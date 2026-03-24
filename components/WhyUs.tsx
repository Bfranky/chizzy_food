const points = [
  {
    icon: "⭐",
    title: "4.9-Star Rated",
    body: "Hundreds of satisfied customers have rated us nearly perfect. Our reviews tell the story better than we ever could.",
    grad: "from-[#E8A020] to-[#F07030]",
  },
  {
    icon: "🔥",
    title: "Fresh, Hot & Tasty",
    body: "Every meal is cooked to order — no pre-made, reheated food. Just freshly prepared goodness every time.",
    grad: "from-[#D94F1E] to-[#F07030]",
  },
  {
    icon: "⚡",
    title: "Fast & Reliable Delivery",
    body: "We respect your hunger. Our delivery is swift, dependable, and always handled with care and professionalism.",
    grad: "from-[#F07030] to-[#E8A020]",
  },
  {
    icon: "🎉",
    title: "Events & Daily Meals",
    body: "From a solo lunch to a 200-person owambe — we handle every scale with the same love, quality, and attention.",
    grad: "from-[#D94F1E] to-[#6B3F24]",
  },
];

export default function WhyUs() {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-[#F5E8D0] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20"
        style={{ backgroundImage: "radial-gradient(circle, #D94F1E 1px, transparent 1px)", backgroundSize: "36px 36px" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10 sm:mb-16 reveal">
          <span className="inline-block bg-[#D94F1E]/12 text-[#D94F1E] text-[11px] font-bold tracking-[.2em] uppercase px-4 py-2 rounded-full mb-4 sm:mb-5">
            Why Choose Us
          </span>
          <h2 className="serif text-[clamp(2rem,5vw,4rem)] font-bold text-[#1A0F08] mb-3 sm:mb-4">
            The Chizzychops <em className="text-fire">Difference</em>
          </h2>
          <p className="text-[#6B3F24] text-base sm:text-lg max-w-xl mx-auto px-4">
            We don&apos;t just cook food — we create moments worth coming back for.
          </p>
        </div>

        {/* 1 col → 2 col → 4 col */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {points.map((p, i) => (
            <div
              key={p.title}
              className="card-hover group relative bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-sm border border-[#F5E8D0] overflow-hidden reveal"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br ${p.grad} flex items-center justify-center text-xl sm:text-2xl mb-4 sm:mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {p.icon}
              </div>
              <h3 className="serif text-lg sm:text-xl font-bold text-[#1A0F08] mb-2 sm:mb-3">{p.title}</h3>
              <p className="text-[#C4956A] text-sm leading-relaxed">{p.body}</p>
              <div className={`absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-gradient-to-br ${p.grad} opacity-10 group-hover:opacity-20 transition-opacity`} />
            </div>
          ))}
        </div>

        {/* Social proof bar */}
        <div className="mt-10 sm:mt-14 bg-gradient-to-r from-[#D94F1E] via-[#F07030] to-[#E8A020] rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl shadow-orange-900/25 reveal">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-white text-center">
            <div className="star-shimmer serif text-4xl sm:text-5xl font-bold">4.9</div>
            <div className="hidden sm:block w-px h-16 bg-white/20" />
            <div>
              <div className="flex justify-center gap-1 mb-1">
                {"★★★★★".split("").map((s, i) => <span key={i} className="text-white text-lg sm:text-xl">{s}</span>)}
              </div>
              <p className="text-white/70 text-xs sm:text-sm">Based on 100+ customer reviews</p>
            </div>
            <div className="hidden sm:block w-px h-16 bg-white/20" />
            <p className="text-white/85 text-sm sm:text-base max-w-xs italic serif">
              &ldquo;Trusted by families and businesses across Lagos since day one.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
