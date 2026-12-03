"use client"

import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion, useScroll, useMotionValueEvent, useReducedMotion, useInView } from 'motion/react';
import CulinaryHeroScene from '@/components/three/CulinaryHeroScene';
import ScrollytellingStory from '@/components/ScrollytellingStory';
import SignatureDishesSection from '@/components/home/SignatureDishesSection';
import ThreeWaysSection from '@/components/home/ThreeWaysSection';
import ChefsSection from '@/components/home/ChefsSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import GallerySection from '@/components/home/GallerySection';
import { HeroCTAPair, ArchitecturalCTABand } from '@/components/ui/CTASections';
import {
    SculptedClocheIcon,
    SculptedSageLeafIcon,
    SculptedSparkleIcon,
    SculptedFlameIcon,
} from '@/components/ui/SculptedIcons';
import { EASE_EXPO } from '@/components/ui/MotionPrimitives';
import React from 'react';

const PHILOSOPHY_MARQUEE = [
    'Farm to Table',
    'Seasonal Harvest',
    'Hand-Crafted',
    'Wild Mountain Sage',
    'Woodfire Hearth',
    'Three Michelin Stars',
    'Cellar Pairings',
];

function AnimatedStatValue({
    target,
    suffix = '',
    decimals = 0,
    padTwo = false,
}: {
    target: number;
    suffix?: string;
    decimals?: number;
    padTwo?: boolean;
}) {
    const ref = React.useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: '-40px' });
    const shouldReduceMotion = useReducedMotion();
    const [display, setDisplay] = useState(target);

    useEffect(() => {
        if (!inView || shouldReduceMotion) return;
        let start: number | null = null;
        let rafId = 0;
        const duration = 900;

        const tick = (now: number) => {
            if (start === null) start = now;
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(target * eased);
            if (p < 1) rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
    }, [inView, shouldReduceMotion, target]);

    const formatted =
        decimals > 0
            ? display.toFixed(decimals)
            : padTwo
            ? String(Math.round(display)).padStart(2, '0')
            : String(Math.round(display));

    return (
        <span ref={ref} className="font-mono tabular-nums">
            {formatted}
            {suffix}
        </span>
    );
}

const STATS = [
    { Icon: SculptedSparkleIcon, label: 'Michelin Stars', target: 3, suffix: '', decimals: 0, padTwo: true },
    { Icon: SculptedClocheIcon, label: 'Happy Customers', target: 10, suffix: 'K+', decimals: 0, padTwo: false },
    { Icon: SculptedFlameIcon, label: 'Years Experience', target: 25, suffix: '+', decimals: 0, padTwo: false },
    { Icon: SculptedSageLeafIcon, label: 'Average Rating', target: 4.9, suffix: '', decimals: 1, padTwo: false },
];

const HEADLINE_WORDS_LINE1 = ['FINE', 'DINING'];
const HEADLINE_WORDS_LINE2 = ['REDEFINED.'];

