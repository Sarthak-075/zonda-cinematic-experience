import { motion } from 'framer-motion';
import { carData } from '@/data/carData';

export default function FooterPortfolio() {
    return (
        <section className="relative w-full py-32 bg-pagani-black z-20 overflow-hidden border-t border-pagani-gold/20">
            {/* Massive Background Text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 mt-32">
                <span className="font-orbitron font-bold text-[12vw] tracking-tighter text-white/5 whitespace-nowrap">
                    PAGANI ZONDA R
                </span>
            </div>

            <div className="max-w-[1400px] mx-auto px-8 md:px-16 lg:px-24 flex flex-col items-center text-center gap-12 border-b border-pagani-gold/10 pb-32 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
                    className="flex flex-col items-center gap-6 max-w-3xl"
                >
                    <span className="font-rajdhani text-pagani-gold tracking-[0.4em] uppercase text-xs">Exhibition Conclusion</span>
                    <h2 className="font-orbitron font-light text-3xl md:text-5xl text-white tracking-[0.1em] leading-tight drop-shadow-lg">
                        {carData.portfolio.title}
                    </h2>
                    <span className="font-mono text-pagani-gold/80 tracking-widest text-sm uppercase py-2 border-y border-pagani-gold/20 w-max">
                        {carData.portfolio.production}
                    </span>
                    <p className="font-rajdhani text-white/60 text-lg leading-relaxed mt-4 bg-pagani-black/50 backdrop-blur-sm p-4 rounded-sm">
                        {carData.portfolio.description}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
                    className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 mt-8 w-full font-rajdhani"
                >
                    <div className="flex flex-col items-center gap-2 pt-6 w-full md:w-auto relative group">
                        <div className="absolute top-0 w-16 h-px bg-white/20 group-hover:bg-pagani-gold transition-colors duration-500"></div>
                        <span className="text-white/30 uppercase tracking-widest text-xs">Design Philosophy</span>
                        <p className="text-white/80 max-w-sm">{carData.portfolio.philosophy}</p>
                    </div>

                    <div className="flex flex-col items-center gap-2 pt-6 w-full md:w-auto relative group">
                        <div className="absolute top-0 w-16 h-px bg-white/20 group-hover:bg-pagani-gold transition-colors duration-500"></div>
                        <span className="text-white/30 uppercase tracking-widest text-xs">Engineering Credits</span>
                        <p className="text-white/80 max-w-sm">{carData.portfolio.credits}</p>
                    </div>
                </motion.div>

                <motion.button
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="mt-16 relative overflow-hidden font-rajdhani uppercase tracking-[0.2em] text-sm px-12 py-4 border border-pagani-gold text-pagani-gold transition-all duration-500 font-bold group hover:scale-[1.02] shadow-[0_0_15px_rgba(212,175,55,0.2)] hover:shadow-[0_0_25px_rgba(212,175,55,0.6)]"
                >
                    <span className="relative z-10 group-hover:text-black transition-colors duration-500">REQUEST COMMISSION</span>
                    <div className="absolute inset-0 bg-pagani-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"></div>
                </motion.button>
            </div>

            <footer className="py-12 px-4 relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex gap-6">
                    {["INSTAGRAM", "YOUTUBE", "X", "PRESS"].map((social) => (
                        <a key={social} href="#" className="font-rajdhani text-white/40 hover:text-pagani-gold text-xs tracking-[0.2em] uppercase transition-colors">
                            {social}
                        </a>
                    ))}
                </div>
                <p suppressHydrationWarning className="font-rajdhani text-white/30 tracking-[0.3em] uppercase text-xs">
                    © {new Date().getFullYear()} PAGANI AUTOMOBILI. TRACK ONLY WEAPON.
                </p>
                <div className="flex justify-center items-center gap-4 text-white/20">
                    <span className="w-8 h-px bg-white/10"></span>
                    <span className="text-[10px] tracking-widest font-mono">FWD -&gt; UNLIMITED</span>
                </div>
            </footer>
        </section>
    );
}
