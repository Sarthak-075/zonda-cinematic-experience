import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { carData } from '@/data/carData';
import AnimatedCounter from './AnimatedCounter';

interface SectionProps {
    title: string;
    image: string;
    children: React.ReactNode;
    index: number;
}

const StorySection = ({ title, image, children, index }: SectionProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const yBackground = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
    const opacityBackground = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.8, 0.3]);

    return (
        <section ref={containerRef} className="relative w-full h-screen min-h-[800px] flex items-center justify-center overflow-hidden border-b border-white/5">
            {/* Parallax Background */}
            <motion.div
                style={{ y: yBackground, opacity: opacityBackground }}
                className="absolute inset-x-0 -top-[20%] h-[140%] w-full pointer-events-none"
            >
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url('${image}')` }}
                ></div>
            </motion.div>

            {/* Dark Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-pagani-black via-pagani-black/80 to-pagani-black/40 z-10 pointer-events-none"></div>
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-pagani-black/60 z-10 pointer-events-none mix-blend-multiply"></div>

            {/* Content Container */}
            <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-16 w-full flex flex-col pt-32 h-full justify-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
                    className="flex flex-col gap-12 max-w-2xl"
                >
                    <div className="flex flex-col gap-4">
                        <span className="font-mono text-pagani-gold tracking-widest text-sm uppercase">0{index + 1} // Exhibit</span>
                        <motion.h2
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            variants={{
                                visible: { transition: { staggerChildren: 0.15 } }
                            }}
                            className="font-orbitron font-light text-4xl md:text-6xl text-white tracking-[0.2em] leading-tight drop-shadow-xl flex gap-x-4 flex-wrap"
                        >
                            {title.split(" ").map((word, i) => (
                                <motion.span
                                    key={i}
                                    variants={{
                                        hidden: { opacity: 0, y: 20 },
                                        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } }
                                    }}
                                    className="inline-block"
                                >
                                    {word}
                                </motion.span>
                            ))}
                        </motion.h2>
                        <div className="w-16 h-[1px] bg-pagani-gold/50 my-2"></div>
                    </div>
                    {children}
                </motion.div>
            </div>
        </section>
    );
};

export default function PerformanceStory() {
    const { engine, lightweight, aero, record } = carData.performanceStory;

    return (
        <div className="w-full bg-pagani-black flex flex-col relative z-20">
            import AnimatedCounter from './AnimatedCounter';

            // ... (keep the rest of the imports and StorySection as is, we'll replace the inner content below)
            {/* Section 1: Pure Performance */}
            <StorySection index={0} title={engine.title} image={engine.image}>
                <div className="flex flex-col gap-6">
                    {Object.entries(engine.specs).map(([key, value], i) => {
                        // Extract numbers for animation if present (e.g., "750 HP" -> 750)
                        const isNumeric = value.match(/\d+/);
                        const numericValue = isNumeric ? parseInt(value.replace(/[^0-9]/g, '')) : 0;
                        const prefix = value.split(/\d+/)[0] || "";
                        const suffix = value.split(/\d+/)[1] || "";

                        return (
                            <motion.div
                                key={key}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                                className="flex flex-col group"
                            >
                                <span className="font-rajdhani text-white/50 tracking-widest uppercase text-xs mb-1 group-hover:text-white/80 transition-colors">{key}</span>
                                <span className="font-mono text-2xl text-pagani-gold group-hover:text-white transition-colors uppercase tracking-wider">
                                    {isNumeric && numericValue > 0 && !value.includes("6.0L") && !value.includes("20ms") && !value.includes("6-speed") ? (
                                        <AnimatedCounter value={numericValue} prefix={prefix} suffix={suffix} />
                                    ) : (
                                        value
                                    )}
                                </span>
                                {i < Object.entries(engine.specs).length - 1 && (
                                    <div className="w-full h-[1px] bg-gradient-to-r from-pagani-gold/20 to-transparent mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </StorySection>

            {/* Section 2: Lightweight Obsession */}
            <StorySection index={1} title={lightweight.title} image={lightweight.image}>
                <div className="flex flex-col gap-4 border-l border-pagani-gold/30 pl-8 relative">
                    {lightweight.specs.map((spec, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: i * 0.15, ease: "easeOut" }}
                            className="relative"
                        >
                            <div className="absolute -left-[37px] top-1.5 w-2 h-2 rounded-full bg-pagani-gold/50"></div>
                            <span className="font-rajdhani text-xl text-white/90 tracking-widest uppercase">{spec}</span>
                        </motion.div>
                    ))}
                </div>
            </StorySection>

            {/* Section 3: Aerodynamic Dominance */}
            <StorySection index={2} title={aero.title} image={aero.image}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {aero.specs.map((spec, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: i * 0.15, ease: "easeOut" }}
                            className="border border-white/10 bg-black/40 backdrop-blur-sm p-6 flex items-center justify-center text-center group hover:border-pagani-gold/50 transition-colors duration-500 relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-tr from-pagani-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <span className="font-rajdhani text-lg text-white/80 tracking-widest uppercase relative z-10">{spec}</span>
                        </motion.div>
                    ))}
                </div>
                {/* Schematic Line Animation */}
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
                    className="h-px bg-pagani-gold/40 mt-12 relative"
                >
                    <motion.div
                        initial={{ opacity: 0, x: 0 }}
                        animate={{ opacity: [0, 1, 0], x: ["0%", "100%", "200%"] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="absolute top-1/2 -translate-y-1/2 left-0 w-32 h-[2px] bg-pagani-gold shadow-[0_0_10px_rgba(212,175,55,1)]"
                    />
                </motion.div>
            </StorySection>

            {/* Section 4: Nurburgring Record */}
            <div id="record">
                <StorySection index={3} title={record.title} image={record.image}>
                    <div className="flex flex-col gap-12">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
                            className="flex items-baseline gap-4 border-b border-pagani-gold/30 pb-4 inline-block w-max"
                        >
                            <span className="font-orbitron font-bold text-7xl md:text-9xl text-pagani-gold tracking-tighter drop-shadow-[0_0_30px_rgba(212,175,55,0.4)]">
                                6:<AnimatedCounter value={47} duration={2.5} />
                            </span>
                            <span className="font-mono text-white/50 tracking-widest uppercase text-xl md:text-2xl">Lap Time</span>
                        </motion.div>

                        <div className="flex flex-col gap-4">
                            {record.specs.map((spec, i) => {
                                // Extract numbers for animation if present (e.g., "350+ km/h" -> 350)
                                // Skip animating the year "(2010)" to keep it subtle
                                const shouldAnimate = spec.includes("350") || spec.includes("3 seconds");
                                const numericValue = shouldAnimate ? parseInt(spec.replace(/[^0-9]/g, '')) : 0;

                                // Parse out the prefixes and suffixes for the spec string
                                let prefix = spec;
                                let suffix = "";
                                if (shouldAnimate) {
                                    const parts = spec.split(/\d+/);
                                    prefix = parts[0] || "";
                                    suffix = parts.slice(1).join("").replace(/^\+/, "+"); // preserve + if it follows number immediately
                                }

                                return (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true, margin: "-50px" }}
                                        transition={{ duration: 0.8, delay: 0.4 + (i * 0.1), ease: "easeOut" }}
                                        className="flex items-center gap-4"
                                    >
                                        <span className="w-4 h-[1px] bg-pagani-gold/50"></span>
                                        <span className="font-rajdhani text-xl tracking-widest uppercase text-white/80">
                                            {shouldAnimate ? (
                                                <AnimatedCounter value={numericValue} prefix={prefix} suffix={suffix} />
                                            ) : (
                                                spec
                                            )}
                                        </span>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </StorySection>
            </div>
        </div>
    );
}
