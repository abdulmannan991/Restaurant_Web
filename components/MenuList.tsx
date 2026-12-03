"use client"

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import ProductCard from './ProductCard';
import { CATEGORIES } from '@/lib/constants';
import { useMenu } from '@/context/MenuContext';
import { useApp } from '@/context/AppContext';
import { EditorialSkeleton, SPRING_TACTILE } from '@/components/ui/MotionPrimitives';
import { StickyMobileCTABar } from '@/components/ui/CTASections';
import { SculptedClocheIcon } from '@/components/ui/SculptedIcons';

export default function MenuList() {
    const { menuItems, loading } = useMenu();
    const { cart } = useApp();
    const shouldReduceMotion = useReducedMotion();
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredItems = menuItems.filter(item =>
        activeCategory === "All" || item.category === activeCategory
    );

    return (
        <div className="pt-28 sm:pt-36 pb-28 md:pb-24 px-4 sm:px-6 max-w-7xl mx-auto min-h-screen">
            {/* Editorial Header + Sliding Category Filter */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-8 pb-8 border-b border-[var(--border-subtle)]">
                <div>
                    <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-gold-400 font-semibold mb-3">
                        <SculptedClocheIcon size={18} />
                        <span>Seasonal Carte</span>
                    </div>
                    <h1 className="font-display text-4xl sm:text-6xl font-semibold text-ivory tracking-tight leading-none mb-3">
                        Our Culinary <span className="italic text-gold-400">Art</span>
                    </h1>
                    <p className="text-stone text-base sm:text-lg max-w-xl">
                        Curated dishes crafted daily by our Michelin-trained brigade.
                    </p>
                </div>

                {/* Category Pills with Sliding Active Indicator */}
                <div
                    role="tablist"
                    aria-label="Menu categories"
                    className="flex gap-1.5 max-w-full overflow-x-auto scrollbar-hide bg-obsidian-900/70 border border-[var(--border-subtle)] rounded-full p-1.5"
                >
                    {CATEGORIES.map(cat => {
                        const isActive = activeCategory === cat;
                        return (
                            <button
                                key={cat}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setActiveCategory(cat)}
                                className={`relative min-h-[44px] px-5 py-2 rounded-full text-xs uppercase tracking-[0.14em] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                                    isActive ? 'text-obsidian-950' : 'text-stone hover:text-ivory'
                                }`}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="menu-category-pill"
                                        transition={SPRING_TACTILE}
                                        className="absolute inset-0 rounded-full bg-gold-400 shadow-[var(--shadow-glow)] -z-10"
                                    />
                                )}
                                <span className="relative z-10">{cat}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {[1, 2, 3, 4, 5, 6].map(n => (
                        <EditorialSkeleton key={n} className="h-[420px]" />
                    ))}
                </div>
            ) : filteredItems.length === 0 ? (
                <div className="bg-obsidian-900 border border-[var(--border-subtle)] rounded-[var(--radius-lg)] p-16 text-center">
                    <p className="font-display text-2xl text-ivory mb-2">No dishes in this category yet</p>
                    <p className="text-stone text-sm">Select another course filter above to explore our menu.</p>
                </div>
            ) : (
                <motion.div
                    layout={!shouldReduceMotion}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredItems.map((item, idx) => (
                            <ProductCard key={item.id} item={item} index={idx} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            )}

            <StickyMobileCTABar
                cartCount={cart.length}
                primaryLabel={cart.length > 0 ? `View Bag (${cart.length})` : 'Open Your Bag'}
            />
        </div>
    );
}
