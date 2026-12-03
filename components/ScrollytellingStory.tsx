"use client"

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
    AnimatePresence,
    motion,
    useScroll,
    useSpring,
    useTransform,
    useMotionValueEvent,
    useReducedMotion,
} from 'motion/react';
import {
    SculptedSageLeafIcon,
    SculptedFlameIcon,
    SculptedSparkleIcon,
    SculptedPlateIcon,
} from '@/components/ui/SculptedIcons';
import { EASE_EXPO, SPRING_TACTILE } from '@/components/ui/MotionPrimitives';

const CHAPTERS = [
    {
        num: '01',
        tag: 'Ingredients',
        title: 'Foraged at Dawn',
        subtitle: 'Wild mountain sage, heirloom produce, and cold-pressed single-estate oils.',
        body: 'Every morning begins before service with local growers and coastal fishmongers. Only ingredients at peak ripeness cross our pass.',
        img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=1200',
        Icon: SculptedSageLeafIcon,
        accent: 'Wild Salmon & Botanicals',
        note: 'Cold-Pressed • Coastal Harvest',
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
        note: '24-Hour Reductions • Hearth Fire',
    },
    {
        num: '03',
        tag: 'Ambiance',
        title: 'Sunlit Garden & Brass',
        subtitle: 'Architecture tuned for unhurried conversation.',
        body: 'Warm timber, champagne brass, and botanical shadows frame every course without distraction—staging the plate as the centerpiece.',
        img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200',
        Icon: SculptedSparkleIcon,
        accent: 'Intimate Dining Room',
        note: 'Warm Acoustics • Candlelight',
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
        note: 'Tableside • Curated Pairings',
    },
];

/**
 * Light-harmonized Botanical Sage & Cream Scrollytelling ("Garden Conservatory").
 * Uses sticky viewport + spring-damped useScroll for silky-smooth frame-synced animation
 * compatible with Lenis and zero pin-jump artifacts.
 */
