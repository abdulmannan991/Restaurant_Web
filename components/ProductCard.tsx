"use client"

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Star, Plus } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import type { MenuItem } from '@/lib/types';
import { EASE_EXPO, SPRING_TACTILE } from '@/components/ui/MotionPrimitives';

interface ProductCardProps {
    item: MenuItem;
    index?: number;
}

export default function ProductCard({ item, index = 0 }: ProductCardProps) {
    const shouldReduceMotion = useReducedMotion();
    const [hovered, setHovered] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 260, damping: 24 });
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 260, damping: 24 });

    const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (shouldReduceMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const handleMouseLeave = () => {
        setHovered(false);
        mouseX.set(0);
        mouseY.set(0);
    };

    const discountedPrice = item.discount
        ? item.price * (1 - item.discount / 100)
        : item.price;

    return (
        <motion.div
            layout={!shouldReduceMotion}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.3), ease: EASE_EXPO }}
            style={shouldReduceMotion ? undefined : { perspective: 1000 }}
        >
            <motion.div
                style={shouldReduceMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                transition={SPRING_TACTILE}
                className="h-full"
            >
                <Link
                    href={`/product/${item.id}`}
                    onMouseEnter={() => setHovered(true)}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    className="group flex flex-col h-full bg-obsidian-900 rounded-[var(--radius-lg)] overflow-hidden border border-[var(--border-subtle)] hover:border-[var(--border-gold)] shadow-[var(--shadow-card)] transition-colors duration-300"
                >
                    <div className="relative h-60 sm:h-64 overflow-hidden editorial-photo">
                        <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            unoptimized
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-108"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-transparent to-obsidian-950/35 pointer-events-none" />

                        {/* Rating Badge */}
                        <div className="absolute top-4 right-4 z-10 bg-obsidian-950/80 backdrop-blur-md border border-[var(--border-gold)] px-3 py-1.5 rounded-full flex items-center gap-1.5 text-gold-400 font-mono text-xs font-semibold">
                            <Star size={12} fill="currentColor" />
                            <span>{item.rating}</span>
                        </div>

                        {/* Discount Badge with Subtle Arc Wobble */}
                        {item.discount ? (
                            <motion.div
                                animate={shouldReduceMotion ? undefined : { rotate: [-2, 2, -2] }}
                                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                                className="absolute top-4 left-4 z-10 bg-[#b83b35] border border-[#f29b96]/30 text-ivory px-3 py-1 rounded-full font-mono text-xs font-bold shadow-lg"
                            >
                                -{item.discount}% OFF
                            </motion.div>
                        ) : null}
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-[10px] font-bold text-sage-300 uppercase tracking-[0.2em]">
                                {item.category}
                            </span>
                            <span className="font-mono text-[10px] text-stone">
                                #{String(item.id).padStart(2, '0')}
                            </span>
                        </div>

                        <h3 className="font-display text-2xl font-semibold text-ivory mb-2 leading-snug group-hover:text-gold-300 transition-colors">
                            {item.name}
                        </h3>

                        <p className="text-stone text-sm line-clamp-2 mb-6 leading-relaxed">
                            {item.description}
                        </p>

                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-[var(--border-subtle)]">
                            {item.discount ? (
                                <div className="flex flex-col">
                                    <span className="font-mono text-xl font-bold text-gold-400 tabular-nums">
                                        Rs {discountedPrice.toFixed(2)}
                                    </span>
                                    <span className="font-mono text-xs text-stone line-through tabular-nums">
                                        Rs {item.price.toFixed(2)}
                                    </span>
                                </div>
                            ) : (
                                <span className="font-mono text-xl font-bold text-ivory tabular-nums">
                                    Rs {item.price.toFixed(2)}
                                </span>
                            )}

                            {/* Anticipation wind-up before rotating + icon */}
                            <motion.div
                                animate={
                                    shouldReduceMotion
                                        ? undefined
                                        : hovered
                                        ? { rotate: 90, scale: 1.08 }
                                        : { rotate: 0, scale: 1 }
                                }
                                transition={{
                                    type: 'spring',
                                    stiffness: 380,
                                    damping: 18,
                                }}
                                className="w-11 h-11 rounded-full bg-gold-500 group-hover:bg-gold-400 text-obsidian-950 flex items-center justify-center shadow-[var(--shadow-glow)] transition-colors"
                            >
                                <Plus size={19} strokeWidth={2.5} />
                            </motion.div>
                        </div>
                    </div>
                </Link>
            </motion.div>
        </motion.div>
    );
}
