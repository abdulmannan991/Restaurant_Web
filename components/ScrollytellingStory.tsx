"use client"

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import {
    SculptedSageLeafIcon,
    SculptedFlameIcon,
    SculptedSparkleIcon,
    SculptedPlateIcon,
} from '@/components/ui/SculptedIcons';

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
    {
        num: '01',
        tag: 'Ingredients',
        title: 'Foraged at Dawn',
        subtitle: 'Wild mountain sage, heirloom produce, and cold-pressed single-estate oils.',
        body: 'Every morning begins before service with local growers and coastal fishmongers. Only ingredients at peak ripeness cross our pass.',
        img: 'https://images.unsplash.com/photo-1495195134817-aeb325a55b65?auto=format&fit=crop&q=80&w=1200',
        Icon: SculptedSageLeafIcon,
        accent: 'Sage & Heirloom Harvest',
    },
    {
        num: '02',
        tag: 'Chefs',
        title: 'Precision & Fire',
        subtitle: 'Classical French technique tempered over glowing oak embers.',
        body: 'Executive Chef Alexandre Dubois leads a brigade devoted to reductions simmered for twenty-four hours and sauces balanced drop by drop.',
        img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=1200',
        Icon: SculptedFlameIcon,
        accent: 'Michelin Brigade Craft',
    },
    {
        num: '03',
        tag: 'Ambiance',
        title: 'Warm Garden & Candlelight',
        subtitle: 'Architecture tuned for unhurried conversation.',
        body: 'Warm acoustic timber, brushed champagne brass, and low amber light frame every course without distraction—staging the plate as the centerpiece.',
        img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200',
        Icon: SculptedSparkleIcon,
        accent: 'Intimate Dining Room',
    },
    {
        num: '04',
        tag: 'Table',
        title: 'Served in Ceremony',
        subtitle: 'Dine-in tasting rituals, cellar pairings, or curated delivery.',
        body: 'Whether seated in our dining room or enjoying Savory & Sage at home, each dish arrives with the exact temperature and finish intended.',
        img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1200',
        Icon: SculptedPlateIcon,
        accent: 'Course After Course',
    },
];

/**
 * Dark Feature Section #1: Deep Sage (#1E2B22) Pinned Scrollytelling
 */
