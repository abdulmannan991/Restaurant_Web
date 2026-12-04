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
    const { addToCart, cart, qrTableNumber } = useApp();
    const { showToast } = useToast();
    const shouldReduceMotion = useReducedMotion();

    const [qty, setQty] = useState(1);
    const [serviceType, setServiceType] = useState('Dine-in');
    const [tableNumberOverride, setTableNumberOverride] = useState<string | null>(null);
    const [flyBurstKey, setFlyBurstKey] = useState(0);

    const tableNumber = tableNumberOverride !== null ? tableNumberOverride : qrTableNumber;

    const handleAddToCart = () => {
        if (serviceType === 'Dine-in' && !tableNumber.trim()) {
            showToast('Please enter your table number', 'error');
            return;
        }
        addToCart(product, qty, serviceType, serviceType === 'Dine-in' ? tableNumber.trim() : undefined);
        setFlyBurstKey((k) => k + 1);
        showToast(`${product.name} added to cart!`, 'success');
        setQty(1);
        if (!qrTableNumber) {
            setTableNumberOverride('');
        }
    };

    const finalPrice = product.discount
        ? product.price * (1 - product.discount / 100)
        : product.price;

    return (
        <div className="bg-[#FBF7EF] text-[#1E1A16] pt-28 sm:pt-36 pb-28 md:pb-24 px-4 sm:px-6 min-h-screen">
            <div className="max-w-7xl mx-auto">
            <Link
                href="/menu"
                className="inline-flex items-center gap-2 min-h-[44px] text-xs uppercase tracking-[0.18em] text-[#6B6358] hover:text-[#B4521F] transition-colors mb-8 font-semibold"
            >
                <ArrowLeft size={16} /> Back to Menu
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE_EXPO }}
                    className="lg:col-span-6 relative rounded-[var(--radius-lg)] overflow-hidden border border-[rgba(30,26,22,0.12)] shadow-[var(--shadow-card)] aspect-[4/5] editorial-photo group"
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
                            className="absolute top-6 right-6 z-10 bg-[#B4521F] text-white px-4 py-2 rounded-full font-mono text-sm font-bold shadow-lg"
                        >
                            -{product.discount}% OFF
                        </motion.div>
                    ) : null}
                </motion.div>

                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.08, ease: EASE_EXPO }}
                    className="lg:col-span-6 flex flex-col"
                >
                    <div className="mb-8">
                        <span className="inline-block px-3.5 py-1 rounded-full bg-[#E4ECE3] text-[#3F5A46] text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
                            {product.category}
                        </span>
                        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1E1A16] mb-5 leading-[1.02] tracking-tight">
                            {product.name}
                        </h1>

                        <div className="flex flex-wrap items-center gap-5 mb-6 text-[#6B6358] text-sm">
                            <div className="flex items-center gap-1 text-[#D9A441]">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <Star key={i} size={15} fill={i <= Math.round(product.rating || 4.8) ? 'currentColor' : 'none'} />
                                ))}
                                <span className="ml-2 font-mono font-semibold text-[#1E1A16]">
                                    {product.rating || 4.9}
                                </span>
                                <span className="text-[#6B6358] text-xs ml-1">(120+ reviews)</span>
                            </div>
                            <div className="flex items-center gap-2 border-l border-[rgba(30,26,22,0.12)] pl-5 font-mono text-xs uppercase tracking-wider">
                                <Clock size={15} className="text-[#B4521F]" />
                                <span>20–30 min</span>
                            </div>
                        </div>

                        <p className="text-[#6B6358] text-base sm:text-lg leading-relaxed">
                            {product.description} Our ingredients are ethically sourced and delivered fresh every morning. Experience perfection in every bite.
                        </p>
                    </div>

                    <div className="bg-[#FFFFFF] border border-[rgba(30,26,22,0.10)] rounded-[var(--radius-lg)] p-6 sm:p-8 space-y-7 mb-8 shadow-[var(--shadow-card)]">
                        <div className="flex items-center justify-between pb-5 border-b border-[rgba(30,26,22,0.08)]">
                            <span className="text-[11px] uppercase tracking-[0.18em] text-[#6B6358] font-semibold">
                                Price Per Unit
                            </span>
                            {product.discount ? (
                                <div className="flex items-baseline gap-3">
                                    <span className="font-mono text-2xl sm:text-3xl font-bold text-[#B4521F] tabular-nums">
                                        Rs {finalPrice.toFixed(2)}
                                    </span>
                                    <span className="font-mono text-base text-[#6B6358] line-through tabular-nums">
                                        Rs {product.price.toFixed(2)}
                                    </span>
                                </div>
                            ) : (
                                <span className="font-mono text-2xl sm:text-3xl font-bold text-[#1E1A16] tabular-nums">
                                    Rs {product.price.toFixed(2)}
                                </span>
                            )}
                        </div>

                        <div>
                            <EditorialLabel>Dining Option</EditorialLabel>
                            <div
                                role="radiogroup"
                                aria-label="Dining Option"
                                className="grid grid-cols-3 gap-1.5 bg-[#F4EEDF] border border-[rgba(30,26,22,0.10)] rounded-2xl p-1.5"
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
                                                active ? 'text-white' : 'text-[#6B6358] hover:text-[#1E1A16]'
                                            }`}
                                        >
                                            {active && (
                                                <motion.span
                                                    layoutId="dining-option-pill"
                                                    transition={SPRING_TACTILE}
                                                    className="absolute inset-0 rounded-xl bg-[#B4521F] shadow-[var(--shadow-cta)]"
                                                />
                                            )}
                                            <Icon size={14} className="relative z-10 shrink-0" />
                                            <span className="relative z-10 truncate">{label}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <AnimatePresence initial={false}>
                            {serviceType === 'Dine-in' && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.25, ease: EASE_EXPO }}
                                    className="overflow-hidden"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <EditorialLabel className="mb-0">Table Number</EditorialLabel>
                                        {Boolean(qrTableNumber) && (
                                            <span className="px-2.5 py-0.5 rounded-full bg-[#E4ECE3] text-[#3F5A46] font-mono text-[10px] font-bold uppercase tracking-wider">
                                                Locked via Table QR
                                            </span>
                                        )}
                                    </div>
                                    <EditorialInput
                                        type="text"
                                        value={tableNumber}
                                        readOnly={Boolean(qrTableNumber)}
                                        aria-readonly={Boolean(qrTableNumber)}
                                        onChange={(e) => {
                                            if (!qrTableNumber) setTableNumberOverride(e.target.value);
                                        }}
                                        placeholder="Enter your table number (e.g. 12)"
                                        className={
                                            qrTableNumber
                                                ? 'bg-[#F4EEDF] text-[#1E1A16] font-mono font-bold cursor-not-allowed opacity-90'
                                                : ''
                                        }
                                        required
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="flex items-center justify-between gap-4 pt-2">
                            <div className="flex items-center bg-[#F4EEDF] border border-[rgba(30,26,22,0.10)] rounded-2xl p-1.5">
                                <motion.button
                                    type="button"
                                    aria-label="Decrease quantity"
                                    whileTap={shouldReduceMotion ? undefined : { scaleX: 1.12, scaleY: 0.85 }}
                                    transition={SPRING_TACTILE}
                                    onClick={() => setQty(Math.max(1, qty - 1))}
                                    className="w-11 h-11 flex items-center justify-center rounded-xl text-[#6B6358] hover:text-[#1E1A16] hover:bg-white transition cursor-pointer"
                                >
                                    <Minus size={17} />
                                </motion.button>
                                <span className="w-12 text-center font-mono font-bold text-xl text-[#1E1A16] tabular-nums">
                                    {qty}
                                </span>
                                <motion.button
                                    type="button"
                                    aria-label="Increase quantity"
                                    whileTap={shouldReduceMotion ? undefined : { scaleX: 1.12, scaleY: 0.85 }}
                                    transition={SPRING_TACTILE}
                                    onClick={() => setQty(qty + 1)}
                                    className="w-11 h-11 flex items-center justify-center rounded-xl text-[#6B6358] hover:text-[#1E1A16] hover:bg-white transition cursor-pointer"
                                >
                                    <Plus size={17} />
                                </motion.button>
                            </div>

                            <div className="text-right">
                                <span className="text-[11px] text-[#6B6358] font-semibold uppercase tracking-[0.16em] block mb-1">
                                    Subtotal
                                </span>
                                <RollingNumber
                                    value={finalPrice * qty}
                                    className="text-2xl sm:text-3xl font-bold text-[#B4521F]"
                                />
                            </div>
                        </div>
                    </div>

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
                                    className="pointer-events-none fixed bottom-28 right-1/3 z-[105] w-7 h-7 rounded-full bg-[#B4521F] shadow-[var(--shadow-cta)] border border-white/80"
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
        </div>
    );
}
