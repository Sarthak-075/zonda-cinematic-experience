import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { carData } from '@/data/carData';

export default function StoryGallery() {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    return (
        <section className="relative w-full py-32 bg-pagani-black border-y border-white/5 overflow-hidden">
            {/* Ambient vignette */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-pagani-black z-0 mix-blend-multiply opacity-50 pointer-events-none"></div>

            <div className="w-full mx-auto z-10 relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
                    className="mb-16 md:mb-24 text-center px-4"
                >
                    <h2 className="font-orbitron text-xl md:text-2xl text-pagani-gold tracking-[0.3em] uppercase mb-4 cursor-default">Carbon Mastery</h2>
                    <h3 className="font-orbitron font-light text-4xl md:text-6xl text-white tracking-[0.1em] cursor-default">THE ANATOMY OF SPEED</h3>
                </motion.div>

                {/* Horizontal Scrolling Carousel */}
                <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-8 px-[10vw] pb-12 pt-4">
                    {carData.gallery.map((image, index) => (
                        <motion.div
                            key={index}
                            className="snap-center shrink-0 w-[80vw] md:w-[40vw] lg:w-[30vw] aspect-[4/5] relative group cursor-pointer overflow-hidden border border-white/5"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "100px" }}
                            transition={{ duration: 1, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
                            onClick={() => setSelectedImage(image.src)}
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-[2000ms] ease-out group-hover:scale-105"
                                style={{ backgroundImage: `url('${image.src}')` }}
                            ></div>
                            <div className="absolute inset-0 bg-pagani-black/20 group-hover:bg-transparent transition-colors duration-1000"></div>

                            {/* Caption overlay */}
                            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-pagani-black/90 via-pagani-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                                <p className="font-rajdhani text-white tracking-widest uppercase text-sm border-l-2 border-pagani-gold pl-3">{image.alt}</p>
                            </div>

                            {/* Hover Border */}
                            <div className="absolute inset-0 border border-white/0 group-hover:border-pagani-gold/40 transition-colors duration-700 pointer-events-none"></div>

                            {/* Expand Icon */}
                            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                                <svg className="w-6 h-6 text-pagani-gold drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                                </svg>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="fixed inset-0 z-[200] bg-pagani-black/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-12 cursor-pointer"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button
                            className="absolute top-8 right-8 text-white/50 hover:text-pagani-gold transition-colors z-[210]"
                            onClick={() => setSelectedImage(null)}
                        >
                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <motion.img
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                            src={selectedImage}
                            alt="Expanded exhibition view"
                            className="max-w-full max-h-full object-contain drop-shadow-2xl rounded-sm border border-white/10"
                            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image itself
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
