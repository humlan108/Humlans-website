
import React, { useState, useRef, useEffect, FormEvent } from 'react';
import type { Chat } from "@google/genai";
import { createChat } from '../services/geminiService';
import { LoadingSpinner } from './LoadingSpinner';
import type { ChatMessage } from '../types';


interface ChatbotProps {
    isOpen: boolean;
    onClose: () => void;
}

const ChatbotMessage: React.FC<{ message: ChatMessage }> = ({ message }) => {
    const isModel = message.role === 'model';
    return (
        <div className={`flex ${isModel ? 'justify-start' : 'justify-end'} mb-4`}>
            <div className={`max-w-xs md:max-w-md p-3 rounded-lg ${isModel ? 'bg-gray-800 text-white' : 'bg-orange-500 text-gray-900'}`}>
                {message.parts.map((part, index) => <p key={index}>{part.text}</p>)}
            </div>
        </div>
    );
};

export const Chatbot: React.FC<ChatbotProps> = ({ isOpen, onClose }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { role: 'model', parts: [{ text: "Hello! I'm the HumlansAI assistant. How can I help you today?" }] }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatSession = useRef<Chat | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen) {
            chatSession.current = createChat();
        }
    }, [isOpen]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: ChatMessage = { role: 'user', parts: [{ text: input }] };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            if (chatSession.current) {
                const result = await chatSession.current.sendMessage({ message: input });
                const modelMessage: ChatMessage = { role: 'model', parts: [{ text: result.text }] };
                setMessages(prev => [...prev, modelMessage]);
            }
        } catch (error) {
            console.error("Chatbot error:", error);
            const errorMessage: ChatMessage = { role: 'model', parts: [{ text: "Sorry, I'm having trouble connecting right now. Please try again later." }] };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed bottom-24 right-6 w-11/12 max-w-lg h-[70vh] max-h-[600px] bg-gray-900 rounded-2xl shadow-2xl flex flex-col z-40 transform transition-all duration-300 ease-out origin-bottom-right scale-100 opacity-100">
            <div className="flex justify-between items-center p-4 border-b border-gray-800">
                <h3 className="text-lg font-bold text-white">HumlansAI Assistant</h3>
                <button onClick={onClose} className="text-gray-300 hover:text-white">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto">
                {messages.map((msg, index) => <ChatbotMessage key={index} message={msg} />)}
                {isLoading && (
                    <div className="flex justify-start mb-4">
                        <div className="max-w-xs md:max-w-md p-3 rounded-lg bg-gray-800 text-white flex items-center">
                            <LoadingSpinner size="small" /> <span className="ml-2">Thinking...</span>
                        </div>
                    </div>
                )}
                 <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-gray-800">
                <form onSubmit={handleSubmit} className="flex space-x-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask anything..."
                        className="flex-1 bg-gray-800 border-gray-700 rounded-lg py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        className="bg-orange-500 text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-orange-600 disabled:bg-gray-700 disabled:cursor-not-allowed transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                        </svg>
                    </button>
                </form>
            </div>
        </div>
    );
};