export default function Hero() {
    const shouldReduceMotion = useReducedMotion();
    const { scrollY } = useScroll();
    const [heroProgress, setHeroProgress] = useState(0);
    const [storyProgress, setStoryProgress] = useState(0);

    useMotionValueEvent(scrollY, 'change', (latest) => {
        const p = Math.min(1, Math.max(0, latest / 650));
        setHeroProgress(p);
    });

    return (
        <>
            {/* 01. HERO: Concept A 60/40 Split + Concept B Oversized Word-by-Word Reveal + 3D */}
            <section className="relative min-h-[100svh] pt-24 pb-12 lg:pt-28 lg:pb-16 flex items-center overflow-hidden bg-[#FBF7EF]">
                {/* Soft Warm Ivory Garden Ambient Glow */}
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-[#F3D9CF]/55 blur-[120px]" />
                    <div className="absolute bottom-0 right-0 w-[520px] h-[520px] rounded-full bg-[#E4ECE3]/75 blur-[130px]" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
                        {/* LEFT 60%: Text + CTAs Above the Fold */}
                        <div className="lg:col-span-7 relative z-20">
                            <motion.div
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.55, ease: EASE_EXPO }}
                                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[rgba(30,26,22,0.12)] text-[#3F5A46] text-[11px] font-semibold uppercase tracking-[0.2em] mb-5 sm:mb-7 shadow-sm"
                            >
                                <SculptedSparkleIcon size={14} />
                                <span>01 • Est. 1999 • Three Michelin Stars</span>
                            </motion.div>

                            {/* Word-by-word Headline with Layered Outline Depth */}
                            <div className="relative mb-5 sm:mb-7">
                                <div
                                    aria-hidden="true"
                                    className="hidden lg:block absolute -top-2.5 left-2.5 font-display font-extrabold leading-[0.88] tracking-[-0.03em] lg:text-[clamp(3.5rem,6.4vw,7.4rem)] xl:text-[clamp(4.4rem,7.2vw,8.75rem)] lg:whitespace-nowrap text-stroke-ink select-none pointer-events-none"
                                >
                                    FINE DINING
                                    <br />
                                    <span className="italic">REDEFINED.</span>
                                </div>

                                <h1 className="relative font-display font-extrabold leading-[0.88] tracking-[-0.03em] text-[clamp(2.5rem,8vw,4.5rem)] lg:text-[clamp(3.5rem,6.4vw,7.4rem)] xl:text-[clamp(4.4rem,7.2vw,8.75rem)] lg:whitespace-nowrap text-[#1E1A16]">
                                    <span className="block">
                                        {HEADLINE_WORDS_LINE1.map((word, idx) => (
                                            <motion.span
                                                key={word}
                                                initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.65, delay: idx * 0.09, ease: EASE_EXPO }}
                                                className="inline-block mr-[0.22em]"
                                            >
                                                {word}
                                            </motion.span>
                                        ))}
                                    </span>
                                    <span className="block italic text-[#B4521F]">
                                        {HEADLINE_WORDS_LINE2.map((word, idx) => (
                                            <motion.span
                                                key={word}
                                                initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.7, delay: 0.2 + idx * 0.08, ease: EASE_EXPO }}
                                                className="inline-block"
                                            >
                                                {word}
                                            </motion.span>
                                        ))}
                                    </span>
                                </h1>
                            </div>

                            <motion.p
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.65, delay: 0.28, ease: EASE_EXPO }}
                                className="text-[#6B6358] text-base sm:text-lg max-w-lg leading-relaxed mb-6 sm:mb-8"
                            >
                                Experience a sensory choreography of hearth-seared classics, wild-foraged sage, and cellar vintages—crafted for the modern table.
                            </motion.p>

                            <motion.div
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.65, delay: 0.36, ease: EASE_EXPO }}
                                className="mb-6 sm:mb-8"
                            >
                                <HeroCTAPair />
                            </motion.div>

                            {/* Scroll Cue */}
                            <motion.a
                                href="#home-stats"
                                initial={shouldReduceMotion ? false : { opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.55, duration: 0.5 }}
                                className="hidden lg:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B6358] hover:text-[#B4521F] transition-colors"
                            >
                                <ArrowDown size={14} className="animate-bounce" />
                                <span>Scroll to explore</span>
                            </motion.a>
                        </div>

                        {/* RIGHT 40%: Transparent 3D Centerpiece over Warm Radial Glow */}
                        <motion.div
                            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.75, delay: 0.15, ease: EASE_EXPO }}
                            className="lg:col-span-5 h-[280px] sm:h-[380px] lg:h-[540px] w-full"
                        >
                            <CulinaryHeroScene scrollProgress={Math.min(1, heroProgress + storyProgress * 0.35)} />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ANIMATED COUNT-UP STATS BAR */}
            <section id="home-stats" className="bg-[#FBF7EF] border-t border-[rgba(30,26,22,0.08)] py-12 sm:py-16 px-4 sm:px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
                    {STATS.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.55, delay: i * 0.08, ease: EASE_EXPO }}
                            className="bg-[#FFFFFF] border border-[rgba(30,26,22,0.10)] rounded-[var(--radius-md)] p-5 sm:p-7 shadow-[var(--shadow-card)] flex flex-col justify-between"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <span className="font-mono text-[11px] text-[#6B6358] uppercase tracking-[0.18em]">
                                    0{i + 1}
                                </span>
                                <stat.Icon size={26} />
                            </div>
                            <div>
                                <div className="text-3xl sm:text-4xl font-bold text-[#1E1A16] tracking-tight mb-1">
                                    <AnimatedStatValue
                                        target={stat.target}
                                        suffix={stat.suffix}
                                        decimals={stat.decimals}
                                        padTwo={stat.padTwo}
                                    />
                                </div>
                                <div className="text-[#6B6358] text-xs font-semibold uppercase tracking-[0.14em]">
                                    {stat.label}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* 02. MARQUEE STRIP (Pauses on Hover) */}
            <section aria-label="Culinary Philosophy" className="border-y border-[rgba(30,26,22,0.10)] bg-[#F4EEDF] py-4 overflow-hidden select-none marquee-pause">
                <div className="flex w-max animate-marquee">
                    {[...PHILOSOPHY_MARQUEE, ...PHILOSOPHY_MARQUEE].map((kw, idx) => (
                        <div key={idx} className="flex items-center gap-6 px-6">
                            <span className="font-display italic text-lg sm:text-xl text-[#1E1A16] whitespace-nowrap">
                                {kw}
                            </span>
                            <span className="text-[#B4521F] text-xs" aria-hidden="true">✦</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* 03. SIGNATURE DISHES CAROUSEL (Read-only first 6 from MenuContext) */}
            <SignatureDishesSection />

            {/* 04. DARK PINNED SCROLLYTELLING (Deep Sage #1E2B22) */}
            <ScrollytellingStory onProgressChange={setStoryProgress} />

            {/* 05. THREE WAYS TO ENJOY */}
            <ThreeWaysSection />

            {/* 06. MEET THE CHEFS */}
            <ChefsSection />

            {/* 07. TESTIMONIALS (Two Opposing Rows) */}
            <TestimonialsSection />

            {/* 08. MASONRY GALLERY WITH LIGHTBOX */}
            <GallerySection />

            {/* 09. RESERVATION CTA BAND */}
            <ArchitecturalCTABand />
        </>
    );
}
