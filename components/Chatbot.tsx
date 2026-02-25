import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
}

interface ChatbotProps {
    onClose: () => void;
}

export default function Chatbot({ onClose }: ChatbotProps) {
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', text: 'Welcome to Pagani. How can I assist you with your Zonda R inquiry today?', sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            text: input,
            sender: 'user'
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Simulate AI response delay
        setTimeout(() => {
            const botResponses = [
                "The Zonda R was limited to just 15 units worldwide.",
                "Its 6.0L AMG V12 produces 750 horsepower and reaches 9000 RPM.",
                "A Commission inquiry requires verification. I will forward your details to our San Cesario sul Panaro headquarters.",
                "The carbon-titanium monocoque ensures absolute rigidity on the track.",
                "With a Nürburgring lap time of 6:47, it remains one of the fastest track toys ever built.",
                "Would you like me to connect you with a Pagani brand ambassador?"
            ];

            const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];

            setMessages(prev => [...prev, {
                id: (Date.now() + 1).toString(),
                text: randomResponse,
                sender: 'bot'
            }]);
            setIsTyping(false);
        }, 1500);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="fixed bottom-6 right-6 w-[350px] h-[500px] bg-pagani-black/95 backdrop-blur-xl border border-pagani-gold/30 flex flex-col z-[100] shadow-[0_0_40px_rgba(0,0,0,0.8)] overflow-hidden rounded-sm"
        >
            {/* Header */}
            <div className="h-16 border-b border-pagani-gold/20 flex flex-col justify-center px-6 relative bg-gradient-to-r from-pagani-gold/10 to-transparent">
                <span className="font-orbitron text-white text-lg tracking-widest uppercase">Pagani Concierge</span>
                <span className="font-rajdhani text-pagani-gold text-xs tracking-[0.2em] uppercase flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-pagani-gold animate-pulse"></span>
                    Online
                </span>

                <button
                    onClick={onClose}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-pagani-gold p-2 transition-colors"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4 scrollbar-thin scrollbar-thumb-pagani-gold/20 scrollbar-track-transparent">
                {messages.map((msg) => (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={msg.id}
                        className={`max-w-[85%] flex flex-col ${msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'}`}
                    >
                        <span className="font-rajdhani text-[10px] text-white/30 uppercase tracking-widest mb-1 px-1">
                            {msg.sender === 'user' ? 'GUEST' : 'SYSTEM'}
                        </span>
                        <div className={`p-3 text-sm font-rajdhani leading-relaxed border ${msg.sender === 'user'
                            ? 'bg-pagani-gold/10 border-pagani-gold/30 text-white rounded-tl-lg rounded-bl-lg rounded-tr-sm'
                            : 'bg-white/5 border-white/10 text-white/80 rounded-tr-lg rounded-br-lg rounded-tl-sm'
                            }`}>
                            {msg.text}
                        </div>
                    </motion.div>
                ))}

                {isTyping && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="self-start max-w-[85%] flex flex-col items-start"
                    >
                        <span className="font-rajdhani text-[10px] text-white/30 uppercase tracking-widest mb-1 px-1">SYSTEM</span>
                        <div className="p-4 bg-white/5 border border-white/10 rounded-tr-lg rounded-br-lg rounded-tl-sm flex gap-1">
                            <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0 }} className="w-1.5 h-1.5 bg-pagani-gold rounded-full"></motion.span>
                            <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.2 }} className="w-1.5 h-1.5 bg-pagani-gold rounded-full"></motion.span>
                            <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.4 }} className="w-1.5 h-1.5 bg-pagani-gold rounded-full"></motion.span>
                        </div>
                    </motion.div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="h-20 border-t border-pagani-gold/20 p-4 flex gap-3 bg-white/5">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="ENTER INQUIRY..."
                    className="flex-1 bg-transparent border-b border-white/20 px-2 font-rajdhani text-sm text-white focus:outline-none focus:border-pagani-gold transition-colors placeholder:text-white/20 tracking-wider uppercase"
                />
                <button
                    onClick={handleSend}
                    disabled={!input.trim()}
                    className="w-10 h-10 flex items-center justify-center border border-pagani-gold text-pagani-gold hover:bg-pagani-gold hover:text-pagani-black disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-pagani-gold transition-colors"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </button>
            </div>

            {/* Ambient edge glow */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pagani-gold/50 to-transparent"></div>
        </motion.div>
    );
}