export default function ScrollytellingStory({
    onProgressChange,
}: {
    onProgressChange?: (p: number) => void;
}) {
    const shouldReduceMotion = useReducedMotion();
    const trackRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const { scrollYProgress } = useScroll({
        target: trackRef,
        offset: ['start start', 'end end'],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 95,
        damping: 26,
        restDelta: 0.001,
    });

    const progressWidth = useTransform(smoothProgress, [0, 1], ['4%', '100%']);
    const orbRotate = useTransform(smoothProgress, [0, 1], [0, 220]);
    const floatShift = useTransform(smoothProgress, [0, 1], [28, -28]);
    const imageParallax = useTransform(smoothProgress, [0, 1], ['0%', '-6%']);

    useMotionValueEvent(smoothProgress, 'change', (latest) => {
        onProgressChange?.(latest);
        const idx = Math.min(
            CHAPTERS.length - 1,
            Math.max(0, Math.floor(latest * CHAPTERS.length * 0.999))
        );
        if (idx !== activeIndex) {
            setActiveIndex(idx);
        }
    });

    const jumpToChapter = (idx: number) => {
        setActiveIndex(idx);
        const el = trackRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const sectionTop = window.scrollY + rect.top;
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const targetRatio = (idx + 0.12) / CHAPTERS.length;
        window.scrollTo({
            top: sectionTop + scrollable * targetRatio,
            behavior: shouldReduceMotion ? 'auto' : 'smooth',
        });
    };

    const current = CHAPTERS[activeIndex];

    return (
        <section
            aria-label="Our Culinary Story"
            className="relative bg-gradient-to-b from-[#E4ECE3]/75 via-[#EFF3EB] to-[#F4EEDF] text-[#1E1A16] border-y border-[rgba(30,26,22,0.10)]"
        >
            {/* Desktop Sticky Scrollytelling (lg+) */}
            <div ref={trackRef} className="hidden lg:block relative h-[320vh]">
                <div className="sticky top-0 h-screen flex items-center overflow-hidden px-6">
                    {/* Ambient Botanical & Warm Blush Orbs driven smoothly by scroll */}
                    <motion.div
                        aria-hidden="true"
                        style={shouldReduceMotion ? undefined : { y: floatShift }}
                        className="absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-[#FFFFFF]/80 blur-[110px] pointer-events-none"
                    />
                    <motion.div
                        aria-hidden="true"
                        style={shouldReduceMotion ? undefined : { y: floatShift }}
                        className="absolute -bottom-24 right-0 w-[520px] h-[520px] rounded-full bg-[#F3D9CF]/65 blur-[120px] pointer-events-none"
                    />

                    <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-12 gap-12 items-center">
                        {/* Left Narrative Column */}
                        <div className="col-span-6 space-y-7">
                            <div className="flex items-center justify-between">
                                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#3F5A46] font-semibold">
                                    04 • The Savory &amp; Sage Ritual
                                </span>
                                <a
                                    href="#after-story"
                                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#6B6358] hover:text-[#B4521F] transition-colors font-semibold"
                                >
                                    <span>Skip story</span>
                                    <ArrowDown size={13} />
                                </a>
                            </div>

                            {/* Silky Continuous Scroll Progress Track */}
                            <div className="w-full h-1.5 bg-[rgba(30,26,22,0.08)] rounded-full overflow-hidden">
                                <motion.div
                                    style={
                                        shouldReduceMotion
                                            ? { width: `${((activeIndex + 1) / CHAPTERS.length) * 100}%` }
                                            : { width: progressWidth }
                                    }
                                    className="h-full rounded-full bg-gradient-to-r from-[#3F5A46] via-[#D9A441] to-[#B4521F]"
                                />
                            </div>

                            {/* Clickable Chapter Pills with Sliding Active Background */}
                            <div className="grid grid-cols-4 gap-2">
                                {CHAPTERS.map((chap, idx) => {
                                    const isActive = idx === activeIndex;
                                    return (
                                        <button
                                            key={chap.num}
                                            type="button"
                                            onClick={() => jumpToChapter(idx)}
                                            className={`relative text-left p-3 rounded-xl border transition-colors duration-200 cursor-pointer ${
                                                isActive
                                                    ? 'border-[#B4521F]/40 text-white'
                                                    : 'bg-[#FFFFFF]/70 border-[rgba(30,26,22,0.10)] text-[#6B6358] hover:text-[#1E1A16] hover:bg-[#FFFFFF]'
                                            }`}
                                        >
                                            {isActive && (
                                                <motion.span
                                                    layoutId="story-chapter-pill"
                                                    transition={SPRING_TACTILE}
                                                    className="absolute inset-0 rounded-xl bg-[#3F5A46] shadow-md -z-10"
                                                />
                                            )}
                                            <span
                                                className={`font-mono text-[10px] block mb-0.5 ${
                                                    isActive ? 'text-[#F8E7BF]' : 'text-[#B4521F]'
                                                }`}
                                            >
                                                {chap.num}
                                            </span>
                                            <span className="text-xs font-semibold tracking-wide block truncate">
                                                {chap.tag}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Kinetic Chapter Narrative Swap */}
                            <div className="pt-1 min-h-[275px]">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={current.num}
                                        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={shouldReduceMotion ? undefined : { opacity: 0, y: -14 }}
                                        transition={{ duration: 0.36, ease: EASE_EXPO }}
                                        className="space-y-4"
                                    >
                                        <div className="flex items-center gap-4">
                                            <span className="font-mono text-5xl font-bold text-stroke-ink leading-none">
                                                {current.num}
                                            </span>
                                            <div className="h-px flex-1 bg-gradient-to-r from-[#D9A441]/60 to-transparent" />
                                            <motion.div
                                                style={shouldReduceMotion ? undefined : { rotate: orbRotate }}
                                                className="w-12 h-12 rounded-2xl bg-[#FFFFFF] border border-[rgba(30,26,22,0.10)] shadow-sm flex items-center justify-center"
                                            >
                                                <current.Icon size={28} />
                                            </motion.div>
                                        </div>

                                        <h2 className="font-display text-5xl xl:text-6xl font-semibold text-[#1E1A16] leading-[1.02] tracking-tight">
                                            {current.title}
                                        </h2>
                                        <p className="font-display italic text-xl text-[#B4521F]">
                                            {current.subtitle}
                                        </p>
                                        <p className="text-[#6B6358] text-base leading-relaxed max-w-xl">
                                            {current.body}
                                        </p>

                                        <div className="pt-2">
                                            <Link
                                                href="/menu"
                                                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#B4521F] hover:text-[#964116] transition-colors"
                                            >
                                                <span>Experience the Menu</span>
                                                <ArrowUpRight size={15} />
                                            </Link>
                                        </div>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Right Lookbook Visual Stage with Smooth Curtain Clip Reveal & Parallax */}
                        <div className="col-span-6 relative">
                            <div className="relative h-[520px] rounded-[var(--radius-lg)] overflow-hidden border border-[rgba(30,26,22,0.12)] bg-[#FFFFFF] shadow-[var(--shadow-card)]">
                                <AnimatePresence mode="sync">
                                    <motion.div
                                        key={current.num}
                                        initial={
                                            shouldReduceMotion
                                                ? false
                                                : {
                                                      clipPath: 'inset(100% 0% 0% 0%)',
                                                      scale: 1.07,
                                                  }
                                        }
                                        animate={{
                                            clipPath: 'inset(0% 0% 0% 0%)',
                                            scale: 1,
                                        }}
                                        exit={
                                            shouldReduceMotion
                                                ? undefined
                                                : { opacity: 0 }
                                        }
                                        transition={{ duration: 0.65, ease: EASE_EXPO }}
                                        className="absolute inset-0"
                                    >
                                        <motion.div
                                            style={shouldReduceMotion ? undefined : { y: imageParallax }}
                                            className="relative w-full h-[108%]"
                                        >
                                            <Image
                                                src={current.img}
                                                alt={current.title}
                                                fill
                                                sizes="50vw"
                                                className="object-cover"
                                            />
                                        </motion.div>
                                    </motion.div>
                                </AnimatePresence>

                                {/* Floating Warm Ivory Caption Card */}
                                <div className="absolute inset-x-5 bottom-5 z-10 rounded-2xl bg-[#FFFFFF]/92 backdrop-blur-md border border-[rgba(30,26,22,0.10)] p-5 shadow-lg flex items-center justify-between gap-4">
                                    <div>
                                        <div className="flex items-center gap-2.5 mb-1">
                                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B4521F] font-bold">
                                                Chapter {current.num} / 04
                                            </span>
                                            <span className="text-[#6B6358] text-[10px] font-mono">• {current.note}</span>
                                        </div>
                                        <p className="font-display text-2xl text-[#1E1A16] font-semibold">
                                            {current.accent}
                                        </p>
                                    </div>
                                    <div className="flex gap-1.5 shrink-0">
                                        {CHAPTERS.map((c, idx) => (
                                            <button
                                                key={c.num}
                                                type="button"
                                                aria-label={`Jump to chapter ${c.num}`}
                                                onClick={() => jumpToChapter(idx)}
                                                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                                    idx === activeIndex ? 'w-8 bg-[#B4521F]' : 'w-2 bg-[rgba(30,26,22,0.2)] hover:bg-[#3F5A46]'
                                                }`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile & Tablet Clean Staggered Cards (< lg) */}
            <div className="lg:hidden py-16 px-4 sm:px-6 max-w-4xl mx-auto">
                <div className="mb-10">
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#3F5A46] font-semibold block mb-2">
                        04 • The Savory &amp; Sage Ritual
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1A16] tracking-tight">
                        From Dawn Harvest to <span className="italic text-[#B4521F]">Your Table.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {CHAPTERS.map((chap, idx) => (
                        <motion.article
                            key={chap.num}
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_EXPO }}
                            className="bg-[#FFFFFF] border border-[rgba(30,26,22,0.10)] rounded-[var(--radius-md)] overflow-hidden shadow-[var(--shadow-card)]"
                        >
                            <div className="relative h-48 editorial-photo">
                                <Image
                                    src={chap.img}
                                    alt={chap.title}
                                    fill
                                    sizes="(max-width: 640px) 100vw, 50vw"
                                    className="object-cover"
                                />
                                <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-[#FFFFFF]/90 border border-[rgba(30,26,22,0.10)] font-mono text-[11px] text-[#3F5A46] font-semibold">
                                    {chap.num} • {chap.tag}
                                </span>
                            </div>
                            <div className="p-5 space-y-2">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-display text-xl font-semibold text-[#1E1A16]">
                                        {chap.title}
                                    </h3>
                                    <chap.Icon size={24} />
                                </div>
                                <p className="text-[#6B6358] text-sm leading-relaxed">{chap.body}</p>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>

            <div id="after-story" />
        </section>
    );
}
