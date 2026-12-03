"use client"

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ShoppingBag, LogOut, LayoutDashboard, Menu as MenuIcon, X, ChevronRight, Check } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useMotionValueEvent, useReducedMotion } from 'motion/react';
import { useApp } from '@/context/AppContext';
import { SculptedClocheIcon } from '@/components/ui/SculptedIcons';
import { EASE_EXPO, SPRING_TACTILE } from '@/components/ui/MotionPrimitives';

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const { user, profile, cart, logout } = useApp();
    const shouldReduceMotion = useReducedMotion();

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isHidden, setIsHidden] = useState(false);

    // Part 4: Login curtain transition
    const [loginRipple, setLoginRipple] = useState(false);
    const [loginCurtain, setLoginCurtain] = useState(false);

    // Part 4: Logout confirmation modal + accessible focus management
    const [logoutModalOpen, setLogoutModalOpen] = useState(false);
    const [logoutPhase, setLogoutPhase] = useState<'confirm' | 'loading' | 'success'>('confirm');

    const lastScrollY = useRef(0);
    const logoutTriggerRef = useRef<HTMLButtonElement | null>(null);
    const stayBtnRef = useRef<HTMLButtonElement | null>(null);
    const logoutBtnRef = useRef<HTMLButtonElement | null>(null);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, 'change', (latest) => {
        const scrolled = latest > 36;
        if (scrolled !== isScrolled) setIsScrolled(scrolled);

        if (mobileMenuOpen || logoutModalOpen || shouldReduceMotion) {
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

    // Clear curtain once navigation arrives
    useEffect(() => {
        if (pathname === '/auth/login' && loginCurtain) {
            const t = setTimeout(() => setLoginCurtain(false), 180);
            return () => clearTimeout(t);
        }
    }, [pathname, loginCurtain]);

    // Accessible focus management & keyboard trap for logout modal
    useEffect(() => {
        if (!logoutModalOpen) return;
        const prevFocus = document.activeElement as HTMLElement | null;
        const focusTarget = stayBtnRef.current;
        focusTarget?.focus();

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && logoutPhase === 'confirm') {
                setLogoutModalOpen(false);
                return;
            }
            if (e.key === 'Tab') {
                const focusables = [stayBtnRef.current, logoutBtnRef.current].filter(
                    (el): el is HTMLButtonElement => Boolean(el && !el.disabled)
                );
                if (focusables.length === 0) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };

        window.addEventListener('keydown', onKeyDown);
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            (logoutTriggerRef.current || prevFocus)?.focus?.();
        };
    }, [logoutModalOpen, logoutPhase]);

    // Close mobile drawer on Escape
    useEffect(() => {
        if (!mobileMenuOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setMobileMenuOpen(false);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [mobileMenuOpen]);

    const handleLoginTransition = () => {
        if (shouldReduceMotion) {
            setMobileMenuOpen(false);
            router.push('/auth/login');
            return;
        }
        setLoginRipple(true);
        setTimeout(() => {
            setLoginRipple(false);
            setMobileMenuOpen(false);
            setLoginCurtain(true);
        }, 120);
        setTimeout(() => {
            router.push('/auth/login');
        }, 460);
    };

    const openLogoutConfirm = (triggerEl: HTMLButtonElement | null) => {
        logoutTriggerRef.current = triggerEl;
        setLogoutPhase('confirm');
        setLogoutModalOpen(true);
    };

    const closeLogoutConfirm = () => {
        if (logoutPhase !== 'confirm') return;
        setLogoutModalOpen(false);
    };

    const handleConfirmLogout = () => {
        if (logoutPhase !== 'confirm') return;
        setLogoutPhase('loading');
        setTimeout(() => {
            setLogoutPhase('success');
        }, 280);
        // Max <= 700ms UX animation before calling existing logout()
        setTimeout(() => {
            logout();
            setLogoutModalOpen(false);
            setMobileMenuOpen(false);
            setLogoutPhase('confirm');
        }, 650);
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
                animate={{ y: isHidden ? -110 : 0 }}
                transition={{ duration: 0.34, ease: EASE_EXPO }}
                className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none"
            >
                <nav
                    aria-label="Primary navigation"
                    className={`pointer-events-auto max-w-7xl mx-auto transition-all duration-300 ease-[var(--ease-out-expo)] ${
                        isScrolled
                            ? 'h-16 px-4 sm:px-6 rounded-full bg-[#FFFFFF]/88 backdrop-blur-xl border border-[rgba(30,26,22,0.12)] shadow-[var(--shadow-card)]'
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
                            className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[rgba(30,26,22,0.12)] flex items-center justify-center shadow-sm"
                        >
                            <SculptedClocheIcon size={24} />
                        </motion.div>
                        <div className="flex flex-col leading-none">
                            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#1E1A16]">
                                Savory <span className="italic text-[#B4521F]">&amp;</span> Sage
                            </span>
                            <span className="hidden sm:block text-[9px] uppercase tracking-[0.26em] text-[#6B6358] mt-0.5">
                                Est. 1999
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Links with Sliding Pill */}
                    <div className="hidden md:flex items-center gap-1.5 bg-[#FFFFFF]/80 border border-[rgba(30,26,22,0.10)] rounded-full p-1.5 backdrop-blur-md shadow-sm">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`relative px-5 py-2 rounded-full text-xs uppercase tracking-[0.16em] font-semibold transition-colors duration-200 flex items-center gap-1.5 ${
                                        isActive ? 'text-white' : 'text-[#6B6358] hover:text-[#1E1A16]'
                                    }`}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="nav-active-pill"
                                            transition={SPRING_TACTILE}
                                            className="absolute inset-0 rounded-full bg-[#B4521F] shadow-[var(--shadow-cta)] -z-10"
                                        />
                                    )}
                                    {link.isAdmin && <LayoutDashboard size={14} />}
                                    <span>{link.label}</span>
                                </Link>
                            );
                        })}
                    </div>

                    {/* Right Cluster */}
                    <div className="flex items-center gap-2 sm:gap-3">
                        <Link
                            href="/cart"
                            aria-label={`Shopping bag with ${cart.length} items`}
                            className="relative min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#FFFFFF]/90 border border-[rgba(30,26,22,0.12)] hover:border-[#B4521F] text-[#1E1A16] transition-colors shadow-sm"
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
                                        className="absolute -top-1 -right-1 bg-[#B4521F] text-white font-mono text-[10px] font-bold min-w-[20px] h-5 px-1 flex items-center justify-center rounded-full shadow-md"
                                    >
                                        {cart.length}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </Link>

                        {user ? (
                            <div className="flex items-center gap-2">
                                <span className="hidden lg:block text-xs tracking-wide text-[#6B6358] font-medium px-2">
                                    Hi, <span className="text-[#1E1A16] font-semibold">{profile?.name}</span>
                                </span>
                                <motion.button
                                    type="button"
                                    whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                                    onClick={(e) => openLogoutConfirm(e.currentTarget)}
                                    aria-label="Open logout confirmation"
                                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#FFFFFF]/90 border border-[rgba(30,26,22,0.12)] hover:border-[#B4521F] text-[#1E1A16] transition-colors shadow-sm cursor-pointer"
                                >
                                    <LogOut size={18} />
                                </motion.button>
                            </div>
                        ) : (
                            <motion.button
                                type="button"
                                onClick={handleLoginTransition}
                                whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                                whileTap={shouldReduceMotion ? undefined : { scaleX: 1.04, scaleY: 0.92 }}
                                transition={SPRING_TACTILE}
                                className="relative overflow-hidden hidden sm:inline-flex items-center justify-center min-h-[44px] px-6 py-2 rounded-full bg-[#B4521F] hover:bg-[#964116] text-white text-xs uppercase tracking-[0.16em] font-bold shadow-[var(--shadow-cta)] transition-colors cursor-pointer"
                            >
                                {loginRipple && !shouldReduceMotion && (
                                    <motion.span
                                        aria-hidden="true"
                                        initial={{ scale: 0, opacity: 0.65 }}
                                        animate={{ scale: 2.6, opacity: 0 }}
                                        transition={{ duration: 0.38, ease: EASE_EXPO }}
                                        className="absolute inset-0 rounded-full bg-white pointer-events-none"
                                    />
                                )}
                                <span className="relative z-10">Login</span>
                            </motion.button>
                        )}

                        <motion.button
                            type="button"
                            whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                            onClick={() => setMobileMenuOpen((v) => !v)}
                            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                            aria-expanded={mobileMenuOpen}
                            className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#FFFFFF]/90 border border-[rgba(30,26,22,0.14)] text-[#1E1A16] shadow-sm cursor-pointer"
                        >
                            {mobileMenuOpen ? <X size={20} /> : <MenuIcon size={20} />}
                        </motion.button>
                    </div>
                </nav>
            </motion.header>

            {/* Full-Screen Animated Mobile Drawer */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25, ease: EASE_EXPO }}
                        className="fixed inset-0 z-40 bg-[#FBF7EF]/98 backdrop-blur-2xl md:hidden flex flex-col justify-between pt-28 pb-10 px-6 overflow-y-auto"
                    >
                        <div className="space-y-3">
                            <p className="text-[11px] uppercase tracking-[0.24em] text-[#B4521F] font-semibold mb-4">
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
                                            className={`flex items-center justify-between py-3.5 border-b border-[rgba(30,26,22,0.10)] min-h-[52px] ${
                                                active ? 'text-[#B4521F]' : 'text-[#1E1A16]'
                                            }`}
                                        >
                                            <div className="flex items-baseline gap-4">
                                                <span className="font-mono text-xs text-[#6B6358]">{item.num}</span>
                                                <span className="font-display text-3xl font-semibold tracking-tight">
                                                    {item.label}
                                                </span>
                                            </div>
                                            <ChevronRight size={20} className="text-[#B4521F]" />
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </div>

                        <motion.div
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25, duration: 0.4, ease: EASE_EXPO }}
                            className="pt-8 space-y-4"
                        >
                            {user ? (
                                <div className="flex items-center justify-between gap-4 bg-[#FFFFFF] border border-[rgba(30,26,22,0.12)] rounded-2xl p-4 shadow-sm">
                                    <div>
                                        <p className="text-sm font-semibold text-[#1E1A16]">{profile?.name}</p>
                                        <p className="text-xs text-[#6B6358]">{profile?.email}</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={(e) => openLogoutConfirm(e.currentTarget)}
                                        className="min-h-[44px] px-5 rounded-full bg-[#F3D9CF] border border-[#B8332A]/30 text-[#B8332A] text-xs font-bold uppercase tracking-wider cursor-pointer"
                                    >
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    onClick={handleLoginTransition}
                                    className="w-full min-h-[52px] rounded-full bg-[#B4521F] hover:bg-[#964116] text-white font-bold text-sm uppercase tracking-[0.16em] flex items-center justify-center shadow-[var(--shadow-cta)] cursor-pointer"
                                >
                                    Sign In / Join Table
                                </button>
                            )}
                            <p className="text-center text-xs text-[#6B6358] tracking-wide">
                                123 Gourmet St, Food City • 09:00 AM – 11:00 PM
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Full-Screen Curtain Wipe Page Transition for Login (~450ms) */}
            <AnimatePresence>
                {loginCurtain && !shouldReduceMotion && (
                    <motion.div
                        aria-hidden="true"
                        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                        exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
                        transition={{ duration: 0.44, ease: EASE_EXPO }}
                        className="fixed inset-0 z-[130] bg-[#1E2B22] flex flex-col items-center justify-center gap-4 text-[#FBF7EF]"
                    >
                        <SculptedClocheIcon size={48} />
                        <span className="font-display italic text-3xl text-[#E8C27A]">
                            Preparing your table…
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Keyboard-Accessible Logout Confirmation Modal */}
            <AnimatePresence>
                {logoutModalOpen && (
                    <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2, ease: EASE_EXPO }}
                        onClick={closeLogoutConfirm}
                        data-lenis-prevent
                        className="fixed inset-0 z-[125] bg-[#1E1A16]/45 backdrop-blur-md flex items-center justify-center p-4"
                    >
                        <motion.div
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="logout-dialog-title"
                            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9, y: 14 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.92, y: 10 }}
                            transition={SPRING_TACTILE}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-sm bg-[#FFFFFF] border border-[rgba(30,26,22,0.14)] rounded-[var(--radius-lg)] p-7 shadow-2xl text-center"
                        >
                            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#F4EEDF] border border-[rgba(30,26,22,0.10)] flex items-center justify-center">
                                <SculptedClocheIcon size={30} />
                            </div>
                            <h2 id="logout-dialog-title" className="font-display text-2xl font-semibold text-[#1E1A16] mb-1.5">
                                Leaving so soon?
                            </h2>
                            <p className="text-sm text-[#6B6358] mb-7">
                                {logoutPhase === 'success'
                                    ? 'See you soon at Savory & Sage.'
                                    : 'You can always sign back in to view your orders or table reservations.'}
                            </p>

                            <div className="flex gap-3">
                                <button
                                    ref={stayBtnRef}
                                    type="button"
                                    disabled={logoutPhase !== 'confirm'}
                                    onClick={closeLogoutConfirm}
                                    className="flex-1 min-h-[46px] px-4 rounded-full bg-[#F4EEDF] hover:bg-[#EAE1CE] text-[#1E1A16] text-xs uppercase tracking-[0.14em] font-semibold transition cursor-pointer disabled:opacity-50"
                                >
                                    Stay
                                </button>
                                <button
                                    ref={logoutBtnRef}
                                    type="button"
                                    disabled={logoutPhase !== 'confirm'}
                                    onClick={handleConfirmLogout}
                                    className={`flex-1 min-h-[46px] px-4 rounded-full text-white text-xs uppercase tracking-[0.14em] font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
                                        logoutPhase === 'success'
                                            ? 'bg-[#3F5A46]'
                                            : 'bg-[#B4521F] hover:bg-[#964116]'
                                    }`}
                                >
                                    {logoutPhase === 'loading' ? (
                                        <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                    ) : logoutPhase === 'success' ? (
                                        <>
                                            <Check size={15} />
                                            <span>See you soon</span>
                                        </>
                                    ) : (
                                        <span>Log out</span>
                                    )}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
