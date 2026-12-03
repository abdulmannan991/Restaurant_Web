"use client"

import Link from 'next/link';
import { User, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { SculptedClocheIcon, SculptedSparkleIcon } from '@/components/ui/SculptedIcons';

const MARQUEE_ITEMS = [
    'Seasonal Tasting Menu',
    'Three Michelin Stars',
    'Locally Foraged Sage',
    'Woodfire & Cellar',
    'Fine Dining Redefined',
    'Private Dining Rooms',
];

export default function Footer() {
    return (
        <footer className="relative bg-obsidian-950 border-t border-[var(--border-subtle)] overflow-hidden">
            {/* Final Editorial CTA Band */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-14">
                <div className="rounded-[var(--radius-lg)] bg-gradient-to-br from-obsidian-900 via-obsidian-900 to-sage-900/45 border border-[var(--border-gold)] p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                    <div className="max-w-xl">
                        <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-gold-400 font-semibold mb-3">
                            <SculptedSparkleIcon size={16} /> Evening Seating Open
                        </div>
                        <h2 className="font-display text-3xl sm:text-5xl font-semibold text-ivory leading-[1.05] tracking-tight">
                            Reserve your place at our <span className="italic text-gold-400">table.</span>
                        </h2>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                        <Link
                            href="/menu"
                            className="min-h-[48px] px-7 py-3.5 rounded-full bg-gold-500 hover:bg-gold-400 text-obsidian-950 font-bold text-xs uppercase tracking-[0.16em] inline-flex items-center gap-2 shadow-[var(--shadow-glow)] transition-colors"
                        >
                            Explore Menu <ArrowUpRight size={16} />
                        </Link>
                        <Link
                            href="/contact"
                            className="min-h-[48px] px-7 py-3.5 rounded-full border border-[var(--border-gold)] hover:border-gold-400 text-ivory font-semibold text-xs uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
                        >
                            Book a Table
                        </Link>
                    </div>
                </div>
            </div>

            {/* Animated Marquee Strip */}
            <div className="border-y border-[var(--border-subtle)] bg-obsidian-900/40 py-4 overflow-hidden select-none">
                <div className="flex w-max animate-marquee">
                    {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-6 px-6">
                            <span className="font-display italic text-lg sm:text-xl text-stone whitespace-nowrap">
                                {item}
                            </span>
                            <span className="text-gold-400 text-xs" aria-hidden="true">✦</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Colophon Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
                    <div>
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-9 h-9 rounded-xl bg-obsidian-900 border border-[var(--border-gold)] flex items-center justify-center">
                                <SculptedClocheIcon size={22} />
                            </div>
                            <span className="font-display text-lg font-semibold text-ivory">
                                Savory <span className="italic text-gold-400">&amp;</span> Sage
                            </span>
                        </div>
                        <p className="text-stone text-sm leading-relaxed">
                            The pinnacle of taste and elegance. Classical French craft blended with seasonal botanicals since 1999.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400 mb-5">
                            Quick Links
                        </h3>
                        <ul className="space-y-3 text-sm text-stone">
                            <li>
                                <Link href="/about" className="hover:text-ivory transition-colors inline-flex items-center gap-1.5 py-1">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/menu" className="hover:text-ivory transition-colors inline-flex items-center gap-1.5 py-1">
                                    Our Menu
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-ivory transition-colors inline-flex items-center gap-1.5 py-1">
                                    Contact &amp; Reservations
                                </Link>
                            </li>
                            <li>
                                <Link href="/cart" className="hover:text-ivory transition-colors inline-flex items-center gap-1.5 py-1">
                                    Your Bag
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400 mb-5">
                            Concierge &amp; Hours
                        </h3>
                        <ul className="space-y-4 text-sm text-stone">
                            <li className="flex items-start gap-3">
                                <MapPin size={16} className="text-gold-400 shrink-0 mt-0.5" />
                                <span>123 Gourmet St, Food City, FC 12345</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Clock size={16} className="text-sage-300 shrink-0 mt-0.5" />
                                <span>09:00 AM – 11:00 PM Daily</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400 mb-5">
                            Guest Access
                        </h3>
                        <p className="text-xs text-stone leading-relaxed mb-4">
                            Sign up to place dine-in, takeaway, or delivery orders, or contact admin for kitchen dashboard access.
                        </p>
                        <Link
                            href="/auth/login"
                            aria-label="Sign in to account"
                            className="inline-flex items-center gap-2.5 px-4 min-h-[44px] rounded-full bg-obsidian-900 border border-[var(--border-subtle)] hover:border-[var(--border-gold)] text-xs font-semibold text-ivory transition-colors"
                        >
                            <User size={14} className="text-gold-400" />
                            <span>Member Sign In</span>
                        </Link>
                    </div>
                </div>

                {/* Oversized Editorial Wordmark */}
                <div className="py-6 border-t border-[var(--border-subtle)] overflow-hidden">
                    <div
                        aria-hidden="true"
                        className="font-display font-semibold tracking-tight leading-[0.88] text-[clamp(2.15rem,10.5vw,9.5rem)] text-ivory/90 select-none text-center"
                    >
                        SAVORY <span className="italic text-stroke-gold">&amp;</span> SAGE
                    </div>
                </div>

                <div className="pt-8 border-t border-[var(--border-subtle)] flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-[#7a7267] font-semibold uppercase tracking-[0.18em]">
                    <p>&copy; 2026 Savory &amp; Sage Restaurant Group</p>
                    <div className="flex gap-8">
                        <span className="hover:text-stone transition-colors cursor-pointer">Privacy Policy</span>
                        <span className="hover:text-stone transition-colors cursor-pointer">Terms of Service</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
