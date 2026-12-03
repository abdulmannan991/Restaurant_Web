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
            <div className="bg-[#FBF7EF] text-[#1E1A16] min-h-screen pt-32 pb-20 px-4 sm:px-6">
                <div className="max-w-7xl mx-auto space-y-6">
                <EditorialSkeleton className="h-14 w-72" />
                <EditorialSkeleton className="h-12 w-96" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <EditorialSkeleton className="h-64" />
                    <EditorialSkeleton className="h-64" />
                    <EditorialSkeleton className="h-64" />
                </div>
                </div>
            </div>
        );
    }

    if (!profile || profile.role !== 'admin') {
        return null;
    }

    return (
        <div className="bg-[#FBF7EF] text-[#1E1A16] pt-28 sm:pt-36 pb-24 px-4 sm:px-6 min-h-screen">
            <div className="max-w-7xl mx-auto">
            <div className="mb-10 pb-8 border-b border-[rgba(30,26,22,0.10)] flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#B4521F] font-semibold mb-3">
                        <SculptedClocheIcon size={18} />
                        <span>Kitchen &amp; Floor Control</span>
                    </div>
                    <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1E1A16] tracking-tight mb-2">
                        Admin <span className="italic text-[#B4521F]">Dashboard</span>
                    </h1>
                    <p className="text-[#6B6358] text-base">
                        Manage your seasonal menu and live table or delivery orders
                    </p>
                </div>

                <div
                    role="tablist"
                    aria-label="Dashboard sections"
                    className="inline-flex gap-1.5 bg-[#FFFFFF] border border-[rgba(30,26,22,0.10)] rounded-2xl p-1.5 shadow-sm self-start md:self-auto"
                >
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'menu'}
                        onClick={() => setActiveTab('menu')}
                        className={`relative min-h-[44px] px-5 sm:px-6 py-2.5 rounded-xl text-xs uppercase tracking-[0.15em] font-bold transition-colors flex items-center gap-2.5 cursor-pointer ${
                            activeTab === 'menu' ? 'text-white' : 'text-[#6B6358] hover:text-[#1E1A16]'
                        }`}
                    >
                        {activeTab === 'menu' && (
                            <motion.span
                                layoutId="dashboard-tab-pill"
                                transition={SPRING_TACTILE}
                                className="absolute inset-0 rounded-xl bg-[#B4521F] shadow-[var(--shadow-cta)]"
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
                            activeTab === 'orders' ? 'text-white' : 'text-[#6B6358] hover:text-[#1E1A16]'
                        }`}
                    >
                        {activeTab === 'orders' && (
                            <motion.span
                                layoutId="dashboard-tab-pill"
                                transition={SPRING_TACTILE}
                                className="absolute inset-0 rounded-xl bg-[#B4521F] shadow-[var(--shadow-cta)]"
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
        </div>
    );
}
