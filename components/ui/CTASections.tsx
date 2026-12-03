"use client"

import Link from 'next/link';
import { ArrowRight, ShoppingBag, Calendar } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { MagneticButton, SPRING_TACTILE } from '@/components/ui/MotionPrimitives';
import { SculptedClocheIcon } from '@/components/ui/SculptedIcons';

/**
 * CTA Treatment 1: Hero CTA Pair (Magnetic Primary + Hairline Ghost)
 */
export function HeroCTAPair() {
    return (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <Link href="/menu" className="inline-block">
                <MagneticButton variant="primary" className="w-full sm:w-auto px-8 py-4 text-xs uppercase tracking-[0.18em] font-bold">
                    <span>Explore Menu</span>
                    <ArrowRight size={16} />
                </MagneticButton>
            </Link>
            <Link href="/contact" className="inline-block">
                <MagneticButton variant="ghost" className="w-full sm:w-auto px-8 py-4 text-xs uppercase tracking-[0.18em] font-semibold">
                    <Calendar size={15} className="text-[#B4521F]" />
                    <span>Book a Table</span>
                </MagneticButton>
            </Link>
        </div>
    );
}

/**
 * CTA Treatment 2: Mid-page Architectural "Book a Table" Band (Ivory Garden + Marquee/3D Accent)
 */
export function ArchitecturalCTABand() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#FBF7EF] overflow-hidden">
            <div className="hairline-gold max-w-7xl mx-auto mb-16" />

            <div className="max-w-7xl mx-auto relative rounded-[var(--radius-lg)] border border-[rgba(30,26,22,0.12)] bg-gradient-to-br from-[#FFFFFF] via-[#FBF7EF] to-[#E4ECE3]/65 p-8 sm:p-14 lg:p-16 shadow-[var(--shadow-card)] overflow-hidden">
                <div
                    aria-hidden="true"
                    className="absolute -right-12 -top-12 w-72 h-72 rounded-full bg-[#F3D9CF]/65 blur-3xl pointer-events-none"
                />

                {/* Subtle Top Marquee Ribbon */}
                <div className="mb-8 border-b border-[rgba(30,26,22,0.08)] pb-4 overflow-hidden select-none marquee-pause">
                    <div className="flex w-max animate-marquee">
                        {Array.from({ length: 6 }).map((_, idx) => (
                            <span
                                key={idx}
                                className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#3F5A46] px-6 whitespace-nowrap"
                            >
                                Chef&apos;s Tasting Room ✦ Private Cellar ✦ Evening Seating ✦
                            </span>
                        ))}
                    </div>
                </div>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-8">
                        <div className="flex items-center gap-3 mb-4">
                            <motion.div
                                animate={shouldReduceMotion ? undefined : { rotate: [0, 5, -5, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                            >
                                <SculptedClocheIcon size={34} />
                            </motion.div>
                            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B4521F] font-semibold">
                                09 • Reservations
                            </span>
                        </div>
                        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1E1A16] leading-[1.03] tracking-tight mb-4">
                            An Evening Crafted Around <span className="italic text-[#B4521F]">Your Table.</span>
                        </h2>
                        <p className="text-[#6B6358] text-base sm:text-lg max-w-2xl leading-relaxed">
                            From intimate two-top candlelit seatings to seven-course seasonal pairings curated by Executive Chef Alexandre Dubois.
                        </p>
                    </div>

                    <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5 lg:items-end">
                        <Link href="/contact" className="w-full sm:w-auto lg:w-full">
                            <MagneticButton variant="primary" className="w-full py-4 text-xs uppercase tracking-[0.18em] font-bold">
                                <span>Book a Table</span>
                                <ArrowRight size={16} />
                            </MagneticButton>
                        </Link>
                        <Link href="/menu" className="w-full sm:w-auto lg:w-full">
                            <MagneticButton variant="sage" className="w-full py-4 text-xs uppercase tracking-[0.18em] font-semibold">
                                <span>Order Tasting Menu</span>
                            </MagneticButton>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

/**
 * CTA Treatment 3: Sticky Mobile Bottom CTA Bar (for Menu & Product pages)
 */
export function StickyMobileCTABar({
    cartCount,
    primaryLabel,
    onPrimaryClick,
    primaryDisabled = false,
}: {
    cartCount: number;
    primaryLabel: string;
    onPrimaryClick?: () => void;
    primaryDisabled?: boolean;
}) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-3 pb-3 pt-2 bg-gradient-to-t from-[#FBF7EF] via-[#FBF7EF]/95 to-transparent pointer-events-none">
            <motion.div
                initial={shouldReduceMotion ? false : { y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={SPRING_TACTILE}
                className="pointer-events-auto flex items-center gap-2.5 bg-[#FFFFFF]/95 backdrop-blur-xl border border-[rgba(30,26,22,0.14)] rounded-full p-2 shadow-[var(--shadow-card)]"
            >
                <Link
                    href="/cart"
                    aria-label="Open cart"
                    className="min-w-[48px] min-h-[44px] px-4 rounded-full bg-[#F4EEDF] border border-[rgba(30,26,22,0.10)] flex items-center justify-center gap-2 text-[#1E1A16] text-xs font-mono font-bold"
                >
                    <ShoppingBag size={16} className="text-[#B4521F]" />
                    <span>{cartCount}</span>
                </Link>

                {onPrimaryClick ? (
                    <button
                        type="button"
                        onClick={onPrimaryClick}
                        disabled={primaryDisabled}
                        className="flex-1 min-h-[44px] px-5 rounded-full bg-[#B4521F] hover:bg-[#964116] text-white font-bold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                        <span>{primaryLabel}</span>
                        <ArrowRight size={15} />
                    </button>
                ) : (
                    <Link
                        href="/cart"
                        className="flex-1 min-h-[44px] px-5 rounded-full bg-[#B4521F] hover:bg-[#964116] text-white font-bold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2"
                    >
                        <span>{primaryLabel}</span>
                        <ArrowRight size={15} />
                    </Link>
                )}
            </motion.div>
        </div>
    );
}
