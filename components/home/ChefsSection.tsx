"use client"

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { EASE_EXPO } from '@/components/ui/MotionPrimitives';

const CHEFS = [
    {
        name: 'Chef Alexandre Dubois',
        role: 'Executive Chef',
        // PLACEHOLDER: Chef culinary bio & specialty note
        specialty: 'Woodfire reductions & heritage French sauces',
        img: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&q=80&w=800',
    },
    {
        name: 'Chef Maria Rodriguez',
        role: 'Pastry Chef',
        // PLACEHOLDER: Chef culinary bio & specialty note
        specialty: 'Botanical infusions & caramelized cream patisserie',
        img: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&q=80&w=800',
    },
    {
        name: 'Chef Kenji Tanaka',
        role: 'Sous Chef',
        // PLACEHOLDER: Chef culinary bio & specialty note
        specialty: 'Wild-caught crudo & precision knife craft',
        img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800',
    },
];

export default function ChefsSection() {
    const shouldReduceMotion = useReducedMotion();
    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    });

    const shiftLeft = useTransform(scrollYProgress, [0, 1], [18, -18]);
    const shiftRight = useTransform(scrollYProgress, [0, 1], [-18, 18]);

    return (
        <section ref={sectionRef} className="py-20 sm:py-28 px-4 sm:px-6 bg-[#FBF7EF] overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
                    <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B4521F] font-semibold block mb-2">
                            06 • The Brigade
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1E1A16] tracking-tight leading-none">
                            Meet the <span className="italic text-[#B4521F]">Chefs</span>
                        </h2>
                    </div>
                    <p className="text-[#6B6358] text-base sm:text-lg max-w-md">
                        Decades of Michelin-starred rigor united around open hearth cooking and seasonal produce.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {CHEFS.map((chef, i) => (
                        <motion.article
                            key={chef.name}
                            style={
                                shouldReduceMotion
                                    ? undefined
                                    : { x: i === 0 ? shiftLeft : i === 2 ? shiftRight : 0 }
                            }
                            initial={
                                shouldReduceMotion
                                    ? false
                                    : { opacity: 0, clipPath: 'inset(16% 0% 0% 0% round 28px)' }
                            }
                            whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.75, delay: i * 0.1, ease: EASE_EXPO }}
                            className="group relative overflow-hidden rounded-[var(--radius-lg)] border border-[rgba(30,26,22,0.10)] hover:border-[rgba(180,82,31,0.35)] h-[420px] sm:h-[460px] editorial-photo shadow-[var(--shadow-card)]"
                        >
                            <Image
                                src={chef.img}
                                alt={chef.name}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover group-hover:scale-106 transition-transform duration-700 ease-[var(--ease-out-expo)]"
                            />
                            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[#FFFFFF]/92 backdrop-blur-md border border-[rgba(30,26,22,0.10)] p-5 z-10 transition-all duration-300">
                                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B4521F] font-semibold mb-1">
                                    {chef.role}
                                </p>
                                <h3 className="font-display text-2xl font-semibold text-[#1E1A16] mb-1">
                                    {chef.name}
                                </h3>
                                <p className="text-xs text-[#6B6358] max-h-0 overflow-hidden opacity-0 group-hover:max-h-16 group-hover:opacity-100 transition-all duration-300">
                                    {chef.specialty}
                                </p>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
