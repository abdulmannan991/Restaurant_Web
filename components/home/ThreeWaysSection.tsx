"use client"

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
    SculptedPlateIcon,
    SculptedDeliveryIcon,
    SculptedClocheIcon,
} from '@/components/ui/SculptedIcons';
import { EASE_EXPO, SPRING_TACTILE } from '@/components/ui/MotionPrimitives';

const WAYS = [
    {
        num: '01',
        title: 'Dine-in Ritual',
        tag: 'Table Service',
        desc: 'Reserve your table number and enjoy each course plated tableside with warm candlelight and cellar pairings.',
        cta: 'Choose Your Course',
        Icon: SculptedPlateIcon,
        bg: 'bg-[#FFFFFF]',
        pill: 'bg-[#E4ECE3] text-[#3F5A46]',
    },
    {
        num: '02',
        title: 'Curated Delivery',
        tag: 'Doorstep Warmth',
        desc: 'Insulated tasting boxes sealed at the pass so sauces, glazes, and garnishes arrive at peak serving temperature.',
        cta: 'Order Delivery',
        Icon: SculptedDeliveryIcon,
        bg: 'bg-[#F4EEDF]',
        pill: 'bg-[#F3D9CF] text-[#964116]',
    },
    {
        num: '03',
        title: 'Self Takeaway',
        tag: 'Counter Pickup',
        desc: 'Pre-order your favorite entrées and collect them effortlessly from our host stand on your schedule.',
        cta: 'Order Takeaway',
        Icon: SculptedClocheIcon,
        bg: 'bg-[#FFFFFF]',
        pill: 'bg-[#E4ECE3] text-[#3F5A46]',
    },
];

export default function ThreeWaysSection() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="py-20 sm:py-28 px-4 sm:px-6 bg-[#F4EEDF]/55 border-y border-[rgba(30,26,22,0.08)]">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
                    <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B4521F] font-semibold block mb-2">
                            05 • Hospitality Modes
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1E1A16] tracking-tight leading-none">
                            Three Ways to <span className="italic text-[#B4521F]">Enjoy</span>
                        </h2>
                    </div>
                    <p className="text-[#6B6358] text-base sm:text-lg max-w-md">
                        Whether seated beneath our brass chandeliers or dining at home, every service mode honors the same kitchen discipline.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {WAYS.map((way, idx) => (
                        <motion.div
                            key={way.num}
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_EXPO }}
                            whileHover={shouldReduceMotion ? undefined : { y: -7 }}
                            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                        >
                            <Link
                                href="/menu"
                                data-cursor="view"
                                className={`group relative overflow-hidden block h-full rounded-[var(--radius-lg)] ${way.bg} border border-[rgba(30,26,22,0.10)] hover:border-[rgba(180,82,31,0.4)] p-8 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-warm)] transition-all duration-300`}
                            >
                                <div className="h-full flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center justify-between mb-8">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] ${way.pill}`}>
                                                {way.tag}
                                            </span>
                                            <span className="font-mono text-xs text-[#6B6358]">{way.num}</span>
                                        </div>

                                        <motion.div
                                            whileHover={shouldReduceMotion ? undefined : { scale: 1.08, rotate: -4 }}
                                            transition={SPRING_TACTILE}
                                            className="w-16 h-16 rounded-2xl bg-[#FBF7EF] border border-[rgba(30,26,22,0.08)] flex items-center justify-center mb-6 group-hover:border-[rgba(180,82,31,0.3)] transition-colors"
                                        >
                                            <way.Icon size={36} />
                                        </motion.div>

                                        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1A16] mb-3 group-hover:text-[#B4521F] transition-colors">
                                            {way.title}
                                        </h3>
                                        <p className="text-[#6B6358] text-sm leading-relaxed mb-8">
                                            {way.desc}
                                        </p>
                                    </div>

                                    <div className="relative pt-4 border-t border-[rgba(30,26,22,0.08)] flex items-center justify-between text-xs font-bold uppercase tracking-[0.16em] text-[#B4521F]">
                                        <span
                                            aria-hidden="true"
                                            className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full bg-[#B4521F] transition-all duration-500 ease-[var(--ease-out-expo)]"
                                        />
                                        <span>{way.cta}</span>
                                        <ArrowRight size={15} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
