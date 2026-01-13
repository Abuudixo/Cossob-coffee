import React, { useState, useEffect } from 'react';
import { Menu as MenuIcon, X, Crown } from 'lucide-react';
import { LogoSVG } from '../assets/LogoSVG';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Experience', href: '#experience' },
    { name: 'Gallery', href: '#gallery' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
        isScrolled ? 'bg-white/95 backdrop-blur-xl py-4 shadow-lg' : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-4 group">
          <LogoSVG className={`w-10 h-10 transition-colors duration-500 ${isScrolled ? 'text-emerald-800' : 'text-white'}`} />
          <span className={`font-serif text-2xl font-bold tracking-tight transition-colors duration-500 ${isScrolled ? 'text-stone-900' : 'text-white'}`}>
            OSSOB
          </span>
        </a>

        <div className="hidden md:flex gap-10 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`text-xs font-bold tracking-[0.15em] uppercase transition-colors hover:text-emerald-600 ${
                isScrolled ? 'text-stone-500' : 'text-white/80'
              }`}
            >
              {link.name}
            </a>
          ))}
          
          <a 
            href="#contact"
            className={`group relative flex items-center gap-3 px-8 py-3 rounded-full text-[10px] font-black tracking-[0.25em] uppercase transition-all duration-500 overflow-hidden border-2 active:scale-95 ${
              isScrolled 
                ? 'bg-emerald-900 border-emerald-900 text-white shadow-xl hover:bg-stone-900 hover:border-stone-900' 
                : 'bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white hover:text-emerald-900'
            }`}
          >
            <span className="relative z-10">Contact</span>
            <Crown className="relative z-10 w-3.5 h-3.5 transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12" />
          </a>
        </div>

        <button 
          className={`md:hidden p-2 transition-colors ${isScrolled ? 'text-stone-900' : 'text-white'}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden absolute top-0 left-0 w-full h-screen bg-white z-[60] flex flex-col items-center justify-center gap-8 animate-slideDown">
          <button className="absolute top-8 right-8 text-stone-900" onClick={() => setIsMenuOpen(false)}>
            <X className="w-10 h-10" />
          </button>
          <LogoSVG className="w-16 h-16 text-emerald-800 mb-4" />
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-2xl font-serif text-stone-900 hover:text-emerald-800 transition-colors" onClick={() => setIsMenuOpen(false)}>
              {link.name}
            </a>
          ))}
          <a href="#contact" className="bg-emerald-900 text-white px-10 py-5 rounded-full text-center font-black uppercase tracking-[0.2em] text-xs mt-4" onClick={() => setIsMenuOpen(false)}>
            Get In Touch
          </a>
        </div>
      )}
    </nav>
  );
};