'use client';

import { useEffect, useRef } from 'react';
import { MotionValue } from 'framer-motion';

interface ZondaScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames?: number;
    imageFolderPath?: string;
}

export default function ZondaScrollCanvas({
    scrollYProgress,
    totalFrames = 240,
    imageFolderPath = '/PaganiFrames'
}: ZondaScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const currentFrameRef = useRef(0);
    const rafRef = useRef<number | null>(null);

    useEffect(() => {
        // 1. Preload all images
        const preloadImages = () => {
            for (let i = 1; i <= totalFrames; i++) {
                const img = new Image();
                img.src = `${imageFolderPath}/frame (${i}).jpg`;
                imagesRef.current.push(img);
            }
        };
        preloadImages();

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // 2. Setup high DPR canvas
        const setupCanvas = () => {
            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.parentElement?.getBoundingClientRect();

            if (rect) {
                // Only update canvas dimensions if they've changed
                if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
                    canvas.width = rect.width * dpr;
                    canvas.height = rect.height * dpr;

                    ctx.scale(dpr, dpr);
                    canvas.style.width = `${rect.width}px`;
                    canvas.style.height = `${rect.height}px`;
                    renderFrame(currentFrameRef.current);
                }
            }
        };

        window.addEventListener('resize', setupCanvas);
        setupCanvas();

        // 3. Render logic (object-fit: contain simulation)
        function renderFrame(index: number) {
            if (!ctx || !canvas) return;

            // Ensure index is within bounds
            const safeIndex = Math.max(0, Math.min(totalFrames - 1, index));
            const img = imagesRef.current[safeIndex];

            if (!img) return;

            const draw = () => {
                const rect = canvas.parentElement?.getBoundingClientRect();
                if (!rect) return;

                ctx.clearRect(0, 0, rect.width, rect.height);

                const hRatio = rect.width / img.width;
                const vRatio = rect.height / img.height;
                const ratio = Math.min(hRatio, vRatio);

                const centerShift_x = (rect.width - img.width * ratio) / 2;
                const centerShift_y = (rect.height - img.height * ratio) / 2;

                ctx.drawImage(
                    img,
                    0, 0, img.width, img.height,
                    centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
                );
            };

            if (img.complete && img.naturalHeight !== 0) {
                draw();
            } else {
                img.onload = draw;
            }
        }

        // Initial render attempt once the first image might be ready
        const initialRenderTimer = setTimeout(() => {
            setupCanvas();
            renderFrame(0);
        }, 100);


        // 4. Subscribe to motion value
        const unsubscribe = scrollYProgress.on('change', (progress) => {
            const targetFrame = Math.min(
                totalFrames - 1,
                Math.max(0, Math.floor(progress * totalFrames))
            );

            if (targetFrame !== currentFrameRef.current) {
                currentFrameRef.current = targetFrame;
                if (rafRef.current) cancelAnimationFrame(rafRef.current);
                rafRef.current = requestAnimationFrame(() => {
                    renderFrame(targetFrame);
                });
            }
        });

        return () => {
            unsubscribe();
            window.removeEventListener('resize', setupCanvas);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            clearTimeout(initialRenderTimer);
        };
    }, [scrollYProgress, totalFrames, imageFolderPath]);

    return (
        <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-pagani-black z-0 pointer-events-none">
            <canvas ref={canvasRef} className="block w-full h-full" />
        </div>
    );
}
