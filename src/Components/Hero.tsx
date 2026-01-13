import React from 'react';
import { ChevronDown } from 'lucide-react';

export const Hero = () => {
  return (np
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-stone-950">
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60 scale-110 transition-transform duration-[20s]"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1920")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/60 via-transparent to-stone-950/80" />
      </div>

      <div className="relative z-10 container mx-auto px-6 pt-20 text-center">
        <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-white/80 text-[10px] font-black tracking-[0.3em] uppercase mb-10 animate-reveal-up" style={{ animationDelay: '0.1s' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          Experience the Royality
        </div>
        
        <h1 className="font-serif text-6xl md:text-9xl text-white mb-10 leading-[0.95] tracking-tighter animate-reveal-up" style={{ animationDelay: '0.3s' }}>
          Brewed with <span className="text-emerald-300">Passion</span>,<br />
          <span className="italic">Served with Pride.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-16 animate-reveal-up text-balance" style={{ animationDelay: '0.5s' }}>
          Journey through the art of artisanal roasting. We bridge the gap between traditional craftsmanship and modern elegance.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-reveal-up" style={{ animationDelay: '0.7s' }}>
          <a href="#menu" className="group relative px-12 py-5 bg-emerald-800 text-white rounded-full text-xs font-black uppercase tracking-[0.2em] overflow-hidden shadow-2xl">
            <span className="relative z-10">View Our Menu</span>
          </a>
          <a href="#about" className="px-12 py-5 text-white border border-white/20 rounded-full text-xs font-black uppercase tracking-[0.2em] hover:bg-white hover:text-stone-950 transition-all duration-500">
            Our Heritage
          </a>
        </div>
      </div>

     
    </section>
  );
};