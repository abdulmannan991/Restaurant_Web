"use client"

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import {
    MotionConfig,
    motion,
    useMotionValue,
    useScroll,
    useSpring,
    useReducedMotion,
} from 'motion/react';

function subscribeFinePointer(callback: () => void) {
    const mq = window.matchMedia('(pointer: fine)');
    mq.addEventListener('change', callback);
    return () => mq.removeEventListener('change', callback);
}

function getFinePointerSnapshot() {
    return window.matchMedia('(pointer: fine)').matches;
}

function getServerSnapshot() {
    return false;
}

function ScrollProgressBar() {
    const shouldReduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 300, damping: 32, restDelta: 0.001 });

    if (shouldReduceMotion) return null;

    return (
        <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#3F5A46] via-[#D9A441] to-[#B4521F] origin-left z-[90] pointer-events-none"
        />
    );
}

function CustomCursor() {
    const shouldReduceMotion = useReducedMotion();
    const isFinePointer = useSyncExternalStore(
        subscribeFinePointer,
        getFinePointerSnapshot,
        getServerSnapshot
    );
    const [cursorMode, setCursorMode] = useState<'default' | 'interactive' | 'view'>('default');

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);
    const springX = useSpring(cursorX, { stiffness: 500, damping: 32, mass: 0.5 });
    const springY = useSpring(cursorY, { stiffness: 500, damping: 32, mass: 0.5 });

    useEffect(() => {
        if (shouldReduceMotion || !isFinePointer) return;

        const onMove = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);

            const target = e.target as HTMLElement | null;
            if (target?.closest('[data-cursor="view"]')) {
                setCursorMode('view');
            } else if (target?.closest('a, button, input, select, textarea, [role="button"]')) {
                setCursorMode('interactive');
            } else {
                setCursorMode('default');
            }
        };

        window.addEventListener('mousemove', onMove, { passive: true });
        return () => window.removeEventListener('mousemove', onMove);
    }, [shouldReduceMotion, isFinePointer, cursorX, cursorY]);

    if (!isFinePointer || shouldReduceMotion) return null;

    if (cursorMode === 'view') {
        return (
            <motion.div
                aria-hidden="true"
                style={{ x: springX, y: springY }}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.16 }}
                className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 px-3.5 py-1.5 rounded-full bg-[#1E1A16] text-[#FBF7EF] font-mono text-[10px] uppercase tracking-[0.18em] font-semibold shadow-lg pointer-events-none z-[120] hidden md:flex items-center justify-center"
            >
                View
            </motion.div>
        );
    }

    return (
        <motion.div
            aria-hidden="true"
            style={{ x: springX, y: springY }}
            animate={{
                scale: cursorMode === 'interactive' ? 1.75 : 1,
                borderColor:
                    cursorMode === 'interactive'
                        ? 'rgba(180, 82, 31, 0.85)'
                        : 'rgba(30, 26, 22, 0.35)',
                backgroundColor:
                    cursorMode === 'interactive' ? 'rgba(180, 82, 31, 0.10)' : 'transparent',
            }}
            transition={{ duration: 0.16 }}
            className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border pointer-events-none z-[120] hidden md:block"
        />
    );
}

function SmoothScrollManager() {
    const shouldReduceMotion = useReducedMotion();
    const isFinePointer = useSyncExternalStore(
        subscribeFinePointer,
        getFinePointerSnapshot,
        getServerSnapshot
    );
    const pathname = usePathname();

    useEffect(() => {
        if (shouldReduceMotion || !isFinePointer || typeof window === 'undefined') return;

        const lenis = new Lenis({
            duration: 1.05,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });

        let rafId = 0;
        const raf = (time: number) => {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);

        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
        };
    }, [shouldReduceMotion, isFinePointer]);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

export default function ThemeMotionShell({ children }: { children: React.ReactNode }) {
    return (
        <MotionConfig reducedMotion="user">
            <ScrollProgressBar />
            <SmoothScrollManager />
            <div className="grain-overlay" aria-hidden="true" />
            <CustomCursor />
            {children}
        </MotionConfig>
    );
}
