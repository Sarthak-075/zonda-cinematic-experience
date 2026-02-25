import { motion } from 'framer-motion';
import { carData } from '@/data/carData';

export default function TechnicalSpecs() {
    const categories = [carData.engine, carData.performance, carData.chassis];

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        show: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] }
        }
    };

    return (
        <section className="relative w-full py-32 bg-pagani-black overflow-hidden z-20 border-y border-white/10">
            <div className="absolute inset-x-0 top-0 h-[100px] bg-gradient-to-b from-pagani-black to-transparent z-10"></div>

            <div className="max-w-[1400px] mx-auto px-8 md:px-16 lg:px-24">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
                    className="mb-24 flex flex-col md:flex-row gap-8 justify-between items-baseline border-b border-pagani-gold/20 pb-8"
                >
                    <h2 className="font-orbitron font-light text-4xl md:text-5xl text-white tracking-[0.2em]">TECHNICAL SPECIFICATIONS</h2>
                    <span className="font-mono text-pagani-gold tracking-widest text-sm uppercase">DATA ACQUIRED</span>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
                    {categories.map((category, catIndex) => (
                        <motion.div
                            key={catIndex}
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, margin: "-50px" }}
                            className="flex flex-col gap-8 relative group"
                        >
                            <h3 className="font-orbitron text-white/50 tracking-widest text-sm uppercase flex items-center gap-4">
                                <span className="w-8 h-[1px] bg-pagani-gold/50 transition-all duration-500 group-hover:w-16"></span>
                                {category.title}
                            </h3>

                            <div className="flex flex-col gap-6">
                                {category.specs.map((spec, specIndex) => (
                                    <motion.div
                                        key={specIndex}
                                        variants={itemVariants}
                                        className="flex flex-col gap-2 border-b border-white/5 pb-4 group/spec hover:border-pagani-gold/30 transition-colors duration-500"
                                    >
                                        <span className="font-rajdhani text-white/40 tracking-widest uppercase text-xs">{spec.label}</span>
                                        <span className="font-mono text-white text-lg tracking-wider group-hover/spec:text-pagani-gold transition-colors duration-300">{spec.value}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
