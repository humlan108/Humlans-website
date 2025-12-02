
import React from 'react';
import type { WebsiteContent } from '../types';

interface PricingProps {
  content: WebsiteContent['pricing'];
  onBookClick: () => void;
}

const PricingCard: React.FC<{ tier: WebsiteContent['pricing']['tiers'][0]; isFeatured: boolean; onBookClick: () => void; }> = ({ tier, isFeatured, onBookClick }) => (
    <div className={`rounded-xl border ${isFeatured ? 'bg-gray-900 border-orange-500' : 'bg-gray-900/50 border-gray-800'} p-8 flex flex-col`}>
        {isFeatured && (
            <div className="text-center mb-4">
                <span className="bg-orange-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full uppercase">Most Popular</span>
            </div>
        )}
        <h3 className="text-2xl font-bold text-white text-center">{tier.name}</h3>
        <div className="mt-4 text-center text-gray-300">
            <span className="text-4xl font-extrabold text-white">{tier.price}</span>/month
        </div>
        <ul className="mt-8 space-y-4 text-gray-300 flex-grow">
            {tier.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                    <svg className="w-5 h-5 text-orange-500 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                    <span>{feature}</span>
                </li>
            ))}
        </ul>
        <button
            onClick={onBookClick}
            className={`mt-8 w-full py-3 px-6 font-bold rounded-lg transition-colors duration-200 ${
                isFeatured
                ? 'bg-orange-500 text-gray-900 hover:bg-orange-600'
                : 'bg-gray-800 text-white hover:bg-gray-700'
            }`}
        >
            Get Started
        </button>
    </div>
);

export const Pricing: React.FC<PricingProps> = ({ content, onBookClick }) => {
  const { title, theme, tiers, highestTierJustification } = content;
  return (
    <section className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">{title}</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
            {theme}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier, index) => (
            <PricingCard key={tier.name} tier={tier} isFeatured={index === 1} onBookClick={onBookClick} />
          ))}
        </div>
        
        <div className="mt-16 text-center text-gray-300">
            <p className="max-w-3xl mx-auto italic">
                {highestTierJustification}
            </p>
        </div>
      </div>
    </section>
  );
};
