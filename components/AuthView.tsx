"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { useApp } from '@/context/AppContext';
import { EditorialInput, EditorialLabel, MagneticButton, EASE_EXPO } from '@/components/ui/MotionPrimitives';
import { SculptedClocheIcon, SculptedSparkleIcon } from '@/components/ui/SculptedIcons';

interface AuthViewProps {
    type: 'login' | 'signup';
}

export default function AuthView({ type }: AuthViewProps) {
    const router = useRouter();
    const { login, signup, authError, setAuthError } = useApp();
    const shouldReduceMotion = useReducedMotion();
    const [successMessage, setSuccessMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setAuthError("");
        setSuccessMessage("");
        const formData = new FormData(e.currentTarget);
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;
        const name = type === 'signup' ? formData.get('name') as string : '';

        if (type === 'signup') {
            setIsLoading(true);
            try {
                await signup(name, email, password);
                // Check if signup was successful (no error)
                if (!authError) {
                    setSuccessMessage("🎉 Account created successfully! Redirecting to login...");
                    setTimeout(() => {
                        setIsLoading(false);
                        router.push('/auth/login');
                    }, 2000);
                } else {
                    setIsLoading(false);
                }
            } catch {
                setIsLoading(false);
                // Error is already set in authError by signup function
            }
        } else {
            setIsLoading(true);
            const success = await login(email, password);
            // Only redirect if login was successful
            if (success && !authError) {
                // Redirect admin to dashboard, regular users to home
                if (email === 'admin@gmail.com') {
                    router.push('/dashboard');
                } else {
                    router.push('/');
                }
            } else {
                setIsLoading(false);
            }
            // If login failed, stay on the page and show the error
        }
    };

    return (
        <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 flex items-center justify-center bg-obsidian-950 relative overflow-hidden">
            {/* Ambient Sage & Saffron Glow */}
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-32 right-0 w-[440px] h-[440px] rounded-full bg-gold-500/10 blur-[130px]" />
                <div className="absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-sage-700/15 blur-[130px]" />
            </div>

            <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE_EXPO }}
                className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-[var(--radius-lg)] overflow-hidden border border-[var(--border-gold)] bg-obsidian-900 shadow-[var(--shadow-card)]"
            >
                {/* Left Editorial Atmospheric Panel */}
                <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-10 editorial-photo">
                    <Image
                        src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1000"
                        alt="Savory and Sage evening cocktail service"
                        fill
                        sizes="40vw"
                        className="object-cover opacity-50"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/60 to-obsidian-950/35" />

                    <div className="relative z-10 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-obsidian-950/80 border border-[var(--border-gold)] flex items-center justify-center">
                            <SculptedClocheIcon size={22} />
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold-400">
                            Private Guest Ledger
                        </span>
                    </div>

                    <div className="relative z-10 space-y-4">
                        <div className="inline-flex items-center gap-2 text-xs text-sage-300 font-semibold uppercase tracking-[0.2em]">
                            <SculptedSparkleIcon size={14} />
                            <span>Since 1999</span>
                        </div>
                        <h2 className="font-display text-4xl font-semibold text-ivory leading-[1.05]">
                            {type === 'login' ? (
                                <>
                                    Welcome back to our <span className="italic text-gold-400">table.</span>
                                </>
                            ) : (
                                <>
                                    Join our culinary <span className="italic text-gold-400">society.</span>
                                </>
                            )}
                        </h2>
                        <p className="text-stone text-sm leading-relaxed">
                            Order curated courses for dine-in, takeaway, or evening delivery with seamless table tracking.
                        </p>
                    </div>
                </div>

                {/* Right Form Panel */}
                <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 relative">
                    <div className="lg:hidden flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-gold-400 font-semibold mb-3">
                        <SculptedSparkleIcon size={14} />
                        <span>Guest Access</span>
                    </div>

                    <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ivory mb-2 tracking-tight">
                        {type === 'login' ? 'Sign In' : 'Create Account'}
                    </h1>
                    <p className="text-stone text-sm mb-8">
                        {type === 'login' ? 'Sign in to access your profile and orders' : 'Join our gourmet community'}
                    </p>

                    {authError && (
                        <div
                            role="alert"
                            aria-live="assertive"
                            className="bg-[#d95b54]/10 border border-[#d95b54]/40 text-[#f29b96] text-sm p-4 rounded-xl mb-6"
                        >
                            {authError}
                        </div>
                    )}

                    {successMessage && (
                        <div
                            role="status"
                            className="bg-sage-900 border border-sage-500/40 text-sage-300 text-sm p-4 rounded-xl mb-6"
                        >
                            {successMessage}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {type === 'signup' && (
                            <div>
                                <EditorialLabel>Full Name</EditorialLabel>
                                <EditorialInput
                                    name="name"
                                    type="text"
                                    required
                                    disabled={isLoading}
                                    placeholder="John Doe"
                                />
                            </div>
                        )}
                        <div>
                            <EditorialLabel>Email Address</EditorialLabel>
                            <EditorialInput
                                name="email"
                                type="email"
                                required
                                disabled={isLoading}
                                placeholder="name@example.com"
                            />
                        </div>
                        <div>
                            <EditorialLabel>Password</EditorialLabel>
                            <EditorialInput
                                name="password"
                                type="password"
                                required
                                disabled={isLoading}
                                placeholder="••••••••"
                            />
                        </div>

                        <div className="pt-2">
                            <MagneticButton
                                type="submit"
                                disabled={isLoading}
                                variant="primary"
                                className="w-full py-4 text-xs uppercase tracking-[0.18em] font-bold"
                            >
                                {isLoading ? (
                                    <>
                                        <svg className="animate-spin h-4 w-4 text-obsidian-950" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        <span>{type === 'login' ? 'Logging in...' : 'Creating Account...'}</span>
                                    </>
                                ) : (
                                    type === 'login' ? 'Sign In' : 'Sign Up'
                                )}
                            </MagneticButton>
                        </div>
                    </form>

                    <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] text-center">
                        <p className="text-stone text-sm">
                            {type === 'login' ? "Don't have an account?" : "Already have an account?"}
                            <Link
                                href={type === 'login' ? '/auth/signup' : '/auth/login'}
                                className="text-gold-400 hover:text-gold-300 font-semibold ml-2 underline underline-offset-4"
                            >
                                {type === 'login' ? 'Create One' : 'Sign In'}
                            </Link>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
