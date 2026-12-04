"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { LayoutDashboard, Package, Mail, QrCode } from 'lucide-react';
import { motion } from 'motion/react';
import MenuManagement from '@/components/admin/MenuManagement';
import OrderManagement from '@/components/admin/OrderManagement';
import InquiriesManagement from '@/components/admin/InquiriesManagement';
import QrGenerator from '@/components/admin/QrGenerator';
import { EditorialSkeleton, SPRING_TACTILE, EASE_EXPO } from '@/components/ui/MotionPrimitives';
import { SculptedClocheIcon } from '@/components/ui/SculptedIcons';

export default function DashboardPage() {
    const router = useRouter();
    const { profile, isLoading } = useApp();
    const [activeTab, setActiveTab] = useState<'menu' | 'orders' | 'inquiries' | 'qr'>('orders');

    useEffect(() => {
        if (!isLoading && (!profile || profile.role !== 'admin')) {
            router.push('/');
        }
    }, [profile, isLoading, router]);

    if (isLoading) {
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

    const tabs = [
        { id: 'orders' as const, label: 'Orders', Icon: Package },
        { id: 'menu' as const, label: 'Menu', Icon: LayoutDashboard },
        { id: 'qr' as const, label: 'Table QR', Icon: QrCode },
        { id: 'inquiries' as const, label: 'Inquiries', Icon: Mail },
    ];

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
                            Manage live table &amp; delivery orders, menu items, and guest inquiries
                        </p>
                    </div>

                    <div
                        role="tablist"
                        aria-label="Dashboard sections"
                        className="inline-flex flex-wrap gap-1.5 max-w-full bg-[#FFFFFF] border border-[rgba(30,26,22,0.10)] rounded-2xl p-1.5 shadow-sm self-start md:self-auto"
                    >
                        {tabs.map(({ id, label, Icon }) => {
                            const isActive = activeTab === id;
                            return (
                                <button
                                    key={id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveTab(id)}
                                    className={`relative min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl text-xs uppercase tracking-[0.15em] font-bold transition-colors flex items-center gap-2 cursor-pointer ${
                                        isActive ? 'text-white' : 'text-[#6B6358] hover:text-[#1E1A16]'
                                    }`}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="dashboard-tab-pill"
                                            transition={SPRING_TACTILE}
                                            className="absolute inset-0 rounded-xl bg-[#B4521F] shadow-[var(--shadow-cta)]"
                                        />
                                    )}
                                    <Icon size={16} className="relative z-10" />
                                    <span className="relative z-10">{label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease: EASE_EXPO }}
                >
                    {activeTab === 'orders' ? (
                        <OrderManagement />
                    ) : activeTab === 'menu' ? (
                        <MenuManagement />
                    ) : activeTab === 'qr' ? (
                        <QrGenerator />
                    ) : (
                        <InquiriesManagement />
                    )}
                </motion.div>
            </div>
        </div>
    );
}
