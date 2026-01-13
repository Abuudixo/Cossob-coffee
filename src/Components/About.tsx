import React from 'react';
import { SectionTitle } from './SectionTitle';
import { LogoSVG } from '../assets/LogoSVG';
export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden bg-white">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none">
        <LogoSVG className="w-[800px] h-[800px] text-emerald-800" />
      </div>

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800" 
                alt="Ossob Coffee Brewing" 
                className="w-full h-[700px] object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-emerald-50 rounded-[3rem] -z-0" />
            <div className="absolute -top-10 -left-10 w-48 h-48 border-2 border-emerald-100 rounded-[3rem] -z-0" />
            <div className="absolute bottom-12 -left-8 bg-white p-8 rounded-3xl shadow-xl z-20 border border-stone-100 animate-float">
               <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-emerald-700 mb-2">Heritage Score</span>
               <span className="text-4xl font-serif text-stone-900">98<span className="text-sm">/100</span></span>
            </div>
          </div>

          <div className="relative z-10">
            <div className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-800 text-[10px] font-black uppercase tracking-[0.3em] rounded-full mb-8">
              Our Established Heritage
            </div>
            <h2 className="font-serif text-5xl md:text-7xl text-stone-900 mb-10 leading-[0.9] tracking-tighter">
              A Symphony of <br /><span className="italic text-emerald-800">Royal</span> Flavors.
            </h2>
            <div className="space-y-8 text-stone-500 text-lg leading-relaxed max-w-xl">
              <p>Ossob Coffee was founded on a simple yet profound belief: that coffee should be more than just a morning ritual; it should be a royal experience.</p>
              <p>From the misty highlands where our beans are sustainably sourced to the precision of our master baristas, every step is a testament to our commitment to quality.</p>
              <p className="font-serif italic text-stone-900 text-xl border-l-2 border-emerald-600 pl-8 my-10">
                "We don't just roast beans; we curate moments of silence and sanctuary in a busy world."
              </p>
            </div>
            
            <div className="mt-16 flex items-center gap-8 p-10 rounded-[2.5rem] bg-stone-50 border border-stone-100">
              <div className="w-20 h-20 rounded-2xl bg-emerald-800 flex items-center justify-center text-white shrink-0 shadow-lg">
                <LogoSVG className="w-12 h-12" />
              </div>
              <div>
                <h4 className="font-serif text-2xl font-bold text-stone-900 tracking-tight">The Royal Standard</h4>
                <p className="text-stone-500 text-sm">Every single cup is meticulously inspected before service.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};