'use client';

import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import Chatbot from './Chatbot';

export default function Navbar() {
    const { scrollYProgress } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isChatOpen, setIsChatOpen] = useState(false);

    useEffect(() => {
        const unsubscribe = scrollYProgress.on('change', (v) => {
            setIsScrolled(v > 0.05);
        });
        return () => unsubscribe();
    }, [scrollYProgress]);

    const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
        e.preventDefault();
        const element = document.getElementById(targetId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (targetId === 'overview') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const navLinks = [
        { name: "Overview", id: "overview" },
        { name: "Performance", id: "performance" },
        { name: "Record", id: "record" },
        { name: "Gallery", id: "gallery" },
        { name: "Engineering", id: "engineering" },
    ];

    return (
        <>
            <motion.nav
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-pagani-black/80 backdrop-blur-md border-b border-pagani-gold/20' : 'bg-transparent'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between border-b border-pagani-gold/0 transition-all duration-300 hover:border-pagani-gold/20">
                    <div
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="font-orbitron font-bold text-2xl tracking-widest cursor-pointer select-none text-white hover:text-pagani-gold transition-colors duration-500"
                    >
                        PAGANI
                    </div>

                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={`#${link.id}`}
                                onClick={(e) => handleScrollTo(e, link.id)}
                                className="font-rajdhani text-xs uppercase tracking-[0.2em] text-white/50 hover:text-pagani-gold transition-colors duration-300 relative group"
                            >
                                {link.name}
                                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-pagani-gold group-hover:w-full transition-all duration-300"></span>
                            </a>
                        ))}
                    </div>

                    <button
                        onClick={() => setIsChatOpen(true)}
                        className="relative overflow-hidden font-rajdhani uppercase tracking-[0.2em] text-xs px-6 py-2 border-2 border-pagani-gold text-pagani-gold transition-all duration-500 font-bold group hover:scale-[1.02] shadow-[0_0_15px_rgba(212,175,55,0.2)] hover:shadow-[0_0_25px_rgba(212,175,55,0.6)] rounded-sm"
                    >
                        <span className="relative z-10 group-hover:text-black transition-colors duration-500">INQUIRE</span>
                        <div className="absolute inset-0 bg-pagani-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"></div>
                    </button>
                </div>
            </motion.nav>

            <AnimatePresence>
                {isChatOpen && <Chatbot onClose={() => setIsChatOpen(false)} />}
            </AnimatePresence>
        </>
    );
}
