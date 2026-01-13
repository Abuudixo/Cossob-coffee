import React from 'react';
import { MapPin, Clock, MessageCircle } from 'lucide-react';
import { LogoSVG } from '../assets/LogoSVG';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto bg-white rounded-[3rem] shadow-xl overflow-hidden border border-stone-200">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 md:p-20 bg-emerald-900 text-white">
              <h2 className="font-serif text-4xl mb-12">Visit Our Sanctuary</h2>
              <div className="space-y-12">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-emerald-200" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-200 mb-2">Location</h4>
                    <p className="text-white/80 text-lg leading-relaxed">123 Royal Boulevard, Suite 500<br />The Design District, NY 10013</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-emerald-200" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-200 mb-2">Hours</h4>
                    <p className="text-white/80 text-lg leading-relaxed">Mon - Fri: 07:00 AM - 09:00 PM<br />Sat - Sun: 08:00 AM - 10:00 PM</p>
                  </div>
                </div>
                <div className="pt-8">
                  <a href="https://wa.me/#" className="inline-flex items-center gap-3 px-10 py-4 bg-white text-emerald-900 rounded-full text-sm font-black uppercase tracking-[0.2em] hover:bg-stone-50 transition-all shadow-xl">
                    <MessageCircle className="w-5 h-5 fill-current" />
                    WhatsApp Inquiry
                  </a>
                </div>
              </div>
            </div>
            <div className="relative min-h-[400px] bg-stone-100 flex items-center justify-center p-12 overflow-hidden group">
               <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] rotate-12 transition-transform duration-1000 group-hover:rotate-0">
                  <LogoSVG className="w-[500px] h-[500px]" />
               </div>
               <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center mb-8 shadow-xl transition-transform duration-700 group-hover:scale-110">
                    <LogoSVG className="w-12 h-12 text-emerald-800 animate-float" />
                  </div>
                  <h4 className="font-serif text-3xl text-stone-900 mb-3 tracking-tight">Find Us Here</h4>
                  <p className="text-stone-500 text-sm italic">The heart of the design district</p>
                  <div className="mt-12 flex flex-col items-center gap-4">
                     <div className="bg-white px-6 py-3 rounded-2xl shadow-lg border border-stone-200 animate-pulse">
                        <span className="text-[10px] font-black text-emerald-700 uppercase tracking-[0.2em]">Now Open</span>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};