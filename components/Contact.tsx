export default function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-32 bg-[#1A0F08] relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[#D94F1E]/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* Info */}
          <div className="reveal">
            <span className="inline-block bg-[#D94F1E]/20 text-[#F07030] border border-[#D94F1E]/30 text-[11px] font-bold tracking-[.2em] uppercase px-4 py-2 rounded-full mb-5 sm:mb-6">
              Find Us
            </span>
            <h2 className="serif text-[clamp(2rem,5vw,4rem)] font-bold text-white mb-4 sm:mb-5">
              Come Say <em className="text-fire">Hello</em>
            </h2>
            <p className="text-white/50 text-base sm:text-lg leading-relaxed mb-8 sm:mb-10">
              Walk in, call us, or send a WhatsApp message — we&apos;re always here and ready to serve you with love.
            </p>

            <div className="space-y-5 sm:space-y-7">
              <ContactItem icon="📍" label="Location">
                <p className="text-white/60 text-sm leading-relaxed">
                  Santos Estate Akowonjo<br />
                  5 Obadare Close, Alimosho<br />
                  Lagos, Nigeria
                </p>
              </ContactItem>

              <ContactItem icon="📞" label="Phone / WhatsApp">
                <a href="tel:+2348094946923" className="text-[#F07030] font-bold text-lg sm:text-xl hover:text-[#E8A020] transition-colors">
                  0809 494 6923
                </a>
              </ContactItem>

              <ContactItem icon="🕐" label="Opening Hours">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 bg-[#25D366] rounded-full animate-pulse" />
                  <span className="text-[#25D366] font-semibold text-sm">Open Now</span>
                </div>
                <p className="text-white/50 text-sm">Closes 8:00 PM daily</p>
              </ContactItem>
            </div>

            <a
              href="https://wa.me/2348094946923?text=Hi%2C%20I%27d%20like%20to%20place%20an%20order!"
              target="_blank" rel="noopener noreferrer"
              className="mt-8 sm:mt-10 inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#1db855] text-white font-bold px-7 sm:px-8 py-3.5 sm:py-4 rounded-full shadow-xl shadow-green-900/30 hover:scale-105 transition-all duration-300 text-sm sm:text-base"
            >
              <WAIcon className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Map visual */}
          <div className="reveal">
            <div className="relative bg-[#2E1A0E]/60 border border-white/8 rounded-2xl sm:rounded-3xl overflow-hidden h-72 sm:h-[420px] shadow-2xl">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-30"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=900&q=60')" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0F08]/85 to-[#1A0F08]/20" />

              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 sm:gap-4 px-4">
                <div className="text-4xl sm:text-6xl animate-bounce">📍</div>
                <div className="bg-white/92 backdrop-blur-sm rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-4 shadow-2xl text-center">
                  <p className="font-bold text-[#1A0F08] text-sm sm:text-base">Chizzychops &amp; Grillz</p>
                  <p className="text-[#6B3F24] text-[10px] sm:text-xs mt-1">5 Obadare Close, Akowonjo, Lagos</p>
                  <div className="mt-1.5 flex items-center justify-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-[#25D366] rounded-full animate-pulse" />
                    <span className="text-[#25D366] text-[10px] sm:text-[11px] font-semibold">Open · Closes 8pm</span>
                  </div>
                </div>
              </div>

              <a
                href="https://maps.google.com?q=5+Obadare+Close+Akowonjo+Alimosho+Lagos"
                target="_blank" rel="noopener noreferrer"
                className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 bg-white text-[#1A0F08] text-[10px] sm:text-xs font-bold px-3 sm:px-4 py-2 sm:py-2.5 rounded-full shadow-lg hover:scale-105 transition-transform"
              >
                Get Directions →
              </a>

              <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-[#25D366] text-white text-[10px] sm:text-[11px] font-bold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full flex items-center gap-1 sm:gap-1.5 shadow">
                <span className="w-1.5 h-1.5 bg-white rounded-full" />
                Open Now
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({ icon, label, children }: { icon: string; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 rounded-2xl bg-[#D94F1E]/15 border border-[#D94F1E]/25 flex items-center justify-center text-xl shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-white font-semibold text-sm mb-1.5">{label}</p>
        {children}
      </div>
    </div>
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
