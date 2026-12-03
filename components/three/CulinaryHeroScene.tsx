"use client"

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useReducedMotion } from 'motion/react';
import { SculptedClocheIcon } from '@/components/ui/SculptedIcons';

const CulinaryHeroCanvas = dynamic(
    () => import('@/components/three/CulinaryHeroCanvas'),
    { ssr: false }
);

function subscribeViewport(cb: () => void) {
    window.addEventListener('resize', cb);
    return () => window.removeEventListener('resize', cb);
}

function getDeviceProfile(): string {
    if (typeof window === 'undefined') return 'desktop:true';
    const isSmall = window.innerWidth < 768;
    const cores =
        typeof navigator !== 'undefined' && navigator.hardwareConcurrency
            ? navigator.hardwareConcurrency
            : 8;
    const lowEnd = isSmall || cores <= 4;
    let hasWebgl = true;
    try {
        const canvas = document.createElement('canvas');
        hasWebgl = Boolean(
            window.WebGLRenderingContext &&
                (canvas.getContext('webgl2') || canvas.getContext('webgl'))
        );
    } catch {
        hasWebgl = false;
    }
    return `${lowEnd ? 'lite' : 'full'}:${hasWebgl}`;
}

function getServerProfile(): string {
    return 'pending:false';
}

export function CulinaryPoster({ subtleNote }: { subtleNote?: string }) {
    return (
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-[var(--radius-lg)] border border-[rgba(30,26,22,0.10)] bg-[radial-gradient(circle_at_50%_45%,#FFFFFF_0%,#FBF7EF_58%,#F3E6D3_100%)] shadow-[0_24px_60px_-24px_rgba(30,26,22,0.16)]">
            <Image
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200"
                alt="Savory and Sage signature plating"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover opacity-22 mix-blend-multiply scale-105"
            />
            <div className="relative z-10 flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-[#FFFFFF]/90 border border-[rgba(217,164,65,0.45)] flex items-center justify-center mb-4 shadow-[0_14px_32px_-12px_rgba(180,82,31,0.22)]">
                    <SculptedClocheIcon size={36} />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B4521F] font-semibold">
                    {subtleNote || 'Signature Tasting Course'}
                </span>
            </div>
        </div>
    );
}

export default function CulinaryHeroScene({ scrollProgress = 0 }: { scrollProgress?: number }) {
    const shouldReduceMotion = useReducedMotion();
    const profileStr = useSyncExternalStore(subscribeViewport, getDeviceProfile, getServerProfile);

    const [profileMode, webglCapableStr] = profileStr.split(':');
    const isPending = profileMode === 'pending';
    const isLite = profileMode === 'lite';
    const webglCapable = webglCapableStr === 'true';

    const [fallbackTriggered, setFallbackTriggered] = useState(false);
    const [inViewport, setInViewport] = useState(true);
    const [tabVisible, setTabVisible] = useState(true);

    // Refs driven into useFrame with zero React re-renders per frame
    const containerRef = useRef<HTMLDivElement>(null);
    const pointerRef = useRef({ x: 0, y: 0 });
    const hoveredRef = useRef(false);
    const scrollProgressRef = useRef(scrollProgress);

    useEffect(() => {
        scrollProgressRef.current = scrollProgress;
    }, [scrollProgress]);

    useEffect(() => {
        const el = containerRef.current;
        if (!el || typeof IntersectionObserver === 'undefined') return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setInViewport(entry.isIntersecting);
            },
            { threshold: 0.05 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (typeof document === 'undefined') return;
        const onVisChange = () => {
            setTabVisible(document.visibilityState !== 'hidden');
        };
        document.addEventListener('visibilitychange', onVisChange);
        return () => document.removeEventListener('visibilitychange', onVisChange);
    }, []);

    const showPosterOnly = Boolean(shouldReduceMotion) || !webglCapable || fallbackTriggered;
    const isActive = inViewport && tabVisible && !showPosterOnly;

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (showPosterOnly) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        pointerRef.current.x = nx;
        pointerRef.current.y = ny;
    };

    return (
        <div
            ref={containerRef}
            onPointerMove={handlePointerMove}
            onPointerEnter={() => {
                hoveredRef.current = true;
            }}
            onPointerLeave={() => {
                hoveredRef.current = false;
                pointerRef.current.x = 0;
                pointerRef.current.y = 0;
            }}
            className="relative w-full h-full select-none overflow-hidden rounded-[var(--radius-lg)]"
        >
            {/* Soft Warm Ivory Garden Radial Glow Backdrop (never a black box) */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,#FFFFFF_0%,#FBF7EF_48%,#F4EEDF_82%,#EFE3CC_100%)] pointer-events-none"
            />
            <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(217,164,65,0.16)_0%,rgba(111,139,116,0.08)_50%,transparent_75%)] blur-2xl pointer-events-none"
            />

            {/* Subtle Botanical / Gold Hairline Ring */}
            <div
                aria-hidden="true"
                className="absolute inset-4 sm:inset-8 rounded-full border border-[rgba(217,164,65,0.28)] pointer-events-none"
            />

            {isPending ? (
                <CulinaryPoster />
            ) : showPosterOnly ? (
                <CulinaryPoster
                    subtleNote={
                        shouldReduceMotion
                            ? 'Calm View • Signature Course'
                            : 'Signature Tasting Course'
                    }
                />
            ) : (
                <div className="relative w-full h-full">
                    <CulinaryHeroCanvas
                        lite={isLite}
                        active={isActive}
                        pointerRef={pointerRef}
                        scrollProgressRef={scrollProgressRef}
                        hoveredRef={hoveredRef}
                        onLowFps={() => setFallbackTriggered(true)}
                        onContextLost={() => setFallbackTriggered(true)}
                    />
                    {/* Editorial Pill Tag */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF]/85 backdrop-blur-md border border-[rgba(30,26,22,0.10)] shadow-sm flex items-center gap-2 pointer-events-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B4521F] animate-pulse" />
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B6358] whitespace-nowrap">
                            {isLite ? 'Interactive 3D • Lite' : 'Move Cursor to Inspect'}
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
}
