import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useRef, useEffect } from 'react';

export default function TelemetryVisualizer() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    // Counters
    const topSpeedValue = useMotionValue(0);
    const topSpeedSpring = useSpring(topSpeedValue, { damping: 20, stiffness: 40 });
    const rpmValue = useMotionValue(0);
    const rpmSpring = useSpring(rpmValue, { damping: 15, stiffness: 30 });

    const topSpeedRef = useRef<HTMLSpanElement>(null);
    const rpmRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        if (isInView) {
            topSpeedValue.set(350);
            rpmValue.set(9000);
        }
    }, [isInView, topSpeedValue, rpmValue]);

    useEffect(() => {
        const unsubscribeSpeed = topSpeedSpring.on("change", (latest) => {
            if (topSpeedRef.current) topSpeedRef.current.textContent = Math.round(latest).toString();
        });
        const unsubscribeRpm = rpmSpring.on("change", (latest) => {
            if (rpmRef.current) rpmRef.current.textContent = Math.round(latest).toString();
        });
        return () => {
            unsubscribeSpeed();
            unsubscribeRpm();
        };
    }, [topSpeedSpring, rpmSpring]);

    return (
        <section ref={ref} className="relative w-full py-32 bg-pagani-black border-y border-white/5 overflow-hidden">
            {/* Ambient Background */}
            <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:100px_100px] opacity-10"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-pagani-black via-transparent to-pagani-black"></div>

            <div className="relative max-w-7xl mx-auto px-8 md:px-24 flex flex-col gap-16 z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col gap-2"
                >
                    <h2 className="font-orbitron tracking-widest text-pagani-gold text-sm md:text-base border-l-2 border-pagani-gold pl-4 uppercase">Performance Intelligence</h2>
                    <h3 className="font-orbitron font-light text-3xl md:text-5xl text-white tracking-[0.1em]">TELEMETRY DATA</h3>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* HP Curve Graph */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="lg:col-span-8 border border-white/10 bg-carbon-gray/30 p-8 relative group"
                    >
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-pagani-gold/5 transition-opacity duration-700 pointer-events-none"></div>
                        <h4 className="font-orbitron text-white/50 tracking-widest text-xs mb-6 uppercase flex justify-between">
                            <span>Power Curve</span>
                            <span className="text-pagani-gold">750 HP @ 8000 RPM</span>
                        </h4>

                        <div className="w-full h-64 relative">
                            {/* Grid Lines */}
                            <div className="absolute inset-0 flex flex-col justify-between border-l border-b border-white/20 pb-4 pl-4">
                                {[...Array(5)].map((_, i) => (
                                    <div key={i} className="w-full border-t border-white/10 border-dashed" />
                                ))}
                            </div>

                            <svg className="absolute inset-0 w-full h-full overflow-visible p-4 pb-8 pl-8" preserveAspectRatio="none" viewBox="0 0 100 100">
                                {/* Torque Curve */}
                                <motion.path
                                    d="M 0 100 Q 30 20 70 15 T 100 20"
                                    fill="none"
                                    stroke="rgba(255,255,255,0.3)"
                                    strokeWidth="1"
                                    strokeDasharray="2 2"
                                    initial={{ pathLength: 0 }}
                                    animate={isInView ? { pathLength: 1 } : {}}
                                    transition={{ duration: 2, ease: "easeInOut" }}
                                />
                                {/* HP Curve */}
                                <motion.path
                                    d="M 0 100 C 40 80, 60 40, 90 5 L 100 0"
                                    fill="none"
                                    stroke="#D4AF37"
                                    strokeWidth="3"
                                    initial={{ pathLength: 0 }}
                                    animate={isInView ? { pathLength: 1 } : {}}
                                    transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
                                    style={{ filter: "drop-shadow(0px 0px 8px rgba(212,175,55,0.6))" }}
                                />
                            </svg>
                        </div>
                    </motion.div>

                    {/* Dials & Counters */}
                    <div className="lg:col-span-4 flex flex-col gap-8">
                        {/* RPM Counter */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="border border-white/10 bg-carbon-gray/30 p-8 flex flex-col items-center justify-center relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-pagani-gold/20 to-transparent"></div>
                            <span className="font-orbitron text-white/50 tracking-widest text-xs uppercase mb-2">Engine Speed</span>
                            <div className="flex items-baseline gap-2">
                                <span ref={rpmRef} className="font-mono text-5xl md:text-6xl text-white font-bold tracking-tighter">0</span>
                                <span className="font-mono text-pagani-gold tracking-widest text-sm">RPM</span>
                            </div>
                        </motion.div>

                        {/* Top Speed Counter */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="border border-white/10 bg-carbon-gray/30 p-8 flex flex-col items-center justify-center relative overflow-hidden group"
                        >
                            <span className="font-orbitron text-white/50 tracking-widest text-xs uppercase mb-2">V-MAX</span>
                            <div className="flex items-baseline gap-2">
                                <span ref={topSpeedRef} className="font-mono text-5xl md:text-6xl text-pagani-gold font-bold tracking-tighter">0</span>
                                <span className="font-mono text-white/60 tracking-widest text-sm">KM/H</span>
                            </div>
                        </motion.div>

                        {/* Weight Distribution Radial */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.8, delay: 0.8 }}
                            className="border border-white/10 bg-carbon-gray/30 p-6 flex flex-col"
                        >
                            <span className="font-orbitron text-white/50 tracking-widest text-xs uppercase mb-6 text-center">Weight Distribution</span>
                            <div className="flex justify-between items-center px-4 font-mono">
                                <div className="flex flex-col items-center">
                                    <span className="text-white text-2xl">47%</span>
                                    <span className="text-white/40 text-[10px] tracking-widest">FRONT</span>
                                </div>
                                <div className="w-16 h-16 relative">
                                    <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                                        <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                                        <motion.circle
                                            cx="50" cy="50" r="40"
                                            fill="none"
                                            stroke="#D4AF37"
                                            strokeWidth="8"
                                            strokeDasharray="251.2"
                                            initial={{ strokeDashoffset: 251.2 }}
                                            animate={isInView ? { strokeDashoffset: 251.2 * 0.53 } : {}}
                                            transition={{ duration: 1.5, delay: 1, ease: "easeOut" }}
                                        />
                                    </svg>
                                </div>
                                <div className="flex flex-col items-center">
                                    <span className="text-pagani-gold text-2xl">53%</span>
                                    <span className="text-white/40 text-[10px] tracking-widest">REAR</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
