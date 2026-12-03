"use client"

import { useState, useId } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Eye, EyeOff } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/context/ToastContext';
import { EASE_EXPO, SPRING_TACTILE } from '@/components/ui/MotionPrimitives';
import { SculptedClocheIcon, SculptedSparkleIcon } from '@/components/ui/SculptedIcons';

interface AuthViewProps {
    type: 'login' | 'signup';
}

function FloatingInput({
    name,
    type,
    label,
    required = true,
    disabled = false,
    value,
    onChange,
    rightSlot,
}: {
    name: string;
    type: string;
    label: string;
    required?: boolean;
    disabled?: boolean;
    value: string;
    onChange: (val: string) => void;
    rightSlot?: React.ReactNode;
}) {
    const uid = useId();
    const [focused, setFocused] = useState(false);
    const floated = focused || value.length > 0;

    return (
        <div className="relative">
            <input
                id={uid}
                name={name}
                type={type}
                required={required}
                disabled={disabled}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder=" "
                className={`peer w-full min-h-[56px] bg-[#FBF7EF] border rounded-[var(--radius-sm)] px-4 pt-5 pb-2 text-sm text-[#1E1A16] focus:outline-none transition-colors disabled:opacity-50 ${
                    rightSlot ? 'pr-12' : ''
                } ${
                    focused
                        ? 'border-[#B4521F] ring-2 ring-[#B4521F]/20'
                        : 'border-[rgba(30,26,22,0.16)] hover:border-[rgba(30,26,22,0.3)]'
                }`}
            />
            <label
                htmlFor={uid}
                className={`pointer-events-none absolute left-4 transition-all duration-200 origin-left ${
                    floated
                        ? 'top-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#B4521F]'
                        : 'top-1/2 -translate-y-1/2 text-sm text-[#6B6358]'
                }`}
            >
                {label}
            </label>
            {rightSlot && (
                <div className="absolute right-2 top-1/2 -translate-y-1/2">{rightSlot}</div>
            )}
        </div>
    );
}

