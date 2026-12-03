"use client"

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_SPRING = [0.34, 1.56, 0.64, 1] as const;
export const SPRING_TACTILE = { type: 'spring' as const, stiffness: 460, damping: 24, mass: 0.8 };
export const SPRING_GENTLE = { type: 'spring' as const, stiffness: 280, damping: 26 };

interface MagneticButtonProps {
    children: React.ReactNode;
    className?: string;
    variant?: 'primary' | 'ghost' | 'sage' | 'subtle';
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    ariaLabel?: string;
}

export function MagneticButton({
    children,
    className = "",
    variant = 'primary',
    onClick,
    type = 'button',
    disabled = false,
    ariaLabel,
}: MagneticButtonProps) {
    const ref = useRef<HTMLButtonElement>(null);
    const shouldReduceMotion = useReducedMotion();
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 280, damping: 20 });
    const springY = useSpring(y, { stiffness: 280, damping: 20 });

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (shouldReduceMotion || disabled || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
        x.set(relX);
        y.set(relY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const variantStyles: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
        primary:
            "bg-[#B4521F] hover:bg-[#964116] text-white font-semibold shadow-[var(--shadow-cta)] border border-[#964116]/30",
        ghost:
            "bg-white/75 hover:bg-[#F4EEDF] text-[#1E1A16] border border-[rgba(30,26,22,0.18)] hover:border-[#B4521F]",
        sage:
            "bg-[#3F5A46] hover:bg-[#2F4635] text-white font-semibold border border-[#3F5A46]",
        subtle:
            "bg-[#F4EEDF] hover:bg-[#EAE1CE] text-[#1E1A16] border border-[rgba(30,26,22,0.10)]",
    };

    return (
        <motion.button
            ref={ref}
            type={type}
            disabled={disabled}
            onClick={onClick}
            aria-label={ariaLabel}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
            whileHover={shouldReduceMotion || disabled ? undefined : { scale: 1.025 }}
            whileTap={
                shouldReduceMotion || disabled
                    ? undefined
                    : { scaleX: 1.03, scaleY: 0.94 }
            }
            transition={SPRING_TACTILE}
            className={`relative inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 rounded-full text-sm tracking-wide transition-colors duration-200 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${variantStyles[variant]} ${className}`}
        >
            {children}
        </motion.button>
    );
}

interface EditorialPillProps {
    children: React.ReactNode;
    active?: boolean;
    onClick?: () => void;
    className?: string;
}

export function EditorialPill({ children, active = false, onClick, className = "" }: EditorialPillProps) {
    const shouldReduceMotion = useReducedMotion();
    return (
        <motion.button
            type="button"
            onClick={onClick}
            whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
            transition={{ duration: 0.18, ease: EASE_EXPO }}
            className={`relative min-h-[44px] px-5 py-2 rounded-full text-xs uppercase tracking-[0.14em] font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer border ${
                active
                    ? 'bg-[#B4521F] text-white border-[#B4521F] shadow-[var(--shadow-cta)]'
                    : 'bg-white text-[#6B6358] hover:text-[#1E1A16] border-[rgba(30,26,22,0.12)] hover:border-[rgba(30,26,22,0.28)]'
            } ${className}`}
        >
            {children}
        </motion.button>
    );
}

interface EditorialCardProps {
    children: React.ReactNode;
    className?: string;
    highlight?: boolean;
}

export function EditorialCard({ children, className = "", highlight = false }: EditorialCardProps) {
    return (
        <div
            className={`relative bg-white border rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] transition-colors duration-300 ${
                highlight
                    ? 'border-[rgba(180,82,31,0.35)]'
                    : 'border-[rgba(30,26,22,0.10)] hover:border-[rgba(180,82,31,0.3)]'
            } ${className}`}
        >
            {children}
        </div>
    );
}

export function EditorialInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input
            {...props}
            className={`w-full min-h-[48px] bg-[#FBF7EF] border border-[rgba(30,26,22,0.14)] rounded-[var(--radius-sm)] px-4 py-3 text-[#1E1A16] placeholder:text-[#8E8579] focus:outline-none focus:border-[#B4521F] focus:ring-2 focus:ring-[#B4521F]/20 transition-all duration-200 disabled:opacity-50 ${props.className || ""}`}
        />
    );
}

export function EditorialLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return (
        <label className={`block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B6358] mb-2 ${className}`}>
            {children}
        </label>
    );
}

export function EditorialSkeleton({ className = "h-12 w-full" }: { className?: string }) {
    return (
        <div className={`relative overflow-hidden rounded-[var(--radius-md)] bg-[#F4EEDF] border border-[rgba(30,26,22,0.08)] ${className}`}>
            <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/70 to-transparent" />
        </div>
    );
}

export function RollingNumber({
    value,
    prefix = "Rs ",
    decimals = 2,
    className = "",
}: {
    value: number;
    prefix?: string;
    decimals?: number;
    className?: string;
}) {
    return (
        <motion.span
            key={value}
            initial={{ opacity: 0.7, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: EASE_EXPO }}
            className={`font-mono tabular-nums inline-block ${className}`}
        >
            {prefix}{value.toFixed(decimals)}
        </motion.span>
    );
}
