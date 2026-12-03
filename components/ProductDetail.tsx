"use client"

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Star, Clock, Plus, Minus, Utensils, Truck, Package } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/context/ToastContext';
import type { MenuItem } from '@/lib/types';
import {
    MagneticButton,
    RollingNumber,
    EditorialInput,
    EditorialLabel,
    SPRING_TACTILE,
    EASE_EXPO,
} from '@/components/ui/MotionPrimitives';
import { StickyMobileCTABar } from '@/components/ui/CTASections';

interface ProductDetailProps {
    product: MenuItem;
}

const DINING_OPTIONS = [
    { value: 'Dine-in', label: 'Dine-in', Icon: Utensils },
    { value: 'Online Delivery', label: 'Delivery', Icon: Truck },
    { value: 'Takeaway', label: 'Takeaway', Icon: Package },
];

export default function ProductDetail({ product }: ProductDetailProps) {
    const { addToCart, cart } = useApp();
    const { showToast } = useToast();
    const shouldReduceMotion = useReducedMotion();

    const [qty, setQty] = useState(1);
    const [serviceType, setServiceType] = useState('Dine-in');
    const [tableNumber, setTableNumber] = useState('');
    const [flyBurstKey, setFlyBurstKey] = useState(0);

    const handleAddToCart = () => {
        if (serviceType === 'Dine-in' && !tableNumber) {
            showToast('Please enter your table number', 'error');
            return;
        }
        addToCart(product, qty, serviceType, serviceType === 'Dine-in' ? tableNumber : undefined);
        setFlyBurstKey((k) => k + 1);
        showToast(`${product.name} added to cart!`, 'success');
        setQty(1);
        setTableNumber('');
    };

    const finalPrice = product.discount
        ? product.price * (1 - product.discount / 100)
        : product.price;

    return (
        <div className="pt-28 sm:pt-36 pb-28 md:pb-24 px-4 sm:px-6 max-w-7xl mx-auto">
            <Link
                href="/menu"
                className="inline-flex items-center gap-2 min-h-[44px] text-xs uppercase tracking-[0.18em] text-stone hover:text-gold-400 transition-colors mb-8 font-semibold"
            >
                <ArrowLeft size={16} /> Back to Menu
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                {/* Left: Large Dish Photography with Depth & Zoom */}
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE_EXPO }}
                    className="lg:col-span-6 relative rounded-[var(--radius-lg)] overflow-hidden border border-[var(--border-gold)] shadow-[var(--shadow-card)] aspect-[4/5] editorial-photo group"
                >
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        unoptimized
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-106"
                    />
                    {product.discount ? (
                        <motion.div
                            animate={shouldReduceMotion ? undefined : { rotate: [-2, 2, -2] }}
                            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                            className="absolute top-6 right-6 z-10 bg-[#b83b35] border border-[#f29b96]/30 text-ivory px-4 py-2 rounded-full font-mono text-sm font-bold shadow-xl"
                        >
                            -{product.discount}% OFF
                        </motion.div>
                    ) : null}
                </motion.div>

                {/* Right: Culinary Narrative & Interactive Controls */}
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.08, ease: EASE_EXPO }}
                    className="lg:col-span-6 flex flex-col"
                >
                    <div className="mb-8">
                        <span className="inline-block px-3.5 py-1 rounded-full bg-sage-900 border border-sage-500/40 text-sage-300 text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
                            {product.category}
                        </span>
                        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-ivory mb-5 leading-[1.02] tracking-tight">
                            {product.name}
                        </h1>

                        <div className="flex flex-wrap items-center gap-5 mb-6 text-stone text-sm">
                            <div className="flex items-center gap-1 text-gold-400">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <Star key={i} size={15} fill={i <= Math.round(product.rating || 4.8) ? 'currentColor' : 'none'} />
                                ))}
                                <span className="ml-2 font-mono font-semibold text-ivory">
                                    {product.rating || 4.9}
                                </span>
                                <span className="text-stone text-xs ml-1">(120+ reviews)</span>
                            </div>
                            <div className="flex items-center gap-2 border-l border-[var(--border-subtle)] pl-5 font-mono text-xs uppercase tracking-wider">
                                <Clock size={15} className="text-gold-400" />
                                <span>20–30 min</span>
                            </div>
                        </div>

                        <p className="text-stone text-base sm:text-lg leading-relaxed">
                            {product.description} Our ingredients are ethically sourced and delivered fresh every morning. Experience perfection in every bite.
                        </p>
                    </div>

                    {/* Configuration Panel */}
                    <div className="bg-obsidian-900 border border-[var(--border-subtle)] rounded-[var(--radius-lg)] p-6 sm:p-8 space-y-7 mb-8 shadow-[var(--shadow-card)]">
                        <div className="flex items-center justify-between pb-5 border-b border-[var(--border-subtle)]">
                            <span className="text-[11px] uppercase tracking-[0.18em] text-stone font-semibold">
                                Price Per Unit
                            </span>
                            {product.discount ? (
                                <div className="flex items-baseline gap-3">
                                    <span className="font-mono text-2xl sm:text-3xl font-bold text-gold-400 tabular-nums">
                                        Rs {finalPrice.toFixed(2)}
                                    </span>
                                    <span className="font-mono text-base text-stone line-through tabular-nums">
                                        Rs {product.price.toFixed(2)}
                                    </span>
                                </div>
                            ) : (
                                <span className="font-mono text-2xl sm:text-3xl font-bold text-ivory tabular-nums">
                                    Rs {product.price.toFixed(2)}
                                </span>
                            )}
                        </div>

                        {/* Segmented Control with Sliding Highlight */}
                        <div>
                            <EditorialLabel>Dining Option</EditorialLabel>
                            <div
                                role="radiogroup"
                                aria-label="Dining Option"
                                className="grid grid-cols-3 gap-1.5 bg-obsidian-950 border border-[var(--border-subtle)] rounded-2xl p-1.5"
                            >
                                {DINING_OPTIONS.map(({ value, label, Icon }) => {
                                    const active = serviceType === value;
                                    return (
                                        <button
                                            key={value}
                                            type="button"
                                            role="radio"
                                            aria-checked={active}
                                            onClick={() => setServiceType(value)}
                                            className={`relative min-h-[44px] px-2 sm:px-3 py-2.5 rounded-xl text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                                                active ? 'text-obsidian-950' : 'text-stone hover:text-ivory'
                                            }`}
                                        >
                                            {active && (
                                                <motion.span
                                                    layoutId="dining-option-pill"
                                                    transition={SPRING_TACTILE}
                                                    className="absolute inset-0 rounded-xl bg-gold-400 shadow-[var(--shadow-glow)]"
                                                />
                                            )}
                                            <Icon size={14} className="relative z-10 shrink-0" />
                                            <span className="relative z-10 truncate">{label}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Conditional Table Number */}
                        <AnimatePresence initial={false}>
                            {serviceType === 'Dine-in' && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.25, ease: EASE_EXPO }}
                                    className="overflow-hidden"
                                >
                                    <EditorialLabel>Table Number</EditorialLabel>
                                    <EditorialInput
                                        type="text"
                                        value={tableNumber}
                                        onChange={(e) => setTableNumber(e.target.value)}
                                        placeholder="Enter your table number (e.g. 12)"
                                        required
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Quantity +/- (Squash & Stretch) + Rolling Subtotal */}
                        <div className="flex items-center justify-between gap-4 pt-2">
                            <div className="flex items-center bg-obsidian-950 border border-[var(--border-subtle)] rounded-2xl p-1.5">
                                <motion.button
                                    type="button"
                                    aria-label="Decrease quantity"
                                    whileTap={shouldReduceMotion ? undefined : { scaleX: 1.12, scaleY: 0.85 }}
                                    transition={SPRING_TACTILE}
                                    onClick={() => setQty(Math.max(1, qty - 1))}
                                    className="w-11 h-11 flex items-center justify-center rounded-xl text-stone hover:text-ivory hover:bg-obsidian-800 transition cursor-pointer"
                                >
                                    <Minus size={17} />
                                </motion.button>
                                <span className="w-12 text-center font-mono font-bold text-xl text-ivory tabular-nums">
                                    {qty}
                                </span>
                                <motion.button
                                    type="button"
                                    aria-label="Increase quantity"
                                    whileTap={shouldReduceMotion ? undefined : { scaleX: 1.12, scaleY: 0.85 }}
                                    transition={SPRING_TACTILE}
                                    onClick={() => setQty(qty + 1)}
                                    className="w-11 h-11 flex items-center justify-center rounded-xl text-stone hover:text-ivory hover:bg-obsidian-800 transition cursor-pointer"
                                >
                                    <Plus size={17} />
                                </motion.button>
                            </div>

                            <div className="text-right">
                                <span className="text-[11px] text-stone font-semibold uppercase tracking-[0.16em] block mb-1">
                                    Subtotal
                                </span>
                                <RollingNumber
                                    value={finalPrice * qty}
                                    className="text-2xl sm:text-3xl font-bold text-gold-400"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Desktop Add to Cart with Fly-to-Cart Arc Feedback */}
                    <div className="relative">
                        <MagneticButton
                            onClick={handleAddToCart}
                            variant="primary"
                            className="w-full py-4.5 text-xs uppercase tracking-[0.2em] font-bold"
                        >
                            Add to Bag
                        </MagneticButton>

                        <AnimatePresence>
                            {flyBurstKey > 0 && !shouldReduceMotion && (
                                <motion.div
                                    key={flyBurstKey}
                                    aria-hidden="true"
                                    initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                                    animate={{
                                        opacity: [1, 1, 0],
                                        scale: [1, 0.8, 0.35],
                                        x: [0, 140, 260],
                                        y: [0, -180, -340],
                                    }}
                                    transition={{ duration: 0.68, ease: EASE_EXPO }}
                                    className="pointer-events-none fixed bottom-28 right-1/3 z-[105] w-7 h-7 rounded-full bg-gold-400 shadow-[var(--shadow-glow)] border border-ivory/60"
                                />
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>

            <StickyMobileCTABar
                cartCount={cart.length}
                primaryLabel={`Add • Rs ${(finalPrice * qty).toFixed(2)}`}
                onPrimaryClick={handleAddToCart}
            />
        </div>
    );
}
