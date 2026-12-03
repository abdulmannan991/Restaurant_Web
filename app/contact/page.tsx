"use client"

import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useToast } from '@/context/ToastContext';
import { EditorialInput, EditorialLabel, MagneticButton, EASE_EXPO } from '@/components/ui/MotionPrimitives';
import { SculptedClocheIcon } from '@/components/ui/SculptedIcons';

const CONTACT_DETAILS = [
    {
        Icon: MapPin,
        label: 'Visit Us',
        lines: ['123 Gourmet Street', 'Food City, FC 12345'],
    },
    {
        Icon: Phone,
        label: 'Call Us',
        lines: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
    },
    {
        Icon: Mail,
        label: 'Email Us',
        lines: ['info@savoryandsage.com', 'reservations@savoryandsage.com'],
    },
    {
        Icon: Clock,
        label: 'Opening Hours',
        lines: ['Mon – Fri: 11:00 AM – 11:00 PM', 'Sat – Sun: 10:00 AM – 12:00 AM'],
    },
];

export default function ContactPage() {
    const { showToast } = useToast();
    const shouldReduceMotion = useReducedMotion();
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        showToast('Message sent! We\'ll get back to you soon.', 'success');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="pt-28 sm:pt-36 pb-24 px-4 sm:px-6 max-w-7xl mx-auto">
            <div className="mb-14 pb-8 border-b border-[var(--border-subtle)] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div>
                    <span className="text-[11px] uppercase tracking-[0.24em] text-gold-400 font-semibold block mb-3">
                        Concierge Desk
                    </span>
                    <h1 className="font-display text-5xl sm:text-7xl font-semibold text-ivory tracking-tight leading-[0.95]">
                        Get In <span className="italic text-gold-400">Touch</span>
                    </h1>
                </div>
                <p className="text-stone text-base sm:text-lg max-w-md">
                    Have questions or want to make a reservation? We&apos;d love to hear from you.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
                {/* Contact Form */}
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: EASE_EXPO }}
                    className="lg:col-span-7 bg-obsidian-900 border border-[var(--border-gold)] rounded-[var(--radius-lg)] p-7 sm:p-10 shadow-[var(--shadow-card)]"
                >
                    <div className="flex items-center gap-3 mb-7">
                        <div className="w-11 h-11 rounded-2xl bg-obsidian-950 border border-[var(--border-gold)] flex items-center justify-center">
                            <SculptedClocheIcon size={24} />
                        </div>
                        <h2 className="font-display text-3xl font-semibold text-ivory">
                            Send us a Message
                        </h2>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <EditorialLabel>Your Name</EditorialLabel>
                            <EditorialInput
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="John Doe"
                            />
                        </div>

                        <div>
                            <EditorialLabel>Email Address</EditorialLabel>
                            <EditorialInput
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                placeholder="john@example.com"
                            />
                        </div>

                        <div>
                            <EditorialLabel>Message</EditorialLabel>
                            <textarea
                                required
                                rows={5}
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="w-full bg-obsidian-950/90 border border-[var(--border-subtle)] rounded-[var(--radius-sm)] px-4 py-3 text-ivory placeholder:text-[#665f55] focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/40 transition resize-none"
                                placeholder="Tell us about your reservation date, party size, or inquiry..."
                            />
                        </div>

                        <MagneticButton
                            type="submit"
                            variant="primary"
                            className="w-full py-4 text-xs uppercase tracking-[0.18em] font-bold"
                        >
                            <Send size={16} />
                            <span>Send Message</span>
                        </MagneticButton>
                    </form>
                </motion.div>

                {/* Info Grid */}
                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
                    {CONTACT_DETAILS.map(({ Icon, label, lines }, idx) => (
                        <motion.div
                            key={label}
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE_EXPO }}
                            className="bg-obsidian-900 border border-[var(--border-subtle)] hover:border-[var(--border-gold)] rounded-[var(--radius-md)] p-6 sm:p-7 transition-colors shadow-[var(--shadow-card)] flex items-start gap-4"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-obsidian-950 border border-[var(--border-gold)] flex items-center justify-center shrink-0 text-gold-400">
                                <Icon size={22} />
                            </div>
                            <div>
                                <h3 className="font-display text-xl font-semibold text-ivory mb-1.5">
                                    {label}
                                </h3>
                                {lines.map((line) => (
                                    <p key={line} className="text-stone text-sm leading-relaxed">
                                        {line}
                                    </p>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
