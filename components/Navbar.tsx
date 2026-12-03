"use client"

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, LogOut, LayoutDashboard, Menu as MenuIcon, X, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useMotionValueEvent, useReducedMotion } from 'motion/react';
import { useApp } from '@/context/AppContext';
import { SculptedClocheIcon } from '@/components/ui/SculptedIcons';
import { EASE_EXPO, SPRING_TACTILE } from '@/components/ui/MotionPrimitives';

export default function Navbar() {
    const pathname = usePathname();
    const { user, profile, cart, logout } = useApp();
    const shouldReduceMotion = useReducedMotion();

    const [showLogoutMenu, setShowLogoutMenu] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isHidden, setIsHidden] = useState(false);

    const lastScrollY = useRef(0);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, 'change', (latest) => {
        const scrolled = latest > 36;
        if (scrolled !== isScrolled) setIsScrolled(scrolled);

        if (mobileMenuOpen || showLogoutMenu || shouldReduceMotion) {
            if (isHidden) setIsHidden(false);
            lastScrollY.current = latest;
            return;
        }

        const goingDown = latest > lastScrollY.current;
        if (latest > 140 && goingDown) {
            setIsHidden(true);
        } else if (!goingDown || latest <= 80) {
            setIsHidden(false);
        }
        lastScrollY.current = latest;
    });

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setMobileMenuOpen(false);
                setShowLogoutMenu(false);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, []);

    const handleLogout = () => {
        setIsLoggingOut(true);
        setTimeout(() => {
            logout();
            setIsLoggingOut(false);
            setShowLogoutMenu(false);
            setMobileMenuOpen(false);
        }, 1500);
    };

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/menu', label: 'Menu' },
        ...(profile?.role === 'admin'
            ? [{ href: '/dashboard', label: 'Dashboard', isAdmin: true }]
            : []),
    ];

    return (
        <>
            <motion.header
                initial={false}
                animate={{
                    y: isHidden ? -110 : 0,
                }}
                transition={{ duration: 0.34, ease: EASE_EXPO }}
                className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none"
            >
                <nav
                    aria-label="Primary navigation"
                    className={`pointer-events-auto max-w-7xl mx-auto transition-all duration-300 ease-[var(--ease-out-expo)] ${
                        isScrolled
                            ? 'h-16 px-4 sm:px-6 rounded-full bg-[var(--bg-glass)] backdrop-blur-xl border border-[var(--border-gold)] shadow-[var(--shadow-card)]'
                            : 'h-20 px-2 sm:px-4 rounded-2xl bg-transparent border border-transparent'
                    } flex items-center justify-between`}
                >
                    {/* Brand Wordmark */}
                    <Link
                        href="/"
                        className="flex items-center gap-3 group min-h-[44px]"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        <motion.div
                            whileHover={shouldReduceMotion ? undefined : { rotate: -6, scale: 1.06 }}
                            whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                            transition={SPRING_TACTILE}
                            className="w-10 h-10 rounded-xl bg-obsidian-900/90 border border-[var(--border-gold)] flex items-center justify-center shadow-[var(--shadow-glow)]"
                        >
                            <SculptedClocheIcon size={24} />
                        </motion.div>
                        <div className="flex flex-col leading-none">
                            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-ivory">
                                Savory <span className="italic text-gold-400">&amp;</span> Sage
                            </span>
                            <span className="hidden sm:block text-[9px] uppercase tracking-[0.26em] text-stone mt-0.5">
                                Est. 1999
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Links with Sliding Active Indicator */}
                    <div className="hidden md:flex items-center gap-2 bg-obsidian-900/55 border border-[var(--border-subtle)] rounded-full p-1.5 backdrop-blur-md">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`relative px-5 py-2 rounded-full text-xs uppercase tracking-[0.16em] font-semibold transition-colors duration-200 flex items-center gap-1.5 ${
                                        isActive ? 'text-obsidian-950' : 'text-stone hover:text-ivory'
                                    }`}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="nav-active-pill"
                                            transition={SPRING_TACTILE}
                                            className="absolute inset-0 rounded-full bg-gold-400 shadow-[var(--shadow-glow)] -z-10"
                                        />
                                    )}
                                    {link.isAdmin && <LayoutDashboard size={14} />}
                                    <span>{link.label}</span>
                                </Link>
                            );
                        })}
                    </div>

                    {/* Right Utility Cluster */}
                    <div className="flex items-center gap-2 sm:gap-3">
                        {/* Cart Icon with Squash & Stretch Badge */}
                        <Link
                            href="/cart"
                            aria-label={`Shopping bag with ${cart.length} items`}
                            className="relative min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-obsidian-900/70 border border-[var(--border-subtle)] hover:border-[var(--border-gold)] text-stone hover:text-ivory transition-colors"
                        >
                            <ShoppingBag size={20} />
                            <AnimatePresence mode="popLayout">
                                {cart.length > 0 && (
                                    <motion.span
                                        key={cart.length}
                                        initial={{ scale: 0.4, scaleX: 1.35, scaleY: 0.7 }}
                                        animate={{ scale: 1, scaleX: 1, scaleY: 1 }}
                                        exit={{ scale: 0 }}
                                        transition={SPRING_TACTILE}
                                        className="absolute -top-1 -right-1 bg-gold-500 text-obsidian-950 font-mono text-[10px] font-bold min-w-[20px] h-5 px-1 flex items-center justify-center rounded-full shadow-[var(--shadow-glow)]"
                                    >
                                        {cart.length}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </Link>

                        {/* Auth State */}
                        {user ? (
                            <div className="flex items-center gap-2 relative">
                                <span className="hidden lg:block text-xs tracking-wide text-stone font-medium px-2">
                                    Hi, <span className="text-ivory font-semibold">{profile?.name}</span>
                                </span>
                                <div className="relative">
                                    <motion.button
                                        type="button"
                                        whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                                        onClick={() => setShowLogoutMenu(!showLogoutMenu)}
                                        aria-label="Account and logout menu"
                                        aria-expanded={showLogoutMenu}
                                        className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-obsidian-900/70 border border-[var(--border-subtle)] hover:border-[var(--border-gold)] text-stone hover:text-ivory transition-colors cursor-pointer"
                                    >
                                        <LogOut size={18} />
                                    </motion.button>

                                    <AnimatePresence>
                                        {showLogoutMenu && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 6, scale: 0.96 }}
                                                transition={{ duration: 0.2, ease: EASE_EXPO }}
                                                className="absolute right-0 mt-3 w-52 bg-obsidian-900 border border-[var(--border-gold)] rounded-2xl shadow-[var(--shadow-card)] overflow-hidden"
                                            >
                                                {isLoggingOut ? (
                                                    <div className="p-4 flex flex-col items-center justify-center gap-2">
                                                        <svg className="animate-spin h-5 w-5 text-gold-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                                        </svg>
                                                        <span className="text-xs text-stone font-medium">Signing out...</span>
                                                    </div>
                                                ) : (
                                                    <>
                                                        <div className="px-4 py-2.5 border-b border-[var(--border-subtle)]">
                                                            <p className="text-xs font-semibold text-ivory truncate">{profile?.name}</p>
                                                            <p className="text-[11px] text-stone truncate">{profile?.email}</p>
                                                        </div>
                                                        <button
                                                            type="button"
                                                            onClick={handleLogout}
                                                            className="w-full min-h-[44px] px-4 py-2.5 text-left text-sm text-[#e87972] hover:bg-obsidian-800 transition flex items-center gap-2 cursor-pointer"
                                                        >
                                                            <LogOut size={16} />
                                                            <span>Logout</span>
                                                        </button>
                                                        <div className="px-4 py-2 bg-obsidian-950/60 border-t border-[var(--border-subtle)]">
                                                            <p className="text-[11px] text-stone text-center">See you at the table</p>
                                                        </div>
                                                    </>
                                                )}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        ) : (
                            <motion.div
                                whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                                whileTap={shouldReduceMotion ? undefined : { scaleX: 1.03, scaleY: 0.94 }}
                                transition={SPRING_TACTILE}
                                className="hidden sm:block"
                            >
                                <Link
                                    href="/auth/login"
                                    className="inline-flex items-center justify-center min-h-[44px] px-6 py-2 rounded-full bg-gold-500 hover:bg-gold-400 text-obsidian-950 text-xs uppercase tracking-[0.16em] font-bold shadow-[var(--shadow-glow)] transition-colors"
                                >
                                    Login
                                </Link>
                            </motion.div>
                        )}

                        {/* Mobile Drawer Toggle */}
                        <motion.button
                            type="button"
                            whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                            onClick={() => setMobileMenuOpen((v) => !v)}
                            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                            aria-expanded={mobileMenuOpen}
                            className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-obsidian-900/80 border border-[var(--border-gold)] text-ivory cursor-pointer"
                        >
                            {mobileMenuOpen ? <X size={20} /> : <MenuIcon size={20} />}
                        </motion.button>
                    </div>
                </nav>
            </motion.header>

            {/* Full-Screen Animated Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25, ease: EASE_EXPO }}
                        className="fixed inset-0 z-40 bg-obsidian-950/95 backdrop-blur-2xl md:hidden flex flex-col justify-between pt-28 pb-10 px-6 overflow-y-auto"
                    >
                        <div className="space-y-3">
                            <p className="text-[11px] uppercase tracking-[0.24em] text-gold-400 font-semibold mb-4">
                                Navigation
                            </p>
                            {[
                                { href: '/', label: 'Home', num: '01' },
                                { href: '/menu', label: 'Our Menu', num: '02' },
                                { href: '/about', label: 'Our Story', num: '03' },
                                { href: '/contact', label: 'Reservations & Contact', num: '04' },
                                { href: '/cart', label: `Your Bag (${cart.length})`, num: '05' },
                                ...(profile?.role === 'admin'
                                    ? [{ href: '/dashboard', label: 'Admin Dashboard', num: '06' }]
                                    : []),
                            ].map((item, idx) => {
                                const active = pathname === item.href;
                                return (
                                    <motion.div
                                        key={item.href}
                                        initial={shouldReduceMotion ? false : { opacity: 0, x: -24 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -16 }}
                                        transition={{ delay: idx * 0.05, duration: 0.36, ease: EASE_EXPO }}
                                    >
                                        <Link
                                            href={item.href}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className={`flex items-center justify-between py-3.5 border-b border-[var(--border-subtle)] min-h-[52px] ${
                                                active ? 'text-gold-400' : 'text-ivory'
                                            }`}
                                        >
                                            <div className="flex items-baseline gap-4">
                                                <span className="font-mono text-xs text-stone">{item.num}</span>
                                                <span className="font-display text-3xl font-semibold tracking-tight">
                                                    {item.label}
                                                </span>
                                            </div>
                                            <ChevronRight size={20} className="text-gold-400" />
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </div>

                        <motion.div
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.28, duration: 0.4, ease: EASE_EXPO }}
                            className="pt-8 space-y-4"
                        >
                            {user ? (
                                <div className="flex items-center justify-between gap-4 bg-obsidian-900 border border-[var(--border-subtle)] rounded-2xl p-4">
                                    <div>
                                        <p className="text-sm font-semibold text-ivory">{profile?.name}</p>
                                        <p className="text-xs text-stone">{profile?.email}</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="min-h-[44px] px-5 rounded-full bg-[#d95b54]/15 border border-[#d95b54]/40 text-[#e87972] text-xs font-bold uppercase tracking-wider cursor-pointer"
                                    >
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <Link
                                    href="/auth/login"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="w-full min-h-[52px] rounded-full bg-gold-500 text-obsidian-950 font-bold text-sm uppercase tracking-[0.16em] flex items-center justify-center shadow-[var(--shadow-glow)]"
                                >
                                    Sign In / Join Table
                                </Link>
                            )}
                            <p className="text-center text-xs text-stone tracking-wide">
                                123 Gourmet St, Food City • 09:00 AM – 11:00 PM
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
