'use client';

import { motion, MotionValue, useTransform, useMotionValueEvent } from 'framer-motion';
import { carData } from '@/data/carData';
import { useRef } from 'react';

interface ZondaExperienceProps {
    scrollYProgress: MotionValue<number>;
    smoothScrollY: MotionValue<number>;
    smoothVelocity: MotionValue<number>;
}

export default function ZondaExperience({ scrollYProgress, smoothScrollY, smoothVelocity }: ZondaExperienceProps) {
    // --- PHASE 1: HERO (0 -> 0.33) ---
    const heroOpacity = useTransform(smoothScrollY, [0, 0.2, 0.33], [1, 1, 0]);
    const heroY = useTransform(smoothScrollY, [0, 0.33], [0, -50]);
    const heroTracking = useTransform(smoothScrollY, [0, 0.33], ["0.8em", "0.1em"]);

    // --- PHASE 2: DESIGN (0.33 -> 0.66) ---
    const designOpacity = useTransform(smoothScrollY, [0.33, 0.45, 0.55, 0.66], [0, 1, 1, 0]);
    const designY = useTransform(smoothScrollY, [0.33, 0.45, 0.66], [50, 0, -50]);
    const designLineScale = useTransform(smoothScrollY, [0.35, 0.45], [0, 1]);

    // --- PHASE 3: ENGINE (0.66 -> 1) ---
    const engineOpacity = useTransform(smoothScrollY, [0.66, 0.8, 1], [0, 1, 1]);
    const engineY = useTransform(smoothScrollY, [0.66, 0.8], [50, 0]);

    // Telemetry mapping
    const rawHp = useTransform(smoothScrollY, [0.66, 0.9], [0, 750]);
    const rawTorque = useTransform(smoothScrollY, [0.66, 0.9], [0, 710]);
    const rotateDial = useTransform(smoothScrollY, [0, 1], [0, 1440]); // 4 spins

    // Velocity effects
    const skewY = useTransform(smoothVelocity, [-1, 1], [-2, 2], { clamp: false });

    const hpRef = useRef<HTMLSpanElement>(null);
    const torqueRef = useRef<HTMLSpanElement>(null);

    useMotionValueEvent(rawHp, "change", (latest) => {
        if (hpRef.current) hpRef.current.textContent = Math.round(latest).toString();
    });

    useMotionValueEvent(rawTorque, "change", (latest) => {
        if (torqueRef.current) torqueRef.current.textContent = Math.round(latest).toString();
    });

    return (
        <div className="absolute inset-0 z-10 pointer-events-none p-8 md:p-16 lg:p-24 flex flex-col justify-center">

            {/* PHASE 1: HERO */}
            <motion.div
                style={{ opacity: heroOpacity, y: heroY, skewY }}
                className="absolute bottom-24 left-8 md:left-16 md:bottom-32 flex flex-col items-start ease-[cubic-bezier(0.4,0,0.2,1)]"
            >
                <motion.h1 style={{ letterSpacing: heroTracking }} className="font-orbitron text-4xl md:text-7xl font-bold text-white drop-shadow-lg uppercase origin-left">
                    {carData.hero.title}
                </motion.h1>
                <p className="font-rajdhani text-pagani-gold text-xl md:text-2xl uppercase tracking-[0.3em] mt-4 border-l-2 border-pagani-gold pl-4 opacity-90">
                    {carData.hero.subtitle}
                </p>
                <div className="mt-8 relative hidden md:block group">
                    <p className="font-orbitron text-2xl md:text-3xl text-white/50 tracking-[0.2em] transition-colors duration-500 group-hover:text-white">
                        {carData.hero.price}
                    </p>
                    {/* Animated underline sweep */}
                    <div className="absolute -bottom-2 left-0 w-0 h-[1px] bg-pagani-gold transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:w-full"></div>
                </div>
            </motion.div>

            {/* PHASE 2: DESIGN */}
            <motion.div
                style={{ opacity: designOpacity, y: designY, skewY }}
                className="absolute top-1/2 -translate-y-1/2 right-8 md:right-24 flex flex-col items-end text-right ease-[cubic-bezier(0.4,0,0.2,1)]"
            >
                <h2 className="font-orbitron text-3xl md:text-5xl text-pagani-gold tracking-[0.2em] mb-8 font-light shadow-pagani-gold/20 drop-shadow-lg">
                    {carData.design.title}
                </h2>
                <div className="flex flex-col gap-6 relative right-0 text-right pr-6 py-2">
                    {/* Animated Gold Line */}
                    <motion.div
                        style={{ scaleY: designLineScale, transformOrigin: 'top' }}
                        className="absolute right-0 top-0 w-[1px] h-full bg-pagani-gold opacity-60"
                    />
                    {carData.design.features.map((feature, i) => (
                        <p key={i} className="font-rajdhani text-2xl md:text-3xl tracking-[0.1em] text-white/90">
                            {feature}
                        </p>
                    ))}
                </div>
            </motion.div>

            {/* PHASE 3: ENGINE */}
            <motion.div
                style={{ opacity: engineOpacity, y: engineY, skewY }}
                className="absolute bottom-24 right-8 md:right-24 flex flex-col items-end ease-[cubic-bezier(0.4,0,0.2,1)]"
            >
                {/* Telemetry HUD Wrapper */}
                <div className="flex flex-col items-end border-r border-pagani-gold/40 pr-6 relative">
                    <div className="absolute -right-[3px] top-0 w-[5px] h-[5px] bg-pagani-gold rounded-full animate-pulse"></div>
                    <div className="absolute -right-[3px] bottom-0 w-[5px] h-[5px] bg-pagani-gold rounded-full animate-pulse"></div>

                    <h2 className="font-orbitron text-3xl md:text-5xl text-white tracking-[0.2em] mb-8 font-light drop-shadow-md border-b border-pagani-gold/20 pb-4">
                        {carData.engine.title}
                    </h2>

                    <div className="grid grid-cols-2 gap-x-12 gap-y-6 font-mono text-right w-full">
                        {/* Dynamic HP */}
                        <div className="flex flex-col items-end border-b border-white/10 pb-2">
                            <span className="text-white/40 uppercase tracking-widest text-xs mb-1">Power Output</span>
                            <div className="flex items-baseline gap-2">
                                <span ref={hpRef} className="text-pagani-gold font-bold text-3xl md:text-4xl tracking-tighter">0</span>
                                <span className="text-pagani-gold/60 text-sm tracking-widest">HP</span>
                            </div>
                        </div>

                        {/* Dynamic Torque */}
                        <div className="flex flex-col items-end border-b border-white/10 pb-2">
                            <span className="text-white/40 uppercase tracking-widest text-xs mb-1">Peak Torque</span>
                            <div className="flex items-baseline gap-2">
                                <span ref={torqueRef} className="text-white font-bold text-3xl md:text-4xl tracking-tighter">0</span>
                                <span className="text-white/60 text-sm tracking-widest">NM</span>
                            </div>
                        </div>

                        {/* Static Specs */}
                        <div className="flex flex-col items-end border-b border-white/10 pb-2">
                            <span className="text-white/40 uppercase tracking-widest text-xs mb-1">Engine</span>
                            <span className="text-white text-lg tracking-wider uppercase">6.0L AMG V12</span>
                        </div>
                        <div className="flex flex-col items-end border-b border-white/10 pb-2">
                            <span className="text-white/40 uppercase tracking-widest text-xs mb-1">0-100 km/h</span>
                            <span className="text-white text-lg tracking-wider uppercase">2.7s</span>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Global HUD Element: Rotational Dial */}
            <div className="fixed top-8 left-8 md:top-16 md:left-16 z-20 pointer-events-none opacity-40 mix-blend-screen">
                <motion.svg
                    style={{ rotate: rotateDial }}
                    width="60" height="60" viewBox="0 0 100 100" className="text-pagani-gold"
                >
                    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                    <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="50" y1="15" x2="50" y2="5" stroke="currentColor" strokeWidth="2" />
                    <line x1="50" y1="95" x2="50" y2="85" stroke="currentColor" strokeWidth="2" />
                    <line x1="15" y1="50" x2="5" y2="50" stroke="currentColor" strokeWidth="2" />
                    <line x1="95" y1="50" x2="85" y2="50" stroke="currentColor" strokeWidth="2" />
                </motion.svg>
            </div>

        </div>
    );
}
