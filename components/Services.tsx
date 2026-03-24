const services = [
  {
    icon:  "🍽️",
    name:  "Dine-In",
    badge: "Available Now",
    desc:  "Visit our cosy space in Santos Estate, Akowonjo. Enjoy a warm atmosphere and freshly served meals straight from the kitchen.",
    color: "#D94F1E",
  },
  {
    icon:  "🛍️",
    name:  "Takeaway",
    badge: "Quick & Easy",
    desc:  "In a rush? Pre-order and swing by to grab your meal — packed hot, fresh, and ready with zero waiting time.",
    color: "#F07030",
  },
  {
    icon:  "🚚",
    name:  "No-Contact Delivery",
    badge: "Lagos-Wide",
    desc:  "Stay safe and comfortable. We bring hot meals to your door following full hygiene and safety standards.",
    color: "#E8A020",
  },
  {
    icon:  "🎊",
    name:  "Event Catering",
    badge: "Book Now",
    desc:  "Birthdays, owambe, office parties — we handle the food so you can fully enjoy your celebration. Ask for packages!",
    color: "#D94F1E",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-24 lg:py-32 bg-[#FDF6EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-16 reveal">
          <span className="inline-block bg-[#D94F1E]/10 text-[#D94F1E] text-[11px] font-bold tracking-[.2em] uppercase px-4 py-2 rounded-full mb-4 sm:mb-5">
            Our Services
          </span>
          <h2 className="serif text-[clamp(2rem,5vw,4rem)] font-bold text-[#1A0F08] mb-3 sm:mb-4">
            We Come to <em className="text-fire">You</em>
          </h2>
          <p className="text-[#6B3F24] text-base sm:text-lg max-w-lg mx-auto px-4">
            However you prefer to enjoy your meal — we&apos;ve got every option covered.
          </p>
        </div>

        {/* 1 col → 2 col → 4 col */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {services.map((s, i) => (
            <div
              key={s.name}
              className="card-hover group relative bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-sm border border-[#F5E8D0] overflow-hidden reveal"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl sm:rounded-3xl"
                style={{ background: `linear-gradient(135deg, ${s.color}, transparent)` }} />

              <div className="inline-block text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full mb-4 sm:mb-5 border"
                style={{ color: s.color, borderColor: `${s.color}40`, background: `${s.color}10` }}>
                {s.badge}
              </div>

              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{s.icon}</div>
              <h3 className="serif text-lg sm:text-xl font-bold text-[#1A0F08] mb-2 sm:mb-3">{s.name}</h3>
              <p className="text-[#C4956A] text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5">{s.desc}</p>
              <a
                href="https://wa.me/2348094946923"
                target="_blank" rel="noopener noreferrer"
                className="text-sm font-semibold hover:gap-2 transition-all duration-300 inline-flex items-center gap-1"
                style={{ color: s.color }}
              >
                Get Started →
              </a>

              <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full opacity-8"
                style={{ background: s.color }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
