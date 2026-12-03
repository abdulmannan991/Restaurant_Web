"use client"

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { MotionConfig, motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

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

function CustomCursor() {
    const shouldReduceMotion = useReducedMotion();
    const isFinePointer = useSyncExternalStore(
        subscribeFinePointer,
        getFinePointerSnapshot,
        getServerSnapshot
    );
    const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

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
            const interactive = target?.closest('a, button, input, select, textarea, [role="button"]');
            setIsHoveringInteractive(Boolean(interactive));
        };

        window.addEventListener('mousemove', onMove, { passive: true });
        return () => window.removeEventListener('mousemove', onMove);
    }, [shouldReduceMotion, isFinePointer, cursorX, cursorY]);

    if (!isFinePointer || shouldReduceMotion) return null;

    return (
        <motion.div
            aria-hidden="true"
            style={{ x: springX, y: springY }}
            animate={{
                scale: isHoveringInteractive ? 1.85 : 1,
                borderColor: isHoveringInteractive ? 'rgba(229, 184, 91, 0.85)' : 'rgba(229, 184, 91, 0.4)',
                backgroundColor: isHoveringInteractive ? 'rgba(212, 155, 56, 0.12)' : 'transparent',
            }}
            transition={{ duration: 0.18 }}
            className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full border pointer-events-none z-[120] hidden md:block mix-blend-screen"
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
            <SmoothScrollManager />
            <div className="grain-overlay" aria-hidden="true" />
            <CustomCursor />
            {children}
        </MotionConfig>
    );
}
