"use client"

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, X, Utensils, Truck, CheckCircle, Package, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/context/ToastContext';
import CheckoutModal from './CheckoutModal';
import {
    EditorialInput,
    EditorialLabel,
    MagneticButton,
    RollingNumber,
    EASE_EXPO,
    SPRING_TACTILE,
} from '@/components/ui/MotionPrimitives';
import { SculptedSealCheckIcon } from '@/components/ui/SculptedIcons';

const CONFETTI_OFFSETS = [
    { x: -110, y: -70, color: '#B4521F' },
    { x: 115, y: -65, color: '#3F5A46' },
    { x: -85, y: 65, color: '#D9A441' },
    { x: 90, y: 72, color: '#B4521F' },
    { x: 0, y: -110, color: '#6F8B74' },
    { x: -135, y: 5, color: '#D9A441' },
    { x: 135, y: 12, color: '#3F5A46' },
    { x: 45, y: -95, color: '#F3D9CF' },
];

export default function CartView() {
    const { cart, removeFromCart, placeOrder, user } = useApp();
    const { showToast } = useToast();
    const shouldReduceMotion = useReducedMotion();

    const [showCheckoutModal, setShowCheckoutModal] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [guestName, setGuestName] = useState('');
    const [confirmedMeta, setConfirmedMeta] = useState<{ serviceType?: string; tableNumber?: string }>({});
    const [mobileSummaryOpen, setMobileSummaryOpen] = useState(true);

    // Calculate subtotal with discounts
    const subtotal = cart.reduce((acc, curr) => {
        const finalPrice = curr.discount
            ? curr.price * (1 - curr.discount / 100)
            : curr.price;
        return acc + (finalPrice * curr.quantity);
    }, 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    const serviceType = cart[0]?.serviceType;
    const tableNumber = cart[0]?.tableNumber;

    const handlePlaceOrder = async () => {
        if (serviceType === 'Online Delivery') {
            setShowCheckoutModal(true);
            return;
        }

        setIsSubmitting(true);
        try {
            const snapshot = { serviceType, tableNumber };
            await placeOrder(undefined, guestName);
            setConfirmedMeta(snapshot);
            setOrderPlaced(true);
            showToast('Order placed successfully!', 'success');
        } catch (err: unknown) {
            showToast(err instanceof Error ? err.message : 'Failed to place order', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCheckoutSubmit = async (deliveryInfo: { name: string; phone: string; address: string }) => {
        setIsSubmitting(true);
        try {
            const snapshot = { serviceType, tableNumber };
            await placeOrder(deliveryInfo);
            setShowCheckoutModal(false);
            setConfirmedMeta(snapshot);
            setOrderPlaced(true);
            showToast('Order placed successfully!', 'success');
        } catch (err: unknown) {
            showToast(err instanceof Error ? err.message : 'Failed to place order', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (orderPlaced) {
        const confirmedService = confirmedMeta.serviceType || serviceType;
        const confirmedTable = confirmedMeta.tableNumber || tableNumber;
        return (
            <div className="bg-[#FBF7EF] text-[#1E1A16] pt-32 pb-20 px-4 min-h-screen flex items-center justify-center">
                <div className="max-w-3xl mx-auto w-full">
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={SPRING_TACTILE}
                    className="relative w-full bg-[#FFFFFF] border border-[rgba(30,26,22,0.12)] rounded-[var(--radius-lg)] p-10 sm:p-16 text-center shadow-[var(--shadow-card)] overflow-hidden"
                >
                    <div className="relative w-24 h-24 mx-auto mb-8 flex items-center justify-center">
                        {!shouldReduceMotion && (
                            <>
                                <motion.div
                                    aria-hidden="true"
                                    initial={{ scale: 0.7, opacity: 0.8 }}
                                    animate={{ scale: 1.9, opacity: 0 }}
                                    transition={{ duration: 1.1, ease: EASE_EXPO }}
                                    className="absolute inset-0 rounded-full border-2 border-[#3F5A46]"
                                />
                                {CONFETTI_OFFSETS.map((dot, idx) => (
                                    <motion.span
                                        key={idx}
                                        aria-hidden="true"
                                        initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                                        animate={{ x: dot.x, y: dot.y, scale: 0.2, opacity: 0 }}
                                        transition={{ duration: 0.9, delay: 0.06, ease: EASE_EXPO }}
                                        style={{ backgroundColor: dot.color }}
                                        className="absolute w-2.5 h-2.5 rounded-full"
                                    />
                                ))}
                            </>
                        )}
                        <motion.div
                            initial={shouldReduceMotion ? false : { scale: 0.4, rotate: -20 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={SPRING_TACTILE}
                        >
                            <SculptedSealCheckIcon size={76} />
                        </motion.div>
                    </div>

                    <span className="text-[11px] uppercase tracking-[0.24em] text-[#3F5A46] font-semibold block mb-2">
                        Kitchen Notified
                    </span>
                    <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1E1A16] mb-4">
                        Order Confirmed
                    </h1>

                    {confirmedService === 'Dine-in' && confirmedTable && (
                        <p className="text-[#6B6358] text-lg mb-8">
                            Your order will be served at <span className="text-[#B4521F] font-mono font-bold">Table #{confirmedTable}</span> soon.
                        </p>
                    )}

                    {confirmedService === 'Online Delivery' && (
                        <p className="text-[#6B6358] text-lg mb-8">
                            You will receive your order soon! We&apos;ll notify you when it&apos;s on the way.
                        </p>
                    )}

                    {confirmedService === 'Takeaway' && (
                        <p className="text-[#6B6358] text-lg mb-8">
                            Your order is being prepared. Please collect it from the counter soon.
                        </p>
                    )}

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                        <Link href="/menu">
                            <MagneticButton variant="primary" className="w-full sm:w-auto px-8 py-4 text-xs uppercase tracking-[0.18em] font-bold">
                                Order More
                            </MagneticButton>
                        </Link>
                        <Link href="/">
                            <MagneticButton variant="ghost" className="w-full sm:w-auto px-8 py-4 text-xs uppercase tracking-[0.18em] font-semibold">
                                Go Home
                            </MagneticButton>
                        </Link>
                    </div>
                </motion.div>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="bg-[#FBF7EF] text-[#1E1A16] pt-28 sm:pt-36 pb-24 px-4 sm:px-6 min-h-screen">
                <div className="max-w-7xl mx-auto">
                <div className="mb-10 pb-6 border-b border-[rgba(30,26,22,0.10)] flex items-end justify-between gap-4">
                    <div>
                        <span className="text-[11px] uppercase tracking-[0.22em] text-[#B4521F] font-semibold block mb-2">
                            Table Selection
                        </span>
                        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1E1A16] tracking-tight">
                            Your <span className="italic text-[#B4521F]">Selection</span>
                        </h1>
                    </div>
                    {cart.length > 0 && (
                        <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#6B6358]">
                            {cart.length} {cart.length === 1 ? 'Course' : 'Courses'}
                        </span>
                    )}
                </div>

                {cart.length === 0 ? (
                    <div className="bg-[#FFFFFF] border border-[rgba(30,26,22,0.10)] rounded-[var(--radius-lg)] p-12 sm:p-20 text-center shadow-[var(--shadow-card)]">
                        <div className="w-20 h-20 bg-[#F4EEDF] border border-[rgba(30,26,22,0.10)] rounded-full flex items-center justify-center mx-auto mb-6 text-[#B4521F]">
                            <ShoppingBag size={30} />
                        </div>
                        <h2 className="font-display text-3xl font-semibold text-[#1E1A16] mb-3">Your bag is empty</h2>
                        <p className="text-[#6B6358] mb-8 max-w-md mx-auto">
                            Looks like you haven&apos;t made your choice yet. Explore our seasonal tasting menu.
                        </p>
                        <Link href="/menu">
                            <MagneticButton variant="primary" className="px-8 py-4 text-xs uppercase tracking-[0.18em] font-bold">
                                Browse Menu
                            </MagneticButton>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                        <div className="lg:col-span-7 xl:col-span-8 space-y-5">
                            <AnimatePresence mode="popLayout">
                                {cart.map((item, i) => {
                                    const finalPrice = item.discount
                                        ? item.price * (1 - item.discount / 100)
                                        : item.price;

                                    return (
                                        <motion.div
                                            key={`${item.id}-${item.serviceType}-${i}`}
                                            layout={!shouldReduceMotion}
                                            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={shouldReduceMotion ? undefined : { opacity: 0, x: -30, scale: 0.96 }}
                                            transition={{ duration: 0.3, ease: EASE_EXPO }}
                                            className="bg-[#FFFFFF] border border-[rgba(30,26,22,0.10)] hover:border-[rgba(180,82,31,0.3)] rounded-[var(--radius-md)] p-5 sm:p-6 flex gap-4 sm:gap-5 shadow-[var(--shadow-card)] transition-colors"
                                        >
                                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 relative editorial-photo">
                                                <Image
                                                    src={item.image}
                                                    alt={item.name}
                                                    fill
                                                    unoptimized
                                                    sizes="96px"
                                                    className="object-cover"
                                                />
                                                {item.discount ? (
                                                    <div className="absolute top-1.5 right-1.5 z-10 bg-[#B4521F] text-white px-2 py-0.5 rounded-full font-mono text-[10px] font-bold">
                                                        -{item.discount}%
                                                    </div>
                                                ) : null}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-start gap-3 mb-1.5">
                                                    <h3 className="font-display text-xl font-semibold text-[#1E1A16] truncate">
                                                        {item.name}
                                                    </h3>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeFromCart(i)}
                                                        aria-label={`Remove ${item.name} from bag`}
                                                        className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-[#6B6358] hover:text-[#B8332A] hover:bg-[#F3D9CF]/60 transition cursor-pointer"
                                                    >
                                                        <X size={18} />
                                                    </button>
                                                </div>
                                                <div className="text-xs font-semibold text-[#3F5A46] mb-3 flex flex-wrap items-center gap-2 uppercase tracking-wider">
                                                    {item.serviceType === 'Dine-in' ? (
                                                        <Utensils size={13} />
                                                    ) : item.serviceType === 'Online Delivery' ? (
                                                        <Truck size={13} />
                                                    ) : (
                                                        <Package size={13} />
                                                    )}
                                                    <span>{item.serviceType}</span>
                                                    {item.tableNumber && (
                                                        <span className="text-[#6B6358] font-mono">• Table #{item.tableNumber}</span>
                                                    )}
                                                </div>
                                                <div className="flex justify-between items-center pt-2 border-t border-[rgba(30,26,22,0.08)]">
                                                    <div className="font-mono text-xs text-[#6B6358]">
                                                        QTY: <span className="text-[#1E1A16] font-bold">{item.quantity}</span>
                                                    </div>
                                                    <div className="flex items-baseline gap-2.5">
                                                        {item.discount ? (
                                                            <span className="font-mono text-xs text-[#6B6358] line-through tabular-nums">
                                                                Rs {(item.price * item.quantity).toFixed(2)}
                                                            </span>
                                                        ) : null}
                                                        <div className="font-mono text-lg sm:text-xl font-bold text-[#1E1A16] tabular-nums">
                                                            Rs {(finalPrice * item.quantity).toFixed(2)}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>
                        </div>

                        <div className="lg:col-span-5 xl:col-span-4">
                            <div className="bg-[#FFFFFF] border border-[rgba(30,26,22,0.12)] rounded-[var(--radius-lg)] p-6 sm:p-8 lg:sticky lg:top-28 shadow-[var(--shadow-card)]">
                                <button
                                    type="button"
                                    onClick={() => setMobileSummaryOpen((o) => !o)}
                                    className="w-full lg:pointer-events-none flex items-center justify-between text-left pb-4 border-b border-[rgba(30,26,22,0.08)] mb-6 cursor-pointer lg:cursor-default"
                                >
                                    <h2 className="font-display text-2xl font-semibold text-[#1E1A16]">
                                        Order Summary
                                    </h2>
                                    <ChevronDown
                                        size={18}
                                        className={`lg:hidden text-[#B4521F] transition-transform ${
                                            mobileSummaryOpen ? 'rotate-180' : ''
                                        }`}
                                    />
                                </button>

                                <div className={`${mobileSummaryOpen ? 'block' : 'hidden'} lg:block space-y-4 mb-6`}>
                                    <div className="flex justify-between text-[#6B6358] text-sm">
                                        <span>Subtotal</span>
                                        <span className="text-[#1E1A16] font-mono font-medium tabular-nums">
                                            Rs {subtotal.toFixed(2)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-[#6B6358] text-sm">
                                        <span>Service Tax (10%)</span>
                                        <span className="text-[#1E1A16] font-mono font-medium tabular-nums">
                                            Rs {tax.toFixed(2)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-baseline text-[#1E1A16] pt-4 border-t border-[rgba(30,26,22,0.08)]">
                                        <span className="text-base font-semibold">Total</span>
                                        <RollingNumber value={total} className="text-2xl font-bold text-[#B4521F]" />
                                    </div>
                                </div>

                                {!user && serviceType !== 'Online Delivery' && (
                                    <div className="mb-5">
                                        <EditorialLabel>Your Name (Optional Guest Order)</EditorialLabel>
                                        <EditorialInput
                                            type="text"
                                            value={guestName}
                                            onChange={(e) => setGuestName(e.target.value)}
                                            placeholder={
                                                tableNumber
                                                    ? `Guest at Table #${tableNumber}`
                                                    : 'Enter your name for pickup'
                                            }
                                        />
                                    </div>
                                )}

                                {!user && (
                                    <p className="text-xs text-[#6B6358] mb-4 text-center">
                                        Ordering as a guest •{' '}
                                        <Link href="/auth/login" className="text-[#B4521F] font-bold underline">
                                            Sign in
                                        </Link>{' '}
                                        (optional)
                                    </p>
                                )}

                                <button
                                    type="button"
                                    onClick={handlePlaceOrder}
                                    disabled={isSubmitting}
                                    className="w-full min-h-[52px] py-4 rounded-full font-bold text-xs uppercase tracking-[0.18em] transition flex items-center justify-center gap-2.5 bg-[#B4521F] hover:bg-[#964116] text-white shadow-[var(--shadow-cta)] cursor-pointer disabled:opacity-60"
                                >
                                    <CheckCircle size={18} />
                                    <span>{isSubmitting ? 'Placing Order...' : 'Complete Order'}</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
                </div>
            </div>

            <CheckoutModal
                isOpen={showCheckoutModal}
                onClose={() => setShowCheckoutModal(false)}
                onSubmit={handleCheckoutSubmit}
                total={total}
            />
        </>
    );
}
