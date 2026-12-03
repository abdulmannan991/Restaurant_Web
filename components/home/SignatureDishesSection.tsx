"use client"

import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star, MoveHorizontal } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useMenu } from '@/context/MenuContext';
import type { MenuItem } from '@/lib/types';
import { EditorialSkeleton, MagneticButton, EASE_EXPO, SPRING_TACTILE } from '@/components/ui/MotionPrimitives';

function SignatureDishCard({ item }: { item: MenuItem }) {
    const shouldReduceMotion = useReducedMotion();

    const discountedPrice = item.discount
        ? item.price * (1 - item.discount / 100)
        : item.price;

    return (
        <motion.div
            whileHover={shouldReduceMotion ? undefined : { y: -6 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={SPRING_TACTILE}
            className="w-[280px] sm:w-[320px] shrink-0"
        >
            <Link
                href={`/product/${item.id}`}
                data-cursor="view"
                draggable={false}
                className="group relative block bg-[#FFFFFF] rounded-[var(--radius-lg)] overflow-hidden border border-[rgba(30,26,22,0.10)] hover:border-[rgba(180,82,31,0.4)] shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-warm)] transition-all duration-300 select-none"
            >
                {/* Animated Top Accent Line */}
                <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#3F5A46] via-[#D9A441] to-[#B4521F] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[var(--ease-out-expo)] z-20"
                />

                <div className="relative h-56 overflow-hidden editorial-photo">
                    <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        unoptimized
                        draggable={false}
                        sizes="320px"
                        className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-106"
                    />
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-[180%] transition-transform duration-1000 ease-[var(--ease-out-expo)] bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg]"
                    />
                    <div className="absolute top-3.5 right-3.5 z-10 bg-[#FFFFFF]/90 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1 font-mono text-xs font-semibold text-[#1E1A16] border border-[rgba(30,26,22,0.08)]">
                        <Star size={11} fill="#D9A441" className="text-[#D9A441]" />
                        <span>{item.rating}</span>
                    </div>
                    {item.discount ? (
                        <div className="absolute top-3.5 left-3.5 z-10 bg-[#B4521F] text-white px-2.5 py-1 rounded-full font-mono text-[11px] font-bold">
                            -{item.discount}%
                        </div>
                    ) : null}
                </div>

                <div className="p-5">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E4ECE3] text-[#3F5A46] text-[10px] font-bold uppercase tracking-[0.16em] mb-2">
                        {item.category}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#1E1A16] mb-1.5 truncate group-hover:text-[#B4521F] transition-colors">
                        {item.name}
                    </h3>
                    <p className="text-[#6B6358] text-xs line-clamp-2 mb-4 leading-relaxed">
                        {item.description}
                    </p>
                    <div className="flex items-baseline justify-between pt-3 border-t border-[rgba(30,26,22,0.08)]">
                        <span className="font-mono text-lg font-bold text-[#B4521F] tabular-nums">
                            Rs {discountedPrice.toFixed(2)}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#6B6358] group-hover:text-[#1E1A16] group-hover:translate-x-1 transition-all">
                            Order →
                        </span>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}

export default function SignatureDishesSection() {
    const { menuItems, loading } = useMenu();
    const shouldReduceMotion = useReducedMotion();
    const constraintsRef = useRef<HTMLDivElement>(null);

    // Read-only slice of the first 6 items from MenuContext
    const signatureDishes = menuItems.slice(0, 6);

    return (
        <section className="py-20 sm:py-28 px-4 sm:px-6 bg-[#FBF7EF] overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B4521F] font-semibold block mb-2">
                            03 • Signature Selection
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1E1A16] tracking-tight leading-none">
                            Signature <span className="italic text-[#B4521F]">Dishes</span>
                        </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        <span className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B6358] bg-[#F4EEDF] px-3.5 py-2 rounded-full">
                            <MoveHorizontal size={14} className="text-[#B4521F]" />
                            Drag to explore
                        </span>
                        <Link href="/menu">
                            <MagneticButton variant="ghost" className="px-6 py-3 text-xs uppercase tracking-[0.16em] font-bold">
                                <span>View Full Menu</span>
                                <ArrowRight size={15} />
                            </MagneticButton>
                        </Link>
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3].map((n) => (
                            <EditorialSkeleton key={n} className="h-[360px]" />
                        ))}
                    </div>
                ) : signatureDishes.length === 0 ? (
                    <div className="bg-[#FFFFFF] border border-[rgba(30,26,22,0.10)] rounded-[var(--radius-lg)] p-12 text-center shadow-[var(--shadow-card)]">
                        <p className="font-display text-2xl text-[#1E1A16] mb-2">Seasonal menu updating</p>
                        <p className="text-[#6B6358] text-sm">Browse our full menu page for today&apos;s available courses.</p>
                    </div>
                ) : (
                    <div ref={constraintsRef} className="overflow-x-auto md:overflow-hidden scrollbar-hide pb-4">
                        <motion.div
                            drag={shouldReduceMotion ? false : 'x'}
                            dragConstraints={constraintsRef}
                            dragElastic={0.12}
                            whileDrag={{ cursor: 'grabbing' }}
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.55, ease: EASE_EXPO }}
                            className="flex gap-6 w-max cursor-grab active:cursor-grabbing py-2"
                        >
                            {signatureDishes.map((item) => (
                                <SignatureDishCard key={item.id} item={item} />
                            ))}
                        </motion.div>
                    </div>
                )}
            </div>
        </section>
    );
}
