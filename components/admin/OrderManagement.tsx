"use client"

import { useEffect, useRef, useState } from 'react';
import {
    Package,
    CheckCircle,
    Utensils,
    Truck,
    MapPin,
    Phone,
    User,
    Volume2,
    VolumeX,
    RefreshCw,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/context/ToastContext';

function playKitchenChime() {
    if (typeof window === 'undefined') return;
    try {
        const AudioCtx =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;

        const ctx = new AudioCtx();
        const now = ctx.currentTime;

        // Soft two-tone kitchen service bell (A5 -> D6)
        const tones = [
            { freq: 880, start: 0, dur: 0.22 },
            { freq: 1174.66, start: 0.16, dur: 0.36 },
        ];

        tones.forEach(({ freq, start, dur }) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + start);
            gain.gain.setValueAtTime(0.001, now + start);
            gain.gain.exponentialRampToValueAtTime(0.16, now + start + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + start);
            osc.stop(now + start + dur + 0.02);
        });

        setTimeout(() => {
            ctx.close().catch(() => {});
        }, 900);
    } catch {
        // Ignore browser autoplay/AudioContext restrictions
    }
}

export default function OrderManagement() {
    const { orders, updateOrderStatus, refreshOrders } = useApp();
    const { showToast } = useToast();
    const [activeTab, setActiveTab] = useState<string>('all');
    const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
    const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

    const knownPendingIds = useRef<Set<string> | null>(null);

    // Poll every 10s for new incoming table / takeaway / delivery orders
    useEffect(() => {
        const interval = setInterval(() => {
            refreshOrders();
        }, 10000);
        return () => clearInterval(interval);
    }, [refreshOrders]);

    // Detect newly arrived pending orders & trigger chime + toast
    useEffect(() => {
        const pendingIds = orders.filter((o) => o.status === 'pending').map((o) => o.id);

        if (knownPendingIds.current === null) {
            if (orders.length > 0) {
                knownPendingIds.current = new Set(pendingIds);
            }
            return;
        }

        const hasNewOrder = pendingIds.some((id) => !knownPendingIds.current?.has(id));
        if (hasNewOrder) {
            if (soundEnabled) {
                playKitchenChime();
            }
            showToast('New kitchen order received!', 'info');
        }
        knownPendingIds.current = new Set(pendingIds);
    }, [orders, soundEnabled, showToast]);

    const handleManualRefresh = async () => {
        setIsRefreshing(true);
        await refreshOrders();
        setIsRefreshing(false);
    };

    const filteredOrders = orders
        .filter((order) => {
            if (activeTab === 'all') return order.status === 'pending';
            if (activeTab === 'online') return order.serviceType === 'Online Delivery' && order.status === 'pending';
            if (activeTab === 'dinein') return order.serviceType === 'Dine-in' && order.status === 'pending';
            if (activeTab === 'takeaway') return order.serviceType === 'Takeaway' && order.status === 'pending';
            if (activeTab === 'completed') return order.status === 'completed';
            return true;
        })
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const handleCompleteOrder = (orderId: string) => {
        updateOrderStatus(orderId, 'completed');
        showToast('Order marked as completed!', 'success');
    };

    const handleUncompleteOrder = (orderId: string) => {
        updateOrderStatus(orderId, 'pending');
        showToast('Order moved back to pending!', 'success');
    };

    const tabs = [
        {
            id: 'all',
            label: `All Pending (${orders.filter((o) => o.status === 'pending').length})`,
            Icon: null,
        },
        {
            id: 'dinein',
            label: `Dine-in (${orders.filter((o) => o.serviceType === 'Dine-in' && o.status === 'pending').length})`,
            Icon: Utensils,
        },
        {
            id: 'takeaway',
            label: `Takeaway (${orders.filter((o) => o.serviceType === 'Takeaway' && o.status === 'pending').length})`,
            Icon: Package,
        },
        {
            id: 'online',
            label: `Online Delivery (${orders.filter((o) => o.serviceType === 'Online Delivery' && o.status === 'pending').length})`,
            Icon: Truck,
        },
        {
            id: 'completed',
            label: `Completed (${orders.filter((o) => o.status === 'completed').length})`,
            Icon: CheckCircle,
        },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2.5 mb-1">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E4ECE3] text-[#3F5A46] font-mono text-[10px] font-bold uppercase tracking-wider">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#3F5A46] animate-pulse" />
                            Live 10s Sync
                        </span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1A16]">
                        Order Queue
                    </h2>
                    <p className="text-[#6B6358] text-sm">
                        Live kitchen dispatch across dine-in, takeaway, and delivery
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => {
                            const next = !soundEnabled;
                            setSoundEnabled(next);
                            if (next) playKitchenChime();
                        }}
                        aria-label={soundEnabled ? 'Mute order chime' : 'Enable order chime'}
                        className={`min-h-[44px] px-4 py-2 rounded-full border text-xs uppercase tracking-[0.14em] font-semibold inline-flex items-center gap-2 cursor-pointer transition ${
                            soundEnabled
                                ? 'bg-[#E4ECE3] border-[#3F5A46]/30 text-[#3F5A46]'
                                : 'bg-[#FFFFFF] border-[rgba(30,26,22,0.12)] text-[#6B6358]'
                        }`}
                    >
                        {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
                        <span>{soundEnabled ? 'Chime On' : 'Muted'}</span>
                    </button>

                    <button
                        type="button"
                        onClick={handleManualRefresh}
                        disabled={isRefreshing}
                        className="min-h-[44px] px-4 py-2 rounded-full bg-[#FFFFFF] border border-[rgba(30,26,22,0.12)] hover:border-[#B4521F] text-xs uppercase tracking-[0.14em] font-semibold text-[#1E1A16] inline-flex items-center gap-2 cursor-pointer transition disabled:opacity-50"
                    >
                        <RefreshCw size={15} className={isRefreshing ? 'animate-spin' : ''} />
                        <span>Refresh</span>
                    </button>
                </div>
            </div>

            <div className="flex gap-2.5 flex-wrap">
                {tabs.map(({ id, label, Icon }) => {
                    const isActive = activeTab === id;
                    const activeStyle =
                        id === 'completed'
                            ? 'bg-[#3F5A46] text-white border-[#3F5A46]'
                            : 'bg-[#B4521F] text-white border-[#B4521F] shadow-[var(--shadow-cta)]';

                    return (
                        <button
                            key={id}
                            type="button"
                            onClick={() => setActiveTab(id)}
                            className={`min-h-[44px] px-5 py-2 rounded-full text-xs uppercase tracking-[0.14em] font-semibold transition flex items-center gap-2 cursor-pointer border ${
                                isActive
                                    ? activeStyle
                                    : 'bg-[#FFFFFF] text-[#6B6358] border-[rgba(30,26,22,0.12)] hover:text-[#1E1A16] hover:border-[rgba(180,82,31,0.3)]'
                            }`}
                        >
                            {Icon && <Icon size={15} />}
                            <span>{label}</span>
                        </button>
                    );
                })}
            </div>

            {filteredOrders.length === 0 ? (
                <div className="bg-[#FFFFFF] border border-[rgba(30,26,22,0.10)] rounded-[var(--radius-lg)] p-16 text-center shadow-[var(--shadow-card)]">
                    <Package className="mx-auto text-[#6B6358]/60 mb-4" size={44} />
                    <p className="font-display text-2xl text-[#1E1A16] mb-1">No orders in this queue</p>
                    <p className="text-[#6B6358] text-sm">New orders will appear here automatically.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredOrders.map((order) => (
                        <div
                            key={order.id}
                            className="bg-[#FFFFFF] border border-[rgba(30,26,22,0.10)] hover:border-[rgba(180,82,31,0.3)] rounded-[var(--radius-md)] p-6 flex flex-col justify-between space-y-5 shadow-[var(--shadow-card)] transition-colors"
                        >
                            <div className="space-y-4">
                                <div className="flex items-start justify-between gap-2">
                                    <div>
                                        <div className="font-mono text-xs text-[#B4521F] font-bold uppercase tracking-wider mb-1">
                                            Order #{order.id.slice(-6)}
                                        </div>
                                        <div className="font-mono text-[11px] text-[#6B6358]">
                                            {new Date(order.createdAt).toLocaleString()}
                                        </div>
                                    </div>
                                    <div
                                        className={`px-3 py-1 rounded-full text-[11px] uppercase tracking-wider font-bold border ${
                                            order.status === 'completed'
                                                ? 'bg-[#E4ECE3] text-[#3F5A46] border-[#6F8B74]/40'
                                                : 'bg-[#F3D9CF]/70 text-[#B4521F] border-[#B4521F]/25'
                                        }`}
                                    >
                                        {order.status === 'completed' ? 'Completed' : 'Pending'}
                                    </div>
                                </div>

                                <div className="border-t border-[rgba(30,26,22,0.08)] pt-4 space-y-2.5">
                                    <div className="flex items-center gap-2 text-[#3F5A46] text-xs uppercase tracking-[0.16em] font-bold">
                                        {order.serviceType === 'Dine-in' ? (
                                            <Utensils size={14} />
                                        ) : order.serviceType === 'Online Delivery' ? (
                                            <Truck size={14} />
                                        ) : (
                                            <Package size={14} />
                                        )}
                                        <span>{order.serviceType}</span>
                                    </div>

                                    {order.tableNumber && (
                                        <div className="flex items-center gap-2 text-[#1E1A16] text-sm font-mono">
                                            <MapPin size={14} className="text-[#B4521F]" />
                                            <span>Table #{order.tableNumber}</span>
                                        </div>
                                    )}

                                    {order.deliveryInfo && (
                                        <div className="space-y-1.5 text-sm text-[#6B6358] bg-[#FBF7EF] border border-[rgba(30,26,22,0.08)] rounded-xl p-3">
                                            <div className="flex items-center gap-2 text-[#1E1A16] font-medium">
                                                <User size={13} className="text-[#B4521F] shrink-0" />
                                                <span>{order.deliveryInfo.name}</span>
                                            </div>
                                            <div className="flex items-center gap-2 font-mono text-xs">
                                                <Phone size={13} className="text-[#B4521F] shrink-0" />
                                                <span>{order.deliveryInfo.phone}</span>
                                            </div>
                                            <div className="flex items-start gap-2 text-xs">
                                                <MapPin size={13} className="text-[#B4521F] shrink-0 mt-0.5" />
                                                <span className="flex-1">{order.deliveryInfo.address}</span>
                                            </div>
                                        </div>
                                    )}

                                    <div className="text-[#6B6358] text-sm">
                                        <span className="font-semibold text-[#1E1A16]">Customer:</span> {order.userName}
                                    </div>
                                </div>

                                <div className="border-t border-[rgba(30,26,22,0.08)] pt-4 space-y-2">
                                    <div className="text-[10px] text-[#6B6358] font-bold uppercase tracking-[0.18em] mb-2">
                                        Items
                                    </div>
                                    {order.items.map((item, i) => (
                                        <div key={i} className="flex justify-between gap-3 text-sm">
                                            <span className="text-[#6B6358] truncate">
                                                <span className="font-mono text-[#1E1A16] font-semibold">
                                                    {item.quantity}x
                                                </span>{' '}
                                                {item.name}
                                            </span>
                                            <span className="font-mono text-[#1E1A16] font-semibold tabular-nums shrink-0">
                                                Rs {(item.price * item.quantity).toFixed(2)}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4 pt-2 border-t border-[rgba(30,26,22,0.08)]">
                                <div className="flex items-baseline justify-between">
                                    <span className="text-[#6B6358] text-xs uppercase tracking-[0.16em] font-semibold">
                                        Total
                                    </span>
                                    <span className="font-mono text-2xl font-bold text-[#B4521F] tabular-nums">
                                        Rs {order.total.toFixed(2)}
                                    </span>
                                </div>

                                {order.status === 'pending' ? (
                                    <button
                                        type="button"
                                        onClick={() => handleCompleteOrder(order.id)}
                                        className="w-full min-h-[44px] py-3 bg-[#3F5A46] hover:bg-[#2F4635] text-white text-xs uppercase tracking-[0.16em] font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
                                    >
                                        <CheckCircle size={16} />
                                        <span>Mark as Completed</span>
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => handleUncompleteOrder(order.id)}
                                        className="w-full min-h-[44px] py-3 bg-[#F4EEDF] hover:bg-[#EAE1CE] border border-[rgba(30,26,22,0.10)] text-[#1E1A16] text-xs uppercase tracking-[0.16em] font-bold rounded-xl transition cursor-pointer"
                                    >
                                        Move to Pending
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
