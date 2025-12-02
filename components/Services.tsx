
import React from 'react';
import type { WebsiteContent } from '../types';

interface ServicesProps {
    content: WebsiteContent['services'];
    usp: string;
    isSnippet?: boolean;
}

const ServiceCard: React.FC<{ title: string; points: string[], icon: React.ReactNode }> = ({ title, points, icon }) => (
    <div className="bg-gray-900 p-8 rounded-xl border border-gray-800 h-full flex flex-col">
        <div className="flex items-center space-x-4 mb-6">
            <div className="flex-shrink-0 bg-orange-500/10 text-orange-500 rounded-lg p-3">
                {icon}
            </div>
            <h3 className="text-2xl font-bold text-white">{title}</h3>
        </div>
        <ul className="space-y-4 text-gray-300 flex-grow">
            {points.map((point, index) => (
                <li key={index} className="flex items-start">
                    <svg className="w-5 h-5 text-orange-500 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                    <span>{point}</span>
                </li>
            ))}
        </ul>
    </div>
);

const Icons = {
    Consulting: <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
    Marketing: <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
}

export const Services: React.FC<ServicesProps> = ({ content, usp, isSnippet = false }) => {
    const { consulting, marketing } = content;

    return (
        <section className={`py-20 ${isSnippet ? 'bg-black' : 'bg-gray-900/50'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-white">Our Core Services</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
                        We provide targeted AI solutions to unlock your business's potential.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                    <ServiceCard title={consulting.title} points={consulting.points} icon={Icons.Consulting} />
                    <ServiceCard title={marketing.title} points={marketing.points} icon={Icons.Marketing} />
                </div>

                <div className="mt-20 bg-gray-900 border border-orange-600/30 rounded-xl p-8 text-center">
                    <h3 className="text-2xl font-bold text-orange-500 mb-4">Our Unique Edge</h3>
                    <p className="text-lg text-gray-200 max-w-4xl mx-auto">
                        "{usp}"
                    </p>
                </div>
            </div>
        </section>
    );
};
