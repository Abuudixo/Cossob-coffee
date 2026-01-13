import React from 'react';
import { Instagram, Twitter, Facebook } from 'lucide-react';
import { LogoSVG } from '../assets/LogoSVG';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-950 text-white py-20 overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-4 mb-8 group cursor-default">
            <LogoSVG className="w-10 h-10 text-emerald-700 transition-transform duration-500 group-hover:rotate-12" />
            <span className="font-serif text-3xl font-bold tracking-tighter">OSSOB</span>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-x-12 gap-y-6 mb-12">
            <a href="#about" className="text-[10px] font-black uppercase tracking-[0.25em] text-white/50 hover:text-emerald-400 transition-colors">Heritage</a>
            <a href="#menu" className="text-[10px] font-black uppercase tracking-[0.25em] text-white/50 hover:text-emerald-400 transition-colors">Menu</a>
            <a href="#experience" className="text-[10px] font-black uppercase tracking-[0.25em] text-white/50 hover:text-emerald-400 transition-colors">Experience</a>
            <a href="#gallery" className="text-[10px] font-black uppercase tracking-[0.25em] text-white/50 hover:text-emerald-400 transition-colors">Gallery</a>
            <a href="#contact" className="text-[10px] font-black uppercase tracking-[0.25em] text-white/50 hover:text-emerald-400 transition-colors">Contact</a>
          </nav>

          <div className="flex gap-5 mb-12">
            <a href="#" className="p-3 rounded-full border border-white/10 text-white/30 transition-all hover:border-emerald-500/50 hover:text-emerald-400">
              <Instagram className="w-5 h-5" />
            </a>
           
            <a href="#" className="p-3 rounded-full border border-white/10 text-white/30 transition-all hover:border-emerald-500/50 hover:text-emerald-400">
              <Facebook className="w-5 h-5" />
            </a>
          </div>

          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20 pt-12 border-t border-white/5 w-full max-w-lg">
            <p>© {currentYear} Ossob Coffee Global. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};