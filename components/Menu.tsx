const dishes = [
  {
    name:  "Edna's Porridge",
    tag:   "Signature ✨",
    desc:  "Slow-cooked yam porridge loaded with fish, palm oil, and seasonal greens. Rich, hearty, and utterly comforting.",
    price: "₦2,500",
    img:   "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=700&q=80",
    badge: "#D94F1E",
  },
  {
    name:  "Breakfast Tray",
    tag:   "Morning Fave 🍳",
    desc:  "Eggs your way, golden sausages, buttered toast & fresh juice. Fuel your morning the right way.",
    price: "₦3,000",
    img:   "https://images.unsplash.com/photo-1550547660-d9450f859349?w=700&q=80",
    badge: "#E8A020",
  },
  {
    name:  "Nkwobi",
    tag:   "Party Special 🎉",
    desc:  "Tender cow foot slow-cooked in spiced palm oil with utazi leaves. A classic Nigerian delicacy done right.",
    price: "₦4,500",
    img:   "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=700&q=80",
    badge: "#D94F1E",
  },
  {
    name:  "Fried Rice & Chicken",
    tag:   "Best Seller 🏆",
    desc:  "Perfectly seasoned Nigerian fried rice paired with crispy, well-spiced chicken. A beloved classic — always on point.",
    price: "₦3,500",
    img:   "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=700&q=80",
    badge: "#E8A020",
  },
  {
    name:  "Grilled Chicken",
    tag:   "Crowd Pleaser 🔥",
    desc:  "Flame-kissed, smoky, marinated in our secret spice blend. Served with peri-peri dip and fresh coleslaw.",
    price: "₦4,000",
    img:   "https://images.unsplash.com/photo-1598103442097-8b74394b95c5?w=700&q=80",
    badge: "#D94F1E",
  },
  {
    name:  "Local African Dishes",
    tag:   "Daily Special 🍲",
    desc:  "From egusi to banga soup — authentic Nigerian home cooking served fresh daily with swallow of your choice.",
    price: "From ₦2,000",
    img:   "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700&q=80",
    badge: "#E8A020",
  },
];

export default function Menu() {
  return (
    <section id="menu" className="py-16 sm:py-24 lg:py-32 bg-[#1A0F08] relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute top-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-[#D94F1E]/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] bg-[#E8A020]/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16 reveal">
          <span className="inline-block bg-[#D94F1E]/20 text-[#F07030] border border-[#D94F1E]/30 text-[11px] font-bold tracking-[.2em] uppercase px-4 py-2 rounded-full mb-4 sm:mb-5">
            Our Menu
          </span>
          <h2 className="serif text-[clamp(2rem,6vw,4.5rem)] font-bold text-white mb-3 sm:mb-4">
            Every Bite Tells a <em className="text-fire">Story</em>
          </h2>
          <p className="text-white/45 text-base sm:text-lg max-w-xl mx-auto px-4">
            Crafted fresh, packed with authentic flavour, and made to make you come back for more.
          </p>
        </div>

        {/* Grid — 1 col mobile, 2 col sm, 3 col lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {dishes.map((d, i) => (
            <article
              key={d.name}
              className="dish-card card-hover group bg-[#2E1A0E]/70 backdrop-blur border border-white/5 hover:border-[#D94F1E]/25 rounded-2xl sm:rounded-3xl overflow-hidden transition-colors duration-300 reveal"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {/* Image */}
              <div className="relative h-44 sm:h-52 overflow-hidden">
                <div
                  className="dish-img absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${d.img}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0F08]/80 via-transparent to-transparent" />
                <div
                  className="absolute top-3 left-3 text-white text-[9px] sm:text-[10px] font-bold px-2.5 sm:px-3 py-1 rounded-full uppercase tracking-wider"
                  style={{ background: d.badge }}
                >
                  {d.tag}
                </div>
              </div>

              {/* Body */}
              <div className="p-4 sm:p-6">
                <div className="flex items-start justify-between gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <h3 className="serif text-lg sm:text-xl font-bold text-white leading-snug">{d.name}</h3>
                  <span className="text-[#E8A020] font-bold text-xs sm:text-sm shrink-0 mt-1">{d.price}</span>
                </div>
                <p className="text-white/45 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5">{d.desc}</p>
                <a
                  href={`https://wa.me/2348094946923?text=Hi%2C%20I%27d%20like%20to%20order%20${encodeURIComponent(d.name)}!`}
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#25D366] text-xs sm:text-sm font-semibold hover:gap-3 transition-all duration-300"
                >
                  Order this →
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Full menu CTA */}
        <div className="text-center mt-10 sm:mt-14 reveal">
          <a
            href="https://wa.me/2348094946923?text=Hi%2C%20can%20I%20see%20your%20full%20menu%3F"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#D94F1E]/50 text-[#F07030] font-semibold px-6 sm:px-8 py-3.5 sm:py-4 rounded-full hover:bg-[#D94F1E] hover:text-white hover:border-[#D94F1E] transition-all duration-300 text-sm sm:text-base"
          >
            See Full Menu on WhatsApp ↗
          </a>
        </div>
      </div>
    </section>
  );
}
