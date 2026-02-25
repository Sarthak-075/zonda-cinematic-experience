import { motion } from 'framer-motion';

export default function CinematicTransition() {
    return (
        <div className="w-full h-48 bg-pagani-black relative z-20 flex flex-col items-center justify-center overflow-hidden">
            {/* Fade to black core */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pagani-black to-transparent z-0"></div>

            {/* Motion Blur Overlay built with multiple blurred absolute divs */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 z-10">
                <div className="w-full h-full bg-[url('/grid-pattern.svg')] bg-[length:100px_100px] blur-[2px]"></div>
            </div>

            {/* Gold Line Wipe */}
            <motion.div
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
                className="h-[1px] bg-pagani-gold/40 relative z-20"
            >
                <div className="absolute inset-x-0 h-[10px] bg-pagani-gold blur-md opacity-20 -top-[4px]"></div>
                <motion.div
                    initial={{ x: "-100%" }}
                    animate={{ x: "200%" }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute top-0 w-64 h-[2px] bg-gradient-to-r from-transparent via-pagani-gold to-transparent -translate-y-[0.5px]"
                ></motion.div>
            </motion.div>
        </div>
    );
}
