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
    const { cart, qrTableNumber } = useApp();
    const shouldReduceMotion = useReducedMotion();
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredItems = menuItems.filter(item =>
        activeCategory === "All" || item.category === activeCategory
    );

    return (
        <div className="bg-[#FBF7EF] text-[#1E1A16] pt-28 sm:pt-36 pb-28 md:pb-24 px-4 sm:px-6 min-h-screen">
            <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-8 pb-8 border-b border-[rgba(30,26,22,0.10)]">
                <div>
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                        <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#B4521F] font-semibold">
                            <SculptedClocheIcon size={18} />
                            <span>Seasonal Carte</span>
                        </div>
                        {qrTableNumber && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E4ECE3] text-[#3F5A46] font-mono text-[11px] font-bold uppercase tracking-wider">
                                Table #{qrTableNumber} • QR Active
                            </span>
                        )}
                    </div>
                    <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#1E1A16] tracking-tight leading-none mb-3">
                        Our Culinary <span className="italic text-[#B4521F]">Art</span>
                    </h1>
                    <p className="text-[#6B6358] text-base sm:text-lg max-w-xl">
                        Curated dishes crafted daily by our Michelin-trained brigade.
                    </p>
                </div>

                {/* Category Pills with Sliding Active Indicator */}
                <div
                    role="tablist"
                    aria-label="Menu categories"
                    className="flex gap-1.5 max-w-full overflow-x-auto scrollbar-hide bg-[#FFFFFF] border border-[rgba(30,26,22,0.10)] rounded-full p-1.5 shadow-sm"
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
                                    isActive ? 'text-white' : 'text-[#6B6358] hover:text-[#1E1A16]'
                                }`}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="menu-category-pill"
                                        transition={SPRING_TACTILE}
                                        className="absolute inset-0 rounded-full bg-[#B4521F] shadow-[var(--shadow-cta)]"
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
                <div className="bg-white border border-[rgba(30,26,22,0.10)] rounded-[var(--radius-lg)] p-16 text-center shadow-[var(--shadow-card)]">
                    <p className="font-display text-2xl text-[#1E1A16] mb-2">No dishes in this category yet</p>
                    <p className="text-[#6B6358] text-sm">Select another course filter above to explore our menu.</p>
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
        </div>
    );
}