export default function ScrollytellingStory({
    onProgressChange,
}: {
    onProgressChange?: (p: number) => void;
}) {
    const shouldReduceMotion = useReducedMotion();
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (shouldReduceMotion || typeof window === 'undefined') return;
        const container = containerRef.current;
        if (!container) return;

        const mm = gsap.matchMedia();
        mm.add('(min-width: 1024px)', () => {
            const trigger = ScrollTrigger.create({
                trigger: container,
                start: 'top top',
                end: '+=240%',
                pin: true,
                scrub: 0.4,
                onUpdate: (self) => {
                    setProgress(self.progress);
                    onProgressChange?.(self.progress);
                    const idx = Math.min(
                        CHAPTERS.length - 1,
                        Math.floor(self.progress * CHAPTERS.length)
                    );
                    setActiveIndex(idx);
                },
            });

            return () => {
                trigger.kill();
            };
        });

        return () => mm.revert();
    }, [shouldReduceMotion, onProgressChange]);

    const current = CHAPTERS[activeIndex];

    return (
        <section
            aria-label="Our Culinary Story"
            className="relative bg-[#1E2B22] text-[#FBF7EF] border-y border-[rgba(251,247,239,0.10)]"
        >
            {/* Desktop Pinned Scrollytelling (lg+) */}
            <div ref={containerRef} className="hidden lg:flex min-h-screen items-center py-16 px-6">
                <div className="max-w-7xl mx-auto w-full grid grid-cols-12 gap-12 items-center">
                    <div className="col-span-6 space-y-8">
                        <div className="flex items-center justify-between">
                            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#E8C27A] font-semibold">
                                04 • The Savory &amp; Sage Ritual
                            </span>
                            <a
                                href="#after-story"
                                className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#C5D1C7] hover:text-[#E8C27A] transition-colors"
                            >
                                <span>Skip story</span>
                                <ArrowDown size={13} />
                            </a>
                        </div>

                        {/* Progress Track */}
                        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-[#E8C27A] transition-all duration-150"
                                style={{ width: `${Math.max(8, ((activeIndex + 1) / CHAPTERS.length) * 100)}%` }}
                            />
                        </div>

                        <div className="grid grid-cols-4 gap-2">
                            {CHAPTERS.map((chap, idx) => {
                                const isActive = idx === activeIndex;
                                return (
                                    <button
                                        key={chap.num}
                                        type="button"
                                        onClick={() => setActiveIndex(idx)}
                                        className={`text-left p-3 rounded-xl border transition-all duration-300 cursor-pointer ${
                                            isActive
                                                ? 'bg-[#28392D] border-[#E8C27A]/60 text-[#FBF7EF] shadow-lg'
                                                : 'bg-transparent border-white/10 text-[#B4C3B7] hover:text-[#FBF7EF]'
                                        }`}
                                    >
                                        <span className="font-mono text-[10px] text-[#E8C27A] block mb-0.5">
                                            {chap.num}
                                        </span>
                                        <span className="text-xs font-semibold tracking-wide block truncate">
                                            {chap.tag}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="pt-2 space-y-5 min-h-[260px]">
                            <div className="flex items-center gap-4">
                                <span className="font-mono text-5xl font-bold text-stroke-gold leading-none">
                                    {current.num}
                                </span>
                                <div className="h-px flex-1 bg-gradient-to-r from-[#E8C27A]/45 to-transparent" />
                                <div
                                    style={{ transform: `rotate(${Math.round(progress * 180)}deg)` }}
                                    className="transition-transform duration-150"
                                >
                                    <current.Icon size={34} />
                                </div>
                            </div>

                            <h2 className="font-display text-5xl xl:text-6xl font-semibold text-[#FBF7EF] leading-[1.02] tracking-tight">
                                {current.title}
                            </h2>
                            <p className="font-display italic text-xl text-[#E8C27A]">
                                {current.subtitle}
                            </p>
                            <p className="text-[#D2DDD4] text-base leading-relaxed max-w-xl">
                                {current.body}
                            </p>

                            <div className="pt-2">
                                <Link
                                    href="/menu"
                                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E8C27A] hover:text-[#F8E7BF] transition-colors"
                                >
                                    <span>Experience the Menu</span>
                                    <ArrowUpRight size={15} />
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-span-6 relative">
                        <div className="relative h-[520px] rounded-[var(--radius-lg)] overflow-hidden border border-[#E8C27A]/30 shadow-2xl">
                            {CHAPTERS.map((chap, idx) => (
                                <div
                                    key={chap.num}
                                    className={`absolute inset-0 transition-all duration-700 ease-[var(--ease-out-expo)] ${
                                        idx === activeIndex
                                            ? 'opacity-100 scale-100'
                                            : 'opacity-0 scale-105 pointer-events-none'
                                    }`}
                                >
                                    <Image
                                        src={chap.img}
                                        alt={chap.title}
                                        fill
                                        sizes="50vw"
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E2B22] via-[#1E2B22]/25 to-transparent" />
                                </div>
                            ))}

                            <div className="absolute bottom-6 left-6 right-6 z-10 flex items-end justify-between">
                                <div>
                                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E8C27A] block mb-1">
                                        Chapter {current.num} / 04
                                    </span>
                                    <p className="font-display text-2xl text-[#FBF7EF] font-semibold">
                                        {current.accent}
                                    </p>
                                </div>
                                <div className="flex gap-1.5">
                                    {CHAPTERS.map((c, idx) => (
                                        <span
                                            key={c.num}
                                            className={`h-1.5 rounded-full transition-all duration-300 ${
                                                idx === activeIndex ? 'w-8 bg-[#E8C27A]' : 'w-2 bg-white/30'
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile & Tablet Stack (< lg) */}
            <div className="lg:hidden py-16 px-4 sm:px-6 max-w-4xl mx-auto">
                <div className="mb-10">
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E8C27A] font-semibold block mb-2">
                        04 • The Savory &amp; Sage Ritual
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FBF7EF] tracking-tight">
                        From Dawn Harvest to <span className="italic text-[#E8C27A]">Your Table.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {CHAPTERS.map((chap) => (
                        <article
                            key={chap.num}
                            className="bg-[#26362B] border border-white/10 rounded-[var(--radius-md)] overflow-hidden"
                        >
                            <div className="relative h-48">
                                <Image
                                    src={chap.img}
                                    alt={chap.title}
                                    fill
                                    sizes="(max-width: 640px) 100vw, 50vw"
                                    className="object-cover"
                                />
                                <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-[#1E2B22]/90 border border-[#E8C27A]/40 font-mono text-[11px] text-[#E8C27A]">
                                    {chap.num} • {chap.tag}
                                </span>
                            </div>
                            <div className="p-5 space-y-2">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-display text-xl font-semibold text-[#FBF7EF]">
                                        {chap.title}
                                    </h3>
                                    <chap.Icon size={24} />
                                </div>
                                <p className="text-[#D2DDD4] text-sm leading-relaxed">{chap.body}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            <div id="after-story" />
        </section>
    );
}
