
import React from 'react';
import type { WebsiteContent } from '../types';

interface HeroProps {
  content: WebsiteContent['homepage'];
  onCTAClick: () => void;
}

const ValuePropCard: React.FC<{ title: string; description: string; icon: React.ReactNode }> = ({ title, description, icon }) => (
    <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-800">
        <div className="flex items-center space-x-4">
            <div className="flex-shrink-0 bg-orange-500/10 text-orange-500 rounded-lg p-3">
                {icon}
            </div>
            <div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-1 text-gray-300">{description}</p>
            </div>
        </div>
    </div>
);

const Icons = {
    Zap: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
    Target: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v1.586M15.75 8.414l-1.06-1.06M17.747 12h-1.586M15.75 15.586l-1.06 1.06M12 17.747v-1.586M8.25 15.586l1.06 1.06M6.253 12h1.586M8.25 8.414l1.06-1.06" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 21a9 9 0 100-18 9 9 0 000 18z" /></svg>,
    Chart: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
}

export const Hero: React.FC<HeroProps> = ({ content, onCTAClick }) => {
  const { headline, subheadline, ctaText, valuePropositions } = content;

  return (
    <section className="relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-gray-800/30 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
            <div className="text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
                    {headline}
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
                    {subheadline}
                </p>
                <div className="mt-10">
                    <button
                        onClick={onCTAClick}
                        className="px-8 py-4 bg-orange-500 text-gray-900 font-bold rounded-lg text-lg hover:bg-orange-600 transition-transform duration-200 hover:scale-105"
                    >
                        {ctaText}
                    </button>
                </div>
            </div>

            <div className="mt-20 md:mt-24 grid gap-8 md:grid-cols-3">
                {valuePropositions.map((prop, index) => (
                    <ValuePropCard 
                        key={index} 
                        title={prop.title} 
                        description={prop.description} 
                        icon={Object.values(Icons)[index % Object.keys(Icons).length]}
                    />
                ))}
            </div>
        </div>
    </section>
  );
};
