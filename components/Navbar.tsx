"use client";
import { useState, useEffect } from "react";

const links = [
  { label: "About",    href: "#about"    },
  { label: "Menu",     href: "#menu"     },
  { label: "Services", href: "#services" },
  { label: "Reviews",  href: "#reviews"  },
  { label: "Contact",  href: "#contact"  },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#1A0F08]/96 backdrop-blur-lg shadow-[0_4px_32px_rgba(0,0,0,.4)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group shrink-0">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#D94F1E] to-[#E8A020] shadow-lg group-hover:scale-110 transition-transform duration-300" />
            <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-[11px] tracking-tight">C&amp;G</span>
          </div>
          <div className="hidden sm:block leading-none">
            <p className="text-white font-bold text-sm tracking-wide" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Chizzychops</p>
            <p className="text-[#E8A020] text-[9px] tracking-[.25em] uppercase font-medium">&amp; Grillz</p>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} className="nav-link text-white/75 hover:text-white text-[13.5px] font-medium tracking-wide transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="https://wa.me/2348094946923?text=Hi%2C%20I%27d%20like%20to%20place%20an%20order!"
          target="_blank" rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-[#D94F1E] to-[#F07030] text-white text-[13px] font-semibold px-5 py-2.5 rounded-full shadow-lg shadow-orange-900/40 hover:scale-105 hover:shadow-orange-800/60 transition-all duration-300"
        >
          <WhatsAppIcon className="w-4 h-4" />
          Order Now
        </a>

        {/* Burger */}
        <button
          onClick={() => setMobileOpen(o => !o)}
          className="md:hidden flex flex-col gap-[5px] p-2 group"
          aria-label="Toggle menu"
        >
          {[0,1,2].map(i => (
            <span key={i} className={`block h-[2px] bg-white rounded-full transition-all duration-300 ${
              i === 0 ? `w-6 ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}` :
              i === 1 ? `w-4 ml-auto ${mobileOpen ? "opacity-0" : ""}` :
              `w-6 ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`
            }`} />
          ))}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div className={`md:hidden transition-all duration-400 overflow-hidden ${mobileOpen ? "max-h-[400px]" : "max-h-0"}`}>
        <div className="bg-[#1A0F08]/98 backdrop-blur-xl px-6 pt-2 pb-6 flex flex-col gap-1 border-t border-white/10">
          {links.map(l => (
            <a
              key={l.href} href={l.href}
              onClick={() => setMobileOpen(false)}
              className="text-white/80 hover:text-white hover:bg-white/5 py-3 px-2 rounded-lg text-base font-medium transition-all border-b border-white/5 last:border-0"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://wa.me/2348094946923?text=Hi%2C%20I%27d%20like%20to%20place%20an%20order!"
            target="_blank" rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 bg-gradient-to-r from-[#D94F1E] to-[#F07030] text-white font-semibold py-3.5 rounded-2xl"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Order on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.528 5.858L0 24l6.335-1.508A11.933 11.933 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.652-.491-5.184-1.349l-.372-.22-3.762.896.908-3.672-.24-.381A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
    </svg>
  );
}
