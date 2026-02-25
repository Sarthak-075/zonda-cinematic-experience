import { motion } from 'framer-motion';

export default function CinematicTransition() {
    return (
        <div className="w-full h-80 bg-pagani-black relative z-40 flex flex-col items-center justify-center overflow-hidden">
            {/* Fade to black core - Deep vignette gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pagani-black to-transparent z-0 opacity-95"></div>

            {/* Motion Blur Overlay / Opacity dip */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: [0, 0.4, 0] }}
                viewport={{ margin: "-100px", amount: 0.5 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none mix-blend-screen z-10"
            >
                <div className="w-full h-full bg-[url('/grid-pattern.svg')] bg-[length:100px_100px] blur-[3px]"></div>
            </motion.div>

            {/* Gold Streak Wipe & Line Wipe */}
            <motion.div
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease: [0.7, 0, 0.1, 1] }} // Fast, sharp easing
                className="h-px bg-pagani-gold/20 relative z-20 w-full max-w-7xl"
            >
                {/* Ambient glow around the line */}
                <div className="absolute inset-x-0 h-4 bg-pagani-gold blur-xl opacity-20 -top-2"></div>

                {/* Fast streak wipe */}
                <motion.div
                    initial={{ x: "-100%" }}
                    whileInView={{ x: "200%" }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
                    className="absolute top-0 w-96 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent -translate-y-[0.5px]"
                >
                    {/* The dense gold tip of the streak */}
                    <div className="absolute right-1/2 translate-x-1/2 w-16 h-[2px] bg-pagani-gold shadow-[0_0_15px_rgba(212,175,55,1)]"></div>
                </motion.div>
            </motion.div>
        </div>
    );
}
