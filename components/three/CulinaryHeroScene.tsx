"use client"

import React, { useState, useSyncExternalStore } from 'react';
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
    const cores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency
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
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-gold)] bg-gradient-to-br from-obsidian-900 via-[#171411] to-sage-900/50">
            <Image
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200"
                alt="Savory and Sage signature plating"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover opacity-55 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/35 to-transparent" />
            <div className="relative z-10 flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-obsidian-950/80 border border-[var(--border-gold)] flex items-center justify-center mb-4 shadow-[var(--shadow-glow)]">
                    <SculptedClocheIcon size={36} />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold-400">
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
    const [hovered, setHovered] = useState(false);
    const [pointer, setPointer] = useState({ x: 0, y: 0 });

    const showPosterOnly = Boolean(shouldReduceMotion) || !webglCapable || fallbackTriggered;

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (showPosterOnly) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        setPointer({ x: nx, y: ny });
    };

    return (
        <div
            onPointerMove={handlePointerMove}
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => {
                setHovered(false);
                setPointer({ x: 0, y: 0 });
            }}
            className="relative w-full h-full select-none"
        >
            {/* Ambient Radial Aura behind the 3D Plate */}
            <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full bg-gradient-to-tr from-gold-500/18 via-sage-500/10 to-transparent blur-3xl pointer-events-none"
            />

            {/* Ring Frame */}
            <div
                aria-hidden="true"
                className="absolute inset-3 sm:inset-6 rounded-full border border-[var(--border-gold)]/50 pointer-events-none"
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
                        pointer={pointer}
                        scrollProgress={scrollProgress}
                        hovered={hovered}
                        onLowFps={() => setFallbackTriggered(true)}
                        onContextLost={() => setFallbackTriggered(true)}
                    />
                    {/* Corner editorial tag */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-obsidian-900/85 backdrop-blur-md border border-[var(--border-gold)] flex items-center gap-2 pointer-events-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone whitespace-nowrap">
                            {isLite ? 'Interactive 3D • Lite' : 'Move Cursor to Inspect'}
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
}