export default function AuthView({ type }: AuthViewProps) {
    const router = useRouter();
    const { login, signup, authError, setAuthError } = useApp();
    const { showToast } = useToast();
    const shouldReduceMotion = useReducedMotion();

    const [nameValue, setNameValue] = useState('');
    const [emailValue, setEmailValue] = useState('');
    const [passwordValue, setPasswordValue] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const [successMessage, setSuccessMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [submitState, setSubmitState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setAuthError('');
        setSuccessMessage('');
        setSubmitState('loading');

        const formData = new FormData(e.currentTarget);
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;
        const name = type === 'signup' ? (formData.get('name') as string) : '';

        if (type === 'signup') {
            setIsLoading(true);
            try {
                await signup(name, email, password);
                if (!authError) {
                    setSubmitState('success');
                    setSuccessMessage('🎉 Account created successfully! Redirecting to login...');
                    showToast('Account created successfully!', 'success');
                    setTimeout(() => {
                        setIsLoading(false);
                        router.push('/auth/login');
                    }, 680);
                } else {
                    setIsLoading(false);
                    setSubmitState('error');
                }
            } catch {
                setIsLoading(false);
                setSubmitState('error');
            }
        } else {
            setIsLoading(true);
            const success = await login(email, password);
            if (success && !authError) {
                setSubmitState('success');
                showToast('Welcome back to Savory & Sage!', 'success');
                setTimeout(() => {
                    if (email === 'admin@gmail.com') {
                        router.push('/dashboard');
                    } else {
                        router.push('/');
                    }
                }, 600);
            } else {
                setIsLoading(false);
                setSubmitState('error');
            }
        }
    };

    const hasError = Boolean(authError) || submitState === 'error';

    return (
        <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 flex items-center justify-center bg-[#FBF7EF] relative overflow-hidden">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-32 right-0 w-[440px] h-[440px] rounded-full bg-[#F3D9CF]/65 blur-[130px]" />
                <div className="absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-[#E4ECE3]/80 blur-[130px]" />
            </div>

            <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={
                    hasError && !shouldReduceMotion
                        ? { opacity: 1, y: 0, x: [0, -8, 8, -5, 5, 0] }
                        : { opacity: 1, y: 0, x: 0 }
                }
                transition={
                    hasError
                        ? { duration: 0.4 }
                        : { duration: 0.55, ease: EASE_EXPO }
                }
                className={`relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-[var(--radius-lg)] overflow-hidden border bg-[#FFFFFF] transition-shadow duration-300 ${
                    hasError
                        ? 'border-[#B8332A]/50 shadow-[0_20px_50px_-18px_rgba(184,51,42,0.28)]'
                        : 'border-[rgba(30,26,22,0.12)] shadow-[var(--shadow-card)]'
                }`}
            >
                {/* Left Editorial Atmospheric Panel */}
                <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-10 bg-[#1E2B22] text-[#FBF7EF]">
                    <Image
                        src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1000"
                        alt="Savory and Sage evening cocktail service"
                        fill
                        sizes="40vw"
                        className="object-cover opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E2B22] via-[#1E2B22]/65 to-[#1E2B22]/35" />

                    <div className="relative z-10 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#FFFFFF]/10 border border-[#E8C27A]/40 flex items-center justify-center backdrop-blur-sm">
                            <SculptedClocheIcon size={22} />
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#E8C27A]">
                            Private Guest Ledger
                        </span>
                    </div>

                    <div className="relative z-10 space-y-4">
                        <div className="inline-flex items-center gap-2 text-xs text-[#A4BBA7] font-semibold uppercase tracking-[0.2em]">
                            <SculptedSparkleIcon size={14} />
                            <span>Since 1999</span>
                        </div>
                        <h2 className="font-display text-4xl font-semibold text-[#FBF7EF] leading-[1.05]">
                            {type === 'login' ? (
                                <>
                                    Welcome back to our <span className="italic text-[#E8C27A]">table.</span>
                                </>
                            ) : (
                                <>
                                    Join our culinary <span className="italic text-[#E8C27A]">society.</span>
                                </>
                            )}
                        </h2>
                        <p className="text-[#D2DDD4] text-sm leading-relaxed">
                            Order curated courses for dine-in, takeaway, or evening delivery with seamless table tracking.
                        </p>
                    </div>
                </div>

                {/* Right Form Panel */}
                <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 relative">
                    <div className="lg:hidden flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#B4521F] font-semibold mb-3">
                        <SculptedSparkleIcon size={14} />
                        <span>Guest Access</span>
                    </div>

                    <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1A16] mb-2 tracking-tight">
                        {type === 'login' ? 'Sign In' : 'Create Account'}
                    </h1>
                    <p className="text-[#6B6358] text-sm mb-8">
                        {type === 'login' ? 'Sign in to access your profile and orders' : 'Join our gourmet community'}
                    </p>

                    <AnimatePresence>
                        {authError && (
                            <motion.div
                                initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.24, ease: EASE_EXPO }}
                                role="alert"
                                aria-live="assertive"
                                className="bg-[#F3D9CF]/75 border border-[#B8332A]/35 text-[#8A221B] text-sm p-4 rounded-xl mb-6"
                            >
                                {authError}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <AnimatePresence>
                        {successMessage && (
                            <motion.div
                                initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                role="status"
                                className="bg-[#E4ECE3] border border-[#3F5A46]/35 text-[#273B2C] text-sm p-4 rounded-xl mb-6"
                            >
                                {successMessage}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {type === 'signup' && (
                            <FloatingInput
                                name="name"
                                type="text"
                                label="Full Name"
                                required
                                disabled={isLoading || submitState === 'success'}
                                value={nameValue}
                                onChange={(v) => {
                                    setNameValue(v);
                                    if (submitState === 'error') setSubmitState('idle');
                                }}
                            />
                        )}

                        <FloatingInput
                            name="email"
                            type="email"
                            label="Email Address"
                            required
                            disabled={isLoading || submitState === 'success'}
                            value={emailValue}
                            onChange={(v) => {
                                setEmailValue(v);
                                if (submitState === 'error') setSubmitState('idle');
                            }}
                        />

                        <FloatingInput
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            label="Password"
                            required
                            disabled={isLoading || submitState === 'success'}
                            value={passwordValue}
                            onChange={(v) => {
                                setPasswordValue(v);
                                if (submitState === 'error') setSubmitState('idle');
                            }}
                            rightSlot={
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((s) => !s)}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#6B6358] hover:text-[#1E1A16] transition cursor-pointer"
                                >
                                    <AnimatePresence mode="wait" initial={false}>
                                        <motion.span
                                            key={showPassword ? 'hide' : 'show'}
                                            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.75, rotate: -12 }}
                                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                            exit={{ opacity: 0, scale: 0.75, rotate: 12 }}
                                            transition={{ duration: 0.16 }}
                                            className="inline-flex"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </motion.span>
                                    </AnimatePresence>
                                </button>
                            }
                        />

                        {/* Morphing Submit Button: idle -> spinner circle -> checkmark success */}
                        <div className="pt-2 flex justify-center">
                            <motion.button
                                type="submit"
                                disabled={isLoading || submitState === 'success'}
                                layout
                                whileTap={
                                    shouldReduceMotion || isLoading || submitState === 'success'
                                        ? undefined
                                        : { scaleX: 1.03, scaleY: 0.94 }
                                }
                                transition={SPRING_TACTILE}
                                className={`min-h-[52px] flex items-center justify-center gap-2 rounded-full text-white text-xs uppercase tracking-[0.18em] font-bold transition-colors cursor-pointer disabled:cursor-not-allowed ${
                                    submitState === 'loading'
                                        ? 'w-[52px] px-0 bg-[#B4521F] shadow-[var(--shadow-cta)]'
                                        : submitState === 'success'
                                        ? 'w-[52px] px-0 bg-[#3F5A46] shadow-md'
                                        : 'w-full px-6 bg-[#B4521F] hover:bg-[#964116] shadow-[var(--shadow-cta)]'
                                }`}
                                aria-label={type === 'login' ? 'Sign In' : 'Sign Up'}
                            >
                                {submitState === 'loading' ? (
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </svg>
                                ) : submitState === 'success' ? (
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                                        <motion.path
                                            d="M5 12.5L9.5 17L19 7"
                                            stroke="#FFFFFF"
                                            strokeWidth="2.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            initial={{ pathLength: 0 }}
                                            animate={{ pathLength: 1 }}
                                            transition={{ duration: 0.32, ease: EASE_EXPO }}
                                        />
                                    </svg>
                                ) : (
                                    <span>{type === 'login' ? 'Sign In' : 'Sign Up'}</span>
                                )}
                            </motion.button>
                        </div>
                    </form>

                    <div className="mt-8 pt-6 border-t border-[rgba(30,26,22,0.10)] text-center">
                        <p className="text-[#6B6358] text-sm">
                            {type === 'login' ? "Don't have an account?" : "Already have an account?"}
                            <Link
                                href={type === 'login' ? '/auth/signup' : '/auth/login'}
                                className="text-[#B4521F] hover:text-[#964116] font-semibold ml-2 underline underline-offset-4"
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
