
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Pricing } from './components/Pricing';
import { Booking } from './components/Booking';
import { Footer } from './components/Footer';
import { Chatbot } from './components/Chatbot';
import { ChatbotToggle } from './components/ChatbotToggle';
import { LoadingSpinner } from './components/LoadingSpinner';
import type { WebsiteContent } from './types';
import { generateWebsiteContent } from './services/geminiService';
import { defaultContent } from './data/defaultContent';

type View = 'home' | 'services' | 'pricing' | 'booking';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [isChatbotOpen, setChatbotOpen] = useState(false);
  // Initialize with default content so the user sees something immediately
  const [content, setContent] = useState<WebsiteContent>(defaultContent);
  const [error, setError] = useState<string | null>(null);
  
  // We still track if AI is refreshing the content, but we don't block the UI
  const [isRefreshing, setIsRefreshing] = useState(true);

  const fetchContent = useCallback(async () => {
    try {
      setIsRefreshing(true);
      setError(null);
      const generatedContent = await generateWebsiteContent();
      setContent(generatedContent);
    } catch (err) {
      console.error("Failed to generate website content:", err);
      // We don't show an error to the user because we have default content.
      // Just log it and maybe set a small flag if needed.
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchContent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderContent = () => {
    // No loading check here - we always have content
    if (error && !content) {
       // This fallback only happens if default content somehow failed (unlikely)
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-4 text-center">
          <h2 className="text-2xl font-bold text-orange-500 mb-4">An Error Occurred</h2>
          <p className="text-gray-300 mb-6">{error}</p>
          <button
            onClick={fetchContent}
            className="px-6 py-2 bg-orange-500 text-gray-900 font-semibold rounded-lg hover:bg-orange-600 transition-colors"
          >
            Retry
          </button>
        </div>
      );
    }
    
    const views: { [key in View]: React.ReactNode } = {
        home: <Hero content={content.homepage} onCTAClick={() => setCurrentView('booking')} />,
        services: <Services content={content.services} usp={content.usp} />,
        pricing: <Pricing content={content.pricing} onBookClick={() => setCurrentView('booking')} />,
        booking: <Booking />,
    };

    return (
        <>
            {views[currentView]}
            {currentView !== 'services' && <Services content={content.services} usp={content.usp} isSnippet={true} />}
        </>
    )
  };


  return (
    <div className="bg-black text-white min-h-screen">
      <Header 
        onNavigate={setCurrentView} 
        currentView={currentView}
      />
      <main className="pt-20">
        {renderContent()}
      </main>
      <Footer />
      <ChatbotToggle
        isChatbotOpen={isChatbotOpen}
        toggleChatbot={() => setChatbotOpen(!isChatbotOpen)}
      />
      <Chatbot
        isOpen={isChatbotOpen}
        onClose={() => setChatbotOpen(false)}
      />
    </div>
  );
};

export default App;
