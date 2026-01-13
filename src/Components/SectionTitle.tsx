import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

export const SectionTitle = ({ title, subtitle, light }: SectionTitleProps) => {
  return (
    <div className="text-center mb-20 relative">
      <div className={`flex justify-center mb-6 ${light ? 'text-white/20' : 'text-emerald-200'}`}>
        <svg viewBox="0 0 100 40" className="w-20 h-10 fill-current animate-float">
            <path d="M25 25L37.5 35L50 15L62.5 35L75 25V40H25V25Z" />
        </svg>
      </div>
      <h2 className={`font-serif text-4xl md:text-6xl mb-6 tracking-tight text-balance ${light ? 'text-white' : 'text-stone-900'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg max-w-2xl mx-auto px-6 leading-relaxed ${light ? 'text-white/70' : 'text-stone-500'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};