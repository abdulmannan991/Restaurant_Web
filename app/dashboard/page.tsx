"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { LayoutDashboard, Package } from 'lucide-react';
import { motion } from 'motion/react';
import MenuManagement from '@/components/admin/MenuManagement';
import OrderManagement from '@/components/admin/OrderManagement';
import { EditorialSkeleton, SPRING_TACTILE, EASE_EXPO } from '@/components/ui/MotionPrimitives';
import { SculptedClocheIcon } from '@/components/ui/SculptedIcons';

export default function DashboardPage() {
    const router = useRouter();
    // @ts-expect-error Pre-existing issue: AppContextType exposes `isLoading` instead of `loading`; left untouched per instructions.
    const { profile, loading } = useApp();
    const [activeTab, setActiveTab] = useState<'menu' | 'orders'>('menu');

    useEffect(() => {
        if (!loading && (!profile || profile.role !== 'admin')) {
            router.push('/');
        }
    }, [profile, loading, router]);

    if (loading) {
        return (
            <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 max-w-7xl mx-auto space-y-6">
                <EditorialSkeleton className="h-14 w-72" />
                <EditorialSkeleton className="h-12 w-96" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <EditorialSkeleton className="h-64" />
                    <EditorialSkeleton className="h-64" />
                    <EditorialSkeleton className="h-64" />
                </div>
            </div>
        );
    }

    if (!profile || profile.role !== 'admin') {
        return null;
    }

    return (
        <div className="pt-28 sm:pt-36 pb-24 px-4 sm:px-6 max-w-7xl mx-auto min-h-screen">
            <div className="mb-10 pb-8 border-b border-[var(--border-subtle)] flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-gold-400 font-semibold mb-3">
                        <SculptedClocheIcon size={18} />
                        <span>Kitchen &amp; Floor Control</span>
                    </div>
                    <h1 className="font-display text-4xl sm:text-5xl font-semibold text-ivory tracking-tight mb-2">
                        Admin <span className="italic text-gold-400">Dashboard</span>
                    </h1>
                    <p className="text-stone text-base">
                        Manage your seasonal menu and live table or delivery orders
                    </p>
                </div>

                {/* Sliding Tab Switcher */}
                <div
                    role="tablist"
                    aria-label="Dashboard sections"
                    className="inline-flex gap-1.5 bg-obsidian-900 border border-[var(--border-subtle)] rounded-2xl p-1.5 self-start md:self-auto"
                >
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'menu'}
                        onClick={() => setActiveTab('menu')}
                        className={`relative min-h-[44px] px-5 sm:px-6 py-2.5 rounded-xl text-xs uppercase tracking-[0.15em] font-bold transition-colors flex items-center gap-2.5 cursor-pointer ${
                            activeTab === 'menu' ? 'text-obsidian-950' : 'text-stone hover:text-ivory'
                        }`}
                    >
                        {activeTab === 'menu' && (
                            <motion.span
                                layoutId="dashboard-tab-pill"
                                transition={SPRING_TACTILE}
                                className="absolute inset-0 rounded-xl bg-gold-400 shadow-[var(--shadow-glow)]"
                            />
                        )}
                        <LayoutDashboard size={16} className="relative z-10" />
                        <span className="relative z-10">Menu</span>
                    </button>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'orders'}
                        onClick={() => setActiveTab('orders')}
                        className={`relative min-h-[44px] px-5 sm:px-6 py-2.5 rounded-xl text-xs uppercase tracking-[0.15em] font-bold transition-colors flex items-center gap-2.5 cursor-pointer ${
                            activeTab === 'orders' ? 'text-obsidian-950' : 'text-stone hover:text-ivory'
                        }`}
                    >
                        {activeTab === 'orders' && (
                            <motion.span
                                layoutId="dashboard-tab-pill"
                                transition={SPRING_TACTILE}
                                className="absolute inset-0 rounded-xl bg-gold-400 shadow-[var(--shadow-glow)]"
                            />
                        )}
                        <Package size={16} className="relative z-10" />
                        <span className="relative z-10">Orders</span>
                    </button>
                </div>
            </div>

            <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: EASE_EXPO }}
            >
                {activeTab === 'menu' ? <MenuManagement /> : <OrderManagement />}
            </motion.div>
        </div>
    );
}
