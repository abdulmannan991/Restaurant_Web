"use client"

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { EASE_EXPO, SPRING_TACTILE } from '@/components/ui/MotionPrimitives';

// PLACEHOLDER: Gallery captions curated around verified Unsplash photos already used in repo
const GALLERY_ITEMS = [
    {
        id: 'g1',
        title: 'Evening Cocktail Service',
        caption: 'Smoked botanicals & aged bourbon bitters',
        img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1000',
        tall: true,
    },
    {
        id: 'g2',
        title: 'The Main Dining Room',
        caption: 'Warm brass & timber acoustics',
        img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000',
        tall: false,
    },
    {
        id: 'g3',
        title: 'Morning Prep Table',
        caption: 'Heirloom harvest & olive press',
        img: 'https://images.unsplash.com/photo-1495195134817-aeb325a55b65?auto=format&fit=crop&q=80&w=1000',
        tall: false,
    },
    {
        id: 'g4',
        title: 'Tabletop Ceremony',
        caption: 'Seven-course evening tasting setup',
        img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1000',
        tall: true,
    },
    {
        id: 'g5',
        title: 'Wild Salmon Carpaccio',
        caption: 'Capers, lemon zest & cold-pressed oil',
        img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=1000',
        tall: false,
    },
    {
        id: 'g6',
        title: 'Madagascar Panna Cotta',
        caption: 'Silky vanilla cream & berry coulis',
        img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=1000',
        tall: false,
    },
];

export default function GallerySection() {
    const shouldReduceMotion = useReducedMotion();
    const sectionRef = useRef<HTMLElement>(null);
    const [selected, setSelected] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    });
    const oddParallax = useTransform(scrollYProgress, [0, 1], [14, -14]);
    const evenParallax = useTransform(scrollYProgress, [0, 1], [-10, 10]);

    useEffect(() => {
        if (!selected) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setSelected(null);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [selected]);

    return (
        <section ref={sectionRef} className="py-20 sm:py-28 px-4 sm:px-6 bg-[#FBF7EF]">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
                    <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B4521F] font-semibold block mb-2">
                            08 • Atmosphere
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1E1A16] tracking-tight leading-none">
                            Inside <span className="italic text-[#B4521F]">Savory &amp; Sage</span>
                        </h2>
                    </div>
                    <p className="text-[#6B6358] text-base max-w-md">
                        Select any photograph to inspect the room, kitchen pass, and seasonal plating in detail.
                    </p>
                </div>

                {/* Responsive Masonry-style Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
                    {GALLERY_ITEMS.map((item, idx) => (
                        <motion.button
                            key={item.id}
                            type="button"
                            data-cursor="view"
                            onClick={() => setSelected(item)}
                            style={
                                shouldReduceMotion
                                    ? undefined
                                    : { y: idx % 2 === 0 ? evenParallax : oddParallax }
                            }
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.55, delay: (idx % 3) * 0.07, ease: EASE_EXPO }}
                            className={`group relative w-full text-left overflow-hidden rounded-[var(--radius-lg)] border border-[rgba(30,26,22,0.10)] hover:border-[rgba(180,82,31,0.38)] shadow-[var(--shadow-card)] editorial-photo cursor-pointer ${
                                item.tall ? 'h-[360px] sm:h-[420px]' : 'h-[260px] sm:h-[290px]'
                            }`}
                        >
                            <Image
                                src={item.img}
                                alt={item.title}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-[var(--ease-out-expo)]"
                            />
                            <div className="absolute inset-x-3.5 bottom-3.5 rounded-2xl bg-[#FFFFFF]/90 backdrop-blur-md border border-[rgba(30,26,22,0.10)] px-4 py-3 z-10 flex items-center justify-between gap-3">
                                <div className="min-w-0">
                                    <h3 className="font-display text-base font-semibold text-[#1E1A16] truncate">
                                        {item.title}
                                    </h3>
                                    <p className="text-[11px] text-[#6B6358] truncate">{item.caption}</p>
                                </div>
                                <span className="font-mono text-[10px] uppercase tracking-wider text-[#B4521F] font-semibold shrink-0">
                                    0{idx + 1}
                                </span>
                            </div>
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* UI-Only Lightbox Modal */}
            <AnimatePresence>
                {selected && (
                    <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelected(null)}
                        data-lenis-prevent
                        role="dialog"
                        aria-modal="true"
                        aria-label={selected.title}
                        className="fixed inset-0 z-[100] bg-[#1E1A16]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
                    >
                        <motion.div
                            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.95 }}
                            transition={SPRING_TACTILE}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-4xl bg-[#FFFFFF] rounded-[var(--radius-lg)] overflow-hidden shadow-2xl border border-[rgba(30,26,22,0.12)]"
                        >
                            <button
                                type="button"
                                onClick={() => setSelected(null)}
                                aria-label="Close lightbox"
                                className="absolute top-4 right-4 z-20 min-w-[44px] min-h-[44px] rounded-full bg-[#FFFFFF]/90 text-[#1E1A16] hover:bg-[#B4521F] hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                            >
                                <X size={20} />
                            </button>
                            <div className="relative h-[55vh] sm:h-[65vh] w-full editorial-photo">
                                <Image
                                    src={selected.img}
                                    alt={selected.title}
                                    fill
                                    sizes="90vw"
                                    className="object-cover"
                                />
                            </div>
                            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#FBF7EF]">
                                <div>
                                    <h3 className="font-display text-2xl font-semibold text-[#1E1A16]">
                                        {selected.title}
                                    </h3>
                                    <p className="text-sm text-[#6B6358]">{selected.caption}</p>
                                </div>
                                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#B4521F] font-semibold">
                                    Savory &amp; Sage Gallery
                                </span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
