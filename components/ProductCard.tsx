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
                    data-cursor="view"
                    onMouseEnter={() => setHovered(true)}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    className="group flex flex-col h-full bg-[#FFFFFF] rounded-[var(--radius-lg)] overflow-hidden border border-[rgba(30,26,22,0.10)] hover:border-[rgba(180,82,31,0.38)] shadow-[var(--shadow-card)] transition-colors duration-300"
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

                        {/* Rating Badge */}
                        <div className="absolute top-4 right-4 z-10 bg-[#FFFFFF]/90 backdrop-blur-md border border-[rgba(30,26,22,0.10)] px-3 py-1.5 rounded-full flex items-center gap-1.5 text-[#1E1A16] font-mono text-xs font-semibold shadow-sm">
                            <Star size={12} fill="#D9A441" className="text-[#D9A441]" />
                            <span>{item.rating}</span>
                        </div>

                        {/* Discount Badge */}
                        {item.discount ? (
                            <motion.div
                                animate={shouldReduceMotion ? undefined : { rotate: [-2, 2, -2] }}
                                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                                className="absolute top-4 left-4 z-10 bg-[#B4521F] text-white px-3 py-1 rounded-full font-mono text-xs font-bold shadow-md"
                            >
                                -{item.discount}% OFF
                            </motion.div>
                        ) : null}
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#E4ECE3] text-[#3F5A46] text-[10px] font-bold uppercase tracking-[0.16em]">
                                {item.category}
                            </span>
                            <span className="font-mono text-[10px] text-[#6B6358]">
                                #{String(item.id).padStart(2, '0')}
                            </span>
                        </div>

                        <h3 className="font-display text-2xl font-semibold text-[#1E1A16] mb-2 leading-snug group-hover:text-[#B4521F] transition-colors">
                            {item.name}
                        </h3>

                        <p className="text-[#6B6358] text-sm line-clamp-2 mb-6 leading-relaxed">
                            {item.description}
                        </p>

                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-[rgba(30,26,22,0.08)]">
                            {item.discount ? (
                                <div className="flex flex-col">
                                    <span className="font-mono text-xl font-bold text-[#B4521F] tabular-nums">
                                        Rs {discountedPrice.toFixed(2)}
                                    </span>
                                    <span className="font-mono text-xs text-[#6B6358] line-through tabular-nums">
                                        Rs {item.price.toFixed(2)}
                                    </span>
                                </div>
                            ) : (
                                <span className="font-mono text-xl font-bold text-[#1E1A16] tabular-nums">
                                    Rs {item.price.toFixed(2)}
                                </span>
                            )}

                            <motion.div
                                animate={
                                    shouldReduceMotion
                                        ? undefined
                                        : hovered
                                        ? { rotate: 90, scale: 1.08 }
                                        : { rotate: 0, scale: 1 }
                                }
                                transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                                className="w-11 h-11 rounded-full bg-[#B4521F] group-hover:bg-[#964116] text-white flex items-center justify-center shadow-[var(--shadow-cta)] transition-colors"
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
