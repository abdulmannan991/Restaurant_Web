"use client"

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { SculptedSageLeafIcon, SculptedFlameIcon, SculptedSparkleIcon, SculptedPlateIcon } from '@/components/ui/SculptedIcons';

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
        title: 'Smoked Obsidian & Candlelight',
        subtitle: 'Architecture tuned for unhurried conversation.',
        body: 'Warm acoustic timber, brushed brass, and low amber light frame every course without distraction—staging the plate as the centerpiece.',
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

export default function ScrollytellingStory() {
    const shouldReduceMotion = useReducedMotion();
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);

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
    }, [shouldReduceMotion]);

    const current = CHAPTERS[activeIndex];

    return (
        <section
            aria-label="Our Culinary Story"
            className="relative bg-obsidian-950 border-t border-[var(--border-subtle)]"
        >
            {/* Desktop Pinned Scrollytelling (lg+) */}
            <div ref={containerRef} className="hidden lg:flex min-h-screen items-center py-16 px-6">
                <div className="max-w-7xl mx-auto w-full grid grid-cols-12 gap-12 items-center">
                    {/* Left Column: Chapter Rail & Editorial Narrative */}
                    <div className="col-span-6 space-y-8">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] uppercase tracking-[0.24em] text-gold-400 font-semibold">
                                The Savory &amp; Sage Ritual
                            </span>
                            <a
                                href="#after-story"
                                className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-stone hover:text-gold-400 transition-colors"
                            >
                                <span>Skip story</span>
                                <ArrowDown size={13} />
                            </a>
                        </div>

                        {/* Chapter Selector Tabs (clickable for quick jump too) */}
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
                                                ? 'bg-obsidian-900 border-[var(--border-gold)] text-ivory shadow-[var(--shadow-glow)]'
                                                : 'bg-transparent border-[var(--border-subtle)] text-stone hover:text-ivory'
                                        }`}
                                    >
                                        <span className="font-mono text-[10px] text-gold-400 block mb-0.5">
                                            {chap.num}
                                        </span>
                                        <span className="text-xs font-semibold tracking-wide block truncate">
                                            {chap.tag}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Active Chapter Content */}
                        <div className="pt-2 space-y-5 min-h-[260px]">
                            <div className="flex items-center gap-4">
                                <span className="font-mono text-5xl font-bold text-stroke-gold leading-none">
                                    {current.num}
                                </span>
                                <div className="h-px flex-1 bg-gradient-to-r from-gold-500/40 to-transparent" />
                                <current.Icon size={34} />
                            </div>

                            <h2 className="font-display text-5xl xl:text-6xl font-semibold text-ivory leading-[1.02] tracking-tight">
                                {current.title}
                            </h2>
                            <p className="font-display italic text-xl text-gold-300/90">
                                {current.subtitle}
                            </p>
                            <p className="text-stone text-base leading-relaxed max-w-xl">
                                {current.body}
                            </p>

                            <div className="pt-2">
                                <Link
                                    href="/menu"
                                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-400 hover:text-gold-300 transition-colors"
                                >
                                    <span>Experience the Menu</span>
                                    <ArrowUpRight size={15} />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Synchronized Visual Stage */}
                    <div className="col-span-6 relative">
                        <div className="relative h-[520px] rounded-[var(--radius-lg)] overflow-hidden border border-[var(--border-gold)] shadow-[var(--shadow-card)] editorial-photo">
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
                                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/30 to-transparent" />
                                </div>
                            ))}

                            <div className="absolute bottom-6 left-6 right-6 z-10 flex items-end justify-between">
                                <div>
                                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold-400 block mb-1">
                                        Chapter {current.num} / 04
                                    </span>
                                    <p className="font-display text-2xl text-ivory font-semibold">
                                        {current.accent}
                                    </p>
                                </div>
                                <div className="flex gap-1.5">
                                    {CHAPTERS.map((c, idx) => (
                                        <span
                                            key={c.num}
                                            className={`h-1.5 rounded-full transition-all duration-300 ${
                                                idx === activeIndex ? 'w-8 bg-gold-400' : 'w-2 bg-stone/40'
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile & Tablet Clean Editorial Stack (< lg) */}
            <div className="lg:hidden py-16 px-4 sm:px-6 max-w-4xl mx-auto">
                <div className="mb-10">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-gold-400 font-semibold block mb-2">
                        The Savory &amp; Sage Ritual
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ivory tracking-tight">
                        From Dawn Harvest to <span className="italic text-gold-400">Your Table.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {CHAPTERS.map((chap) => (
                        <article
                            key={chap.num}
                            className="bg-obsidian-900 border border-[var(--border-subtle)] rounded-[var(--radius-md)] overflow-hidden"
                        >
                            <div className="relative h-48 editorial-photo">
                                <Image
                                    src={chap.img}
                                    alt={chap.title}
                                    fill
                                    sizes="(max-width: 640px) 100vw, 50vw"
                                    className="object-cover"
                                />
                                <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-obsidian-950/80 border border-[var(--border-gold)] font-mono text-[11px] text-gold-400">
                                    {chap.num} • {chap.tag}
                                </span>
                            </div>
                            <div className="p-5 space-y-2">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-display text-xl font-semibold text-ivory">
                                        {chap.title}
                                    </h3>
                                    <chap.Icon size={24} />
                                </div>
                                <p className="text-stone text-sm leading-relaxed">{chap.body}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            <div id="after-story" />
        </section>
    );
}
