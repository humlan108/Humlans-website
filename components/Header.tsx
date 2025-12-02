
import React, { useState } from 'react';

type View = 'home' | 'services' | 'pricing' | 'booking';

interface HeaderProps {
    onNavigate: (view: View) => void;
    currentView: View;
}

const NavLink: React.FC<{
    onClick: () => void;
    isActive: boolean;
    children: React.ReactNode;
}> = ({ onClick, isActive, children }) => (
    <button
        onClick={onClick}
        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
        isActive
            ? 'text-orange-500'
            : 'text-gray-200 hover:bg-gray-800 hover:text-white'
        }`}
    >
        {children}
    </button>
);

export const Header: React.FC<HeaderProps> = ({ onNavigate, currentView }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    
    const navItems: { view: View; label: string }[] = [
        { view: 'home', label: 'Home' },
        { view: 'services', label: 'Services' },
        { view: 'pricing', label: 'Pricing' },
    ];

    return (
        <header className="bg-black/80 backdrop-blur-sm fixed w-full z-50">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center">
                        <button onClick={() => onNavigate('home')} className="flex-shrink-0 text-white flex items-center">
                            <svg
                                className="h-9 w-9 mr-3"
                                viewBox="0 0 50 50"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                            >
                                <path
                                    d="M25 4.16669L10.4167 12.5V29.1667L25 37.5L39.5833 29.1667V12.5L25 4.16669Z"
                                    className="text-orange-500"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M16.6667 16.6667L25 22.9167L33.3333 16.6667"
                                    className="text-orange-500"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M16.6667 25L25 31.25L33.3333 25"
                                    className="text-gray-400"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M4.16669 20.8333L10.4167 29.1667"
                                    className="text-gray-400"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M45.8333 20.8333L39.5833 29.1667"
                                    className="text-gray-400"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div>
                                <span className="text-xl font-bold tracking-wider text-orange-500">Humlans</span>
                                <span className="text-xl font-light">AI</span>
                            </div>
                        </button>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {navItems.map(item => (
                                <NavLink
                                    key={item.view}
                                    onClick={() => onNavigate(item.view)}
                                    isActive={currentView === item.view}
                                >
                                    {item.label}
                                </NavLink>
                            ))}
                        </div>
                    </div>
                     <div className="hidden md:block">
                        <button
                            onClick={() => onNavigate('booking')}
                            className="px-5 py-2.5 bg-orange-500 text-gray-900 font-bold rounded-lg hover:bg-orange-600 transition-transform duration-200 hover:scale-105"
                        >
                            Book a Free Consultation
                        </button>
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            type="button"
                            className="bg-gray-900 inline-flex items-center justify-center p-2 rounded-md text-gray-300 hover:text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-white"
                            aria-controls="mobile-menu"
                            aria-expanded="false"
                        >
                            <span className="sr-only">Open main menu</span>
                            {!isMenuOpen ? (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            ) : (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </nav>

            {isMenuOpen && (
                <div className="md:hidden" id="mobile-menu">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navItems.map(item => (
                             <a
                                key={item.view}
                                href="#"
                                onClick={(e) => { e.preventDefault(); onNavigate(item.view); setIsMenuOpen(false); }}
                                className={`block px-3 py-2 rounded-md text-base font-medium ${currentView === item.view ? 'bg-black text-white' : 'text-gray-200 hover:bg-gray-800 hover:text-white'}`}
                            >
                                {item.label}
                            </a>
                        ))}
                         <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onNavigate('booking'); setIsMenuOpen(false); }}
                            className="block w-full text-left mt-4 px-4 py-3 bg-orange-500 text-gray-900 font-bold rounded-lg hover:bg-orange-600 transition-transform duration-200"
                         >
                            Book a Free Consultation
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
};
