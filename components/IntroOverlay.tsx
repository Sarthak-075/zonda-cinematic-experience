import { motion, AnimatePresence } from 'framer-motion';
import { carData } from '@/data/carData';
import { useEffect, useState } from 'react';

interface IntroOverlayProps {
    isIntroVisible: boolean;
    onComplete: () => void;
}

export default function IntroOverlay({ isIntroVisible, onComplete }: IntroOverlayProps) {
    const [taglines] = useState(carData.hero.taglines);

    useEffect(() => {
        if (isIntroVisible) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        const handleInteraction = (e: Event) => {
            if (isIntroVisible) {
                // Ignore small scroll deltas to prevent unintentional skips
                if (e.type === 'wheel') {
                    const wheelEvent = e as WheelEvent;
                    if (Math.abs(wheelEvent.deltaY) < 20) return;
                }
                onComplete();
            }
        };

        if (isIntroVisible) {
            window.addEventListener('wheel', handleInteraction, { passive: true });
            window.addEventListener('touchstart', handleInteraction, { passive: true });
            window.addEventListener('click', handleInteraction);
        }

        return () => {
            window.removeEventListener('wheel', handleInteraction);
            window.removeEventListener('touchstart', handleInteraction);
            window.removeEventListener('click', handleInteraction);
            document.body.style.overflow = '';
        };
    }, [isIntroVisible, onComplete]);

    return (
        <AnimatePresence>
            {isIntroVisible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.05, filter: "blur(20px)" }}
                    transition={{ duration: 1.8, ease: [0.4, 0, 0.2, 1] }}
                    className="fixed inset-0 z-[200] bg-pagani-black flex flex-col items-center justify-center pointer-events-auto"
                >
                    {/* Cinematic Background Image */}
                    <div className="absolute inset-0 z-0">
                        <div className="absolute inset-0 bg-[url('/images/pagani_zonda_r_2-wide.jpg')] bg-cover bg-center bg-no-repeat 2xl:bg-bottom opacity-60"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-pagani-black via-pagani-black/70 to-transparent mix-blend-multiply"></div>
                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-pagani-black to-transparent"></div>
                    </div>

                    {/* Sweeping Light Beams */}
                    <div className="absolute inset-0 z-0 overflow-hidden mix-blend-screen opacity-50"></div>

                    <div className="z-10 flex flex-col items-center gap-4 text-center px-4">
                        {taglines.map((tagline, index) => {
                            if (index === 0) {
                                // Letter-by-letter animation for "PAGANI ZONDA R"
                                const letters = tagline.split("");
                                return (
                                    <motion.h1
                                        key={index}
                                        initial="hidden"
                                        animate="visible"
                                        variants={{
                                            hidden: { opacity: 0 },
                                            visible: {
                                                opacity: 1,
                                                transition: { staggerChildren: 0.1, delayChildren: 0.5 }
                                            }
                                        }}
                                        className="font-orbitron tracking-[0.2em] text-shadow-sm text-4xl md:text-7xl font-bold text-pagani-gold drop-shadow-lg"                                    >
                                        {letters.map((char, i) => (
                                            <motion.span
                                                key={i}
                                                variants={{
                                                    hidden: { opacity: 0, y: 20 },
                                                    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } }
                                                }}
                                                className="inline-block"
                                            >
                                                {char === " " ? "\u00A0" : char}
                                            </motion.span>
                                        ))}
                                    </motion.h1>
                                );
                            }

                            // Subtitle fade-in for the rest
                            return (
                                <motion.h2
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 1.2,
                                        delay: 2.8 + ((index - 1) * 0.4), // Wait for all letters to finish (~2.6s) + small buffer
                                        ease: [0.4, 0, 0.2, 1]
                                    }}
                                    className="font-orbitron uppercase tracking-[0.2em] font-light text-shadow-sm text-xl md:text-2xl text-white/80"
                                >
                                    {tagline}
                                </motion.h2>
                            );
                        })}
                    </div>

                    {/* Scroll Indicator */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 3.5, duration: 1 }}
                        className="absolute bottom-12 flex flex-col items-center gap-4 z-10"
                    >
                        <span className="font-rajdhani text-pagani-gold text-xs tracking-[0.3em] uppercase">Engage</span>
                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                            className="w-[1px] h-12 bg-gradient-to-b from-pagani-gold to-transparent"
                        />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence >
    );
}
