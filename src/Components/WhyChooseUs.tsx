import React from 'react';
import { Coffee, Award, Sparkles, Crown } from 'lucide-react';
import { SectionTitle } from './SectionTitle';

const features = [
  {
    title: 'High-Quality Beans',
    description: 'We source only top 5% Arabica beans globally, focusing on direct trade and ethical sourcing.',
    icon: Coffee
  },
  {
    title: 'Skilled Baristas',
    description: 'Our team undergoes rigorous training to master the art of temperature control and pour technique.',
    icon: Award
  },
  {
    title: 'Comfortable Space',
    description: 'Designed for focus and relaxation, our interiors blend modern minimalism with warm organic textures.',
    icon: Sparkles
  },
  {
    title: 'Premium Experience',
    description: 'From the first aromatic note to the last sip, every interaction with Ossob is designed for royalty.',
    icon: Crown
  }
];

export const WhyChooseUs = () => {
  return (
    <section id="experience" className="py-32 bg-emerald-900 text-white relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <SectionTitle light title="The Ossob Standard" subtitle="Discover the pillars of our commitment to coffee excellence and hospitality." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {features.map((feature, idx) => (
            <div key={idx} className="text-center group">
              <div className="w-24 h-24 bg-white/10 backdrop-blur-2xl rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 transition-all border border-white/10 shadow-2xl group-hover:scale-110 group-hover:bg-white/20">
                <feature.icon className="w-10 h-10 text-emerald-300" />
              </div>
              <h3 className="font-serif text-3xl mb-6 text-white tracking-tight">{feature.title}</h3>
              <p className="text-white/60 leading-relaxed text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};