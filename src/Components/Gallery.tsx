import React from 'react';
import { GALLERY_IMAGES } from '../assets/Assets';
import { SectionTitle } from './SectionTitle';

export const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <SectionTitle title="Captured Moments" subtitle="Step inside our world of brewing and elegance." />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {GALLERY_IMAGES.map((img, idx) => (
            <div key={img.id} className={`relative group overflow-hidden rounded-3xl ${idx === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
              <img src={img.url} alt={img.alt} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" />
              <div className="absolute inset-0 bg-emerald-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-lg font-serif italic tracking-wider">Experience Ossob</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};