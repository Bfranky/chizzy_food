export default function FinalCTA() {
  return (
    <section className="py-24 lg:py-32 bg-[#FDF6EC] relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1600&q=50')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#FDF6EC] via-[#FDF6EC]/95 to-[#F5E8D0]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center reveal">
        <span className="inline-block bg-[#D94F1E]/10 text-[#D94F1E] text-[11px] font-bold tracking-[.2em] uppercase px-4 py-2 rounded-full mb-6 sm:mb-8">
          Ready to Eat?
        </span>

        <h2 className="serif text-[clamp(2.4rem,7vw,6rem)] font-bold text-[#1A0F08] leading-[1.05] mb-4 sm:mb-6">
          Order{" "}
          <em className="text-fire">Delicious</em>
          <br />
          Meals Today
        </h2>

        <p className="text-[#6B3F24] text-base sm:text-xl mb-8 sm:mb-12 max-w-xl mx-auto leading-relaxed px-2">
          One WhatsApp message is all it takes. We&apos;ll handle everything else — 
          fresh, hot, and right to your door.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center px-2 sm:px-0">
          <a
            href="https://wa.me/2348094946923?text=Hi%2C%20I'd%20like%20to%20place%20an%20order!"
            target="_blank" rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#D94F1E] to-[#F07030] text-white font-bold text-base sm:text-lg px-8 sm:px-10 py-4 sm:py-5 rounded-full shadow-2xl shadow-orange-900/30 hover:shadow-orange-800/50 hover:scale-105 active:scale-100 transition-all duration-300 w-full sm:w-auto"
          >
            <WAIcon className="w-5 sm:w-6 h-5 sm:h-6 group-hover:scale-110 transition-transform shrink-0" />
            Chat on WhatsApp Now
          </a>
          <a
            href="tel:+2348094946923"
            className="inline-flex items-center justify-center gap-2 border-2 border-[#D94F1E]/25 text-[#D94F1E] font-bold text-base sm:text-lg px-8 sm:px-10 py-4 sm:py-5 rounded-full hover:bg-[#D94F1E] hover:text-white hover:border-[#D94F1E] transition-all duration-300 w-full sm:w-auto"
          >
            📞 Call Us
          </a>
        </div>

        <div className="mt-8 sm:mt-12 flex flex-wrap justify-center gap-x-5 sm:gap-x-8 gap-y-3 text-[#6B3F24] text-xs sm:text-sm">
          {["Fast Response","Fresh Every Time","No Minimum Order","Dine-In & Delivery","Event Catering"].map(t => (
            <span key={t} className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-[#25D366] font-bold">✓</span>{t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function WAIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.528 5.858L0 24l6.335-1.508A11.933 11.933 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.652-.491-5.184-1.349l-.372-.22-3.762.896.908-3.672-.24-.381A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
    </svg>
  );
}
