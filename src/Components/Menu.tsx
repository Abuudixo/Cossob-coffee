import React, { useState } from 'react';
import { MENU_ITEMS } from '../assets/Assets';
import { SectionTitle } from './SectionTitle';

type Category = 'All' | 'Hot' | 'Cold' | 'Specialty' | 'Snacks';

export const Menu = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const categories: Category[] = ['All', 'Hot', 'Cold', 'Specialty', 'Snacks'];

  return (
    <section id="menu" className="py-32 bg-stone-50">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="The Ossob Collection" 
          subtitle="Explore our masterfully balanced beverages and small-batch pastries, designed to elevate your daily ritual."
        />

        <div className="flex flex-wrap justify-center gap-3 mb-20">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-10 py-3.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 ${
                activeCategory === cat 
                  ? 'bg-emerald-900 text-white shadow-xl scale-105' 
                  : 'bg-white text-stone-500 border border-stone-200 hover:border-emerald-300 hover:text-emerald-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {filteredItems.map((item) => (
            <div key={item.id} className="group bg-white rounded-[2rem] overflow-hidden shadow-lg hover:-translate-y-3 transition-transform duration-500">
              <div className="aspect-[1/1] overflow-hidden relative">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute bottom-6 right-6 px-4 py-1.5 bg-white/95 text-emerald-900 text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg">
                  {item.category}
                </div>
              </div>
              <div className="p-10 text-center">
                <h3 className="font-serif text-2xl mb-4 text-stone-900 tracking-tight">{item.name}</h3>
                <p className="text-stone-500 text-sm leading-relaxed mb-6">{item.description}</p>
                <div className="w-8 h-[1px] bg-emerald-200 mx-auto group-hover:w-16 transition-all"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};