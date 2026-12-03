"use client"

import { useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useMotionValueEvent, useReducedMotion } from 'motion/react';
import CulinaryHeroScene from '@/components/three/CulinaryHeroScene';
import ScrollytellingStory from '@/components/ScrollytellingStory';
import { HeroCTAPair, ArchitecturalCTABand } from '@/components/ui/CTASections';
import {
    SculptedClocheIcon,
    SculptedSageLeafIcon,
    SculptedSparkleIcon,
    SculptedFlameIcon,
} from '@/components/ui/SculptedIcons';
import { EASE_EXPO } from '@/components/ui/MotionPrimitives';

const STATS = [
    { Icon: SculptedSparkleIcon, label: 'Michelin Stars', value: '03' },
    { Icon: SculptedClocheIcon, label: 'Happy Guests', value: '10K+' },
    { Icon: SculptedFlameIcon, label: 'Years Experience', value: '25+' },
    { Icon: SculptedSageLeafIcon, label: 'Guest Rating', value: '4.9' },
];

const PILLARS = [
    {
        num: '01',
        title: 'Premium Ingredients',
        desc: 'Sourced daily from heritage farms, coastal fisheries, and wild sage fields.',
        img: 'https://images.unsplash.com/photo-1495195134817-aeb325a55b65?auto=format&fit=crop&q=80&w=800',
    },
    {
        num: '02',
        title: 'Expert Chefs',
        desc: 'Trained in Michelin-starred kitchens across Paris, Kyoto, and New York.',
        img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800',
    },
    {
        num: '03',
        title: 'Elegant Ambiance',
        desc: 'Smoked obsidian interiors tuned for unhurried dining and private celebrations.',
        img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
    },
];

export default function Hero() {
    const shouldReduceMotion = useReducedMotion();
    const { scrollY } = useScroll();
    const [heroProgress, setHeroProgress] = useState(0);

    useMotionValueEvent(scrollY, 'change', (latest) => {
        const p = Math.min(1, Math.max(0, latest / 650));
        setHeroProgress(p);
    });

    return (
        <>
            {/* HERO SECTION: Concept A 60/40 Split + Concept B Oversized Layered Headline */}
            <section className="relative min-h-[100svh] pt-24 pb-12 lg:pt-28 lg:pb-16 flex items-center overflow-hidden bg-obsidian-950">
                {/* Ambient Atmospheric Backdrop */}
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-gold-500/8 blur-[120px]" />
                    <div className="absolute bottom-0 right-0 w-[520px] h-[520px] rounded-full bg-sage-700/12 blur-[130px]" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
                        {/* LEFT 60% (7 cols on lg): Text & CTA First on Mobile */}
                        <div className="lg:col-span-7 relative z-20">
                            <motion.div
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, ease: EASE_EXPO }}
                                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-obsidian-900/90 border border-[var(--border-gold)] text-gold-400 text-[11px] font-semibold uppercase tracking-[0.2em] mb-5 sm:mb-7"
                            >
                                <SculptedSparkleIcon size={14} />
                                <span>Est. 1999 • Three Michelin Stars</span>
                            </motion.div>

                            {/* Oversized Headline with Desktop Layered Outline + Solid Fill Depth */}
                            <div className="relative mb-5 sm:mb-7">
                                {/* Ghost Outline Layer behind for spatial depth (desktop) */}
                                <div
                                    aria-hidden="true"
                                    className="hidden lg:block absolute -top-2.5 left-2.5 font-display font-extrabold leading-[0.88] tracking-[-0.03em] lg:text-[clamp(3.5rem,6.4vw,7.4rem)] xl:text-[clamp(4.4rem,7.2vw,8.75rem)] lg:whitespace-nowrap text-stroke-ivory select-none pointer-events-none"
                                >
                                    FINE DINING
                                    <br />
                                    <span className="italic">REDEFINED.</span>
                                </div>

                                <motion.h1
                                    initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.72, delay: 0.08, ease: EASE_EXPO }}
                                    className="relative font-display font-extrabold leading-[0.88] tracking-[-0.03em] text-[clamp(2.5rem,8vw,4.5rem)] lg:text-[clamp(3.5rem,6.4vw,7.4rem)] xl:text-[clamp(4.4rem,7.2vw,8.75rem)] lg:whitespace-nowrap text-ivory"
                                >
                                    <span className="block">FINE DINING</span>
                                    <span className="block italic text-gold-400">REDEFINED.</span>
                                </motion.h1>
                            </div>

                            <motion.p
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, delay: 0.18, ease: EASE_EXPO }}
                                className="text-stone text-base sm:text-lg max-w-lg leading-relaxed mb-6 sm:mb-9"
                            >
                                A sensory choreography of hearth-seared classics, wild-foraged sage, and cellar vintages—staged for the modern table.
                            </motion.p>

                            {/* CTA Pair kept above the fold on both mobile (390) & desktop (1440) */}
                            <motion.div
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, delay: 0.28, ease: EASE_EXPO }}
                            >
                                <HeroCTAPair />
                            </motion.div>
                        </div>

                        {/* RIGHT 40% (5 cols on lg): Interactive 3D Centerpiece */}
                        <motion.div
                            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.15, ease: EASE_EXPO }}
                            className="lg:col-span-5 h-[260px] sm:h-[360px] lg:h-[540px] w-full"
                        >
                            <CulinaryHeroScene scrollProgress={heroProgress} />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* EDITORIAL STATS STRIP */}
            <section className="bg-obsidian-950 border-t border-[var(--border-subtle)] py-14 sm:py-20 px-4 sm:px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                    {STATS.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.55, delay: i * 0.08, ease: EASE_EXPO }}
                            className="relative bg-obsidian-900/70 border border-[var(--border-subtle)] rounded-[var(--radius-md)] p-6 sm:p-7 flex flex-col justify-between"
                        >
                            <div className="flex items-center justify-between mb-5">
                                <span className="font-mono text-[11px] text-stone uppercase tracking-[0.18em]">
                                    0{i + 1}
                                </span>
                                <stat.Icon size={28} />
                            </div>
                            <div>
                                <div className="font-mono text-3xl sm:text-4xl font-bold text-ivory tracking-tight mb-1">
                                    {stat.value}
                                </div>
                                <div className="text-stone text-xs font-semibold uppercase tracking-[0.16em]">
                                    {stat.label}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* SCROLLYTELLING CHAPTERS (Ingredients -> Chefs -> Ambiance -> Table) */}
            <ScrollytellingStory />

            {/* ASYMMETRIC EDITORIAL PILLARS ("Why Choose Us") */}
            <section className="bg-obsidian-900/50 border-t border-[var(--border-subtle)] py-20 sm:py-28 px-4 sm:px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
                        <div>
                            <span className="text-[11px] uppercase tracking-[0.24em] text-gold-400 font-semibold block mb-3">
                                Culinary Ethos
                            </span>
                            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-ivory tracking-tight leading-none">
                                Why Choose <span className="italic text-gold-400">Savory &amp; Sage</span>
                            </h2>
                        </div>
                        <p className="text-stone text-base sm:text-lg max-w-md leading-relaxed">
                            We balance heritage French precision with bold modern hospitality across every course.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                        {PILLARS.map((pillar, i) => (
                            <motion.article
                                key={pillar.num}
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-40px' }}
                                transition={{ duration: 0.6, delay: i * 0.1, ease: EASE_EXPO }}
                                className={`group relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] hover:border-[var(--border-gold)] transition-colors duration-300 ${
                                    i === 1 ? 'md:translate-y-6' : ''
                                } h-[380px] sm:h-[420px] editorial-photo`}
                            >
                                <Image
                                    src={pillar.img}
                                    alt={pillar.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-[var(--ease-out-expo)]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/55 to-transparent" />
                                <div className="absolute top-5 left-5 z-10 px-3 py-1 rounded-full bg-obsidian-950/75 border border-[var(--border-gold)] font-mono text-xs text-gold-400">
                                    {pillar.num}
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-7 z-10">
                                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ivory mb-2">
                                        {pillar.title}
                                    </h3>
                                    <p className="text-stone text-sm leading-relaxed">{pillar.desc}</p>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* MID-PAGE ARCHITECTURAL CTA BAND */}
            <ArchitecturalCTABand />
        </>
    );
}
