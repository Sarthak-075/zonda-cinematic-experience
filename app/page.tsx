"use client";

import Navbar from "@/components/Navbar";
import ZondaScrollCanvas from "@/components/ZondaScrollCanvas";
import ZondaExperience from "@/components/ZondaExperience";
import IntroOverlay from "@/components/IntroOverlay";
import TelemetryVisualizer from "@/components/TelemetryVisualizer";
import StoryGallery from "@/components/StoryGallery";
import TechnicalSpecs from "@/components/TechnicalSpecs";
import FooterPortfolio from "@/components/FooterPortfolio";
import PerformanceStory from "@/components/PerformanceStory";
import CinematicTransition from "@/components/CinematicTransition";
import { motion, useScroll, useTransform, useVelocity, useSpring, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export default function Home() {
    const containerRef = useRef<HTMLDivElement>(null);
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isAudioEnabled, setIsAudioEnabled] = useState(false);
    const [isMuted, setIsMuted] = useState(false); // Default to unmuted once user interacts
    const [isIntroVisible, setIsIntroVisible] = useState(true);

    // The orchestrator scroll value that controls the entire experience
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const smoothScrollY = useSpring(scrollYProgress, { damping: 20, stiffness: 100 });
    const scrollVelocity = useVelocity(scrollYProgress);
    const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });

    const canvasScale = useTransform(smoothScrollY, [0, 1], [0.98, 1.02]);
    const gridY = useTransform(smoothScrollY, [0, 1], [0, 150]);
    const dustY = useTransform(smoothScrollY, [0, 1], [0, -250]);

    // Lighting phases
    const phase1Opacity = useTransform(smoothScrollY, [0, 0.4], [0.3, 0]);
    const phase2Opacity = useTransform(smoothScrollY, [0.3, 0.5, 0.7], [0, 0.15, 0]);
    const phase3Opacity = useTransform(smoothScrollY, [0.6, 0.8, 1], [0, 0.4, 0.7]);

    useEffect(() => {
        const handleInteraction = () => {
            if (!isAudioEnabled) {
                setIsAudioEnabled(true);
                setIsMuted(false);
                if (audioRef.current) {
                    audioRef.current.volume = 0.5;
                    audioRef.current.play().catch(() => { });
                }
            }
        };
        window.addEventListener('click', handleInteraction, { once: true });
        window.addEventListener('scroll', handleInteraction, { once: true });
        return () => {
            window.removeEventListener('click', handleInteraction);
            window.removeEventListener('scroll', handleInteraction);
        };
    }, [isAudioEnabled]);

    const toggleMute = () => {
        if (audioRef.current) {
            audioRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    return (
        <main className="bg-pagani-black relative min-h-screen selection:bg-pagani-gold selection:text-black">
            <IntroOverlay isIntroVisible={isIntroVisible} onComplete={() => setIsIntroVisible(false)} />

            <Navbar />

            {/* Audio Element */}
            <audio ref={audioRef} loop src="/ambient-hum.mp3" muted={isMuted} />
            {isAudioEnabled && (
                <button
                    onClick={toggleMute}
                    className="fixed bottom-8 right-8 z-[100] text-pagani-gold border border-pagani-gold/30 rounded-full w-10 h-10 flex items-center justify-center bg-black/50 backdrop-blur hover:bg-pagani-gold hover:text-black transition-colors"
                >
                    {isMuted ? (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z m5.414-2l4-4m0 4l-4-4" /></svg>
                    ) : (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                    )}
                </button>
            )}

            {/* Global Layer 3: Environment Grids & Dust */}
            <motion.div style={{ y: gridY }} className="fixed inset-0 z-[5] pointer-events-none opacity-[0.15] bg-[url('/grid-pattern.svg')] bg-[length:100px_100px]"></motion.div>
            <motion.div style={{ y: dustY }} className="fixed inset-0 z-[5] pointer-events-none opacity-[0.1] bg-[url('/dust-pattern.png')] bg-repeat mix-blend-screen"></motion.div>

            {/* Orchestrator section: 600vh forces a long scroll area */}
            <section ref={containerRef} className="h-[600vh] relative w-full z-10">
                {/* Sticky wrapper stays in view while the 600vh container scrolls */}
                <div className="sticky top-0 h-screen w-full overflow-hidden bg-pagani-black">

                    {/* Layer 1: The Canvas sequence */}
                    <motion.div style={{ scale: canvasScale }} className="absolute inset-0 z-0 origin-center">
                        <ZondaScrollCanvas scrollYProgress={scrollYProgress} totalFrames={240} imageFolderPath="/PaganiFrames" />
                    </motion.div>

                    {/* Layer 2: The HUD Experience */}
                    <div className="absolute inset-0 z-10">
                        <ZondaExperience
                            scrollYProgress={scrollYProgress}
                            smoothScrollY={smoothScrollY}
                            smoothVelocity={smoothVelocity}
                        />
                    </div>

                    {/* Layer 4: Cinematic Ambient Lighting */}
                    <motion.div style={{ opacity: phase1Opacity }} className="absolute inset-0 z-[8] pointer-events-none bg-blue-900/40 mix-blend-color"></motion.div>
                    <motion.div style={{ opacity: phase2Opacity }} className="absolute inset-0 z-[8] pointer-events-none bg-pagani-gold/20 mix-blend-color"></motion.div>
                    <motion.div style={{ opacity: phase3Opacity }} className="absolute inset-0 z-[8] pointer-events-none bg-gradient-to-t from-black via-transparent to-black"></motion.div>

                    {/* Grain Overlay for cinematic feel */}
                    <div className="absolute inset-0 z-50 pointer-events-none opacity-[0.03] bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')] mix-blend-overlay"></div>
                </div>
            </section>

            {/* F1 Telemetry Section (Phase 2) */}
            <div id="performance">
                <TelemetryVisualizer />
            </div>

            {/* Performance Story Section */}
            <PerformanceStory />

            <CinematicTransition />

            {/* Story Gallery Section (Phase 3) */}
            <div id="gallery">
                <StoryGallery />
            </div>

            <CinematicTransition />

            {/* Technical Specs Section (Phase 6) */}
            <div id="engineering">
                <TechnicalSpecs />
            </div>

            {/* Portfolio Footer Section (Phase 8) */}
            <FooterPortfolio />

        </main>
    );
}
