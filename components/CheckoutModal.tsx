"use client"

import { useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EditorialInput, EditorialLabel, MagneticButton, SPRING_TACTILE, EASE_EXPO } from '@/components/ui/MotionPrimitives';
import { SculptedClocheIcon } from '@/components/ui/SculptedIcons';

interface CheckoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (deliveryInfo: { name: string; phone: string; address: string }) => void;
    total: number;
}

export default function CheckoutModal({ isOpen, onClose, onSubmit, total }: CheckoutModalProps) {
    const shouldReduceMotion = useReducedMotion();
    const [formData, setFormData] = useState({ name: '', phone: '', address: '' });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
        setFormData({ name: '', phone: '', address: '' });
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: EASE_EXPO }}
                    data-lenis-prevent
                    className="fixed inset-0 bg-[#1E1A16]/55 backdrop-blur-md z-50 flex items-center justify-center p-4"
                >
                    <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.94, y: 10 }}
                        transition={SPRING_TACTILE}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="checkout-modal-title"
                        className="bg-[#FFFFFF] border border-[rgba(30,26,22,0.12)] rounded-[var(--radius-lg)] p-6 sm:p-10 max-w-md w-full shadow-[var(--shadow-card)] max-h-[90vh] overflow-y-auto"
                    >
                        <div className="flex items-center justify-between mb-7">
                            <div className="flex items-center gap-3.5">
                                <div className="w-12 h-12 bg-[#FBF7EF] border border-[rgba(30,26,22,0.10)] rounded-2xl flex items-center justify-center">
                                    <SculptedClocheIcon size={26} />
                                </div>
                                <div>
                                    <h2 id="checkout-modal-title" className="font-display text-2xl font-semibold text-[#1E1A16]">
                                        Delivery Details
                                    </h2>
                                    <p className="text-[#6B6358] text-xs uppercase tracking-[0.16em]">
                                        Complete your order
                                    </p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Close delivery details"
                                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#6B6358] hover:text-[#1E1A16] hover:bg-[#F4EEDF] transition cursor-pointer"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <EditorialLabel>Full Name</EditorialLabel>
                                <EditorialInput
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <EditorialLabel>Phone Number</EditorialLabel>
                                <EditorialInput
                                    type="tel"
                                    required
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    placeholder="+1 (555) 123-4567"
                                />
                            </div>

                            <div>
                                <EditorialLabel>Delivery Address</EditorialLabel>
                                <textarea
                                    required
                                    rows={3}
                                    value={formData.address}
                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                    className="w-full bg-[#FBF7EF] border border-[rgba(30,26,22,0.14)] rounded-[var(--radius-sm)] px-4 py-3 text-[#1E1A16] placeholder:text-[#8E8579] focus:outline-none focus:border-[#B4521F] focus:ring-2 focus:ring-[#B4521F]/20 transition resize-none"
                                    placeholder="123 Main St, Apt 4B, City"
                                />
                            </div>

                            <div className="bg-[#F4EEDF] border border-[rgba(30,26,22,0.10)] rounded-2xl p-4 flex items-center justify-between">
                                <span className="text-[#6B6358] text-xs uppercase tracking-[0.16em] font-semibold">
                                    Total Amount
                                </span>
                                <span className="font-mono text-2xl font-bold text-[#B4521F] tabular-nums">
                                    Rs {total.toFixed(2)}
                                </span>
                            </div>

                            <MagneticButton
                                type="submit"
                                variant="primary"
                                className="w-full py-4 text-xs uppercase tracking-[0.18em] font-bold"
                            >
                                Place Order
                            </MagneticButton>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
