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

/**
 * Tactile button with anticipation dip on press (~0.96), squash-and-stretch spring release,
 * and subtle magnetic pointer pull on fine-pointer desktops.
 */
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
            "bg-gold-500 hover:bg-gold-400 text-obsidian-950 font-semibold shadow-[var(--shadow-glow)] border border-gold-300/40",
        ghost:
            "bg-transparent hover:bg-obsidian-800/80 text-ivory border border-[var(--border-gold)] hover:border-gold-400",
        sage:
            "bg-sage-900 hover:bg-sage-700 text-ivory border border-sage-500/40 shadow-[var(--shadow-sage)]",
        subtle:
            "bg-obsidian-800 hover:bg-[#24211c] text-ivory border border-[var(--border-subtle)]",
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

/**
 * Pose-to-pose state pill (rest / hover / pressed / active) with tactile spring.
 */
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
                    ? 'bg-gold-500 text-obsidian-950 border-gold-300 shadow-[var(--shadow-glow)]'
                    : 'bg-obsidian-900/90 text-stone hover:text-ivory border-[var(--border-subtle)] hover:border-[var(--border-gold)]'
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
            className={`relative bg-obsidian-900/95 border rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] transition-colors duration-300 ${
                highlight
                    ? 'border-[var(--border-gold)]'
                    : 'border-[var(--border-subtle)] hover:border-[var(--border-gold)]'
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
            className={`w-full min-h-[48px] bg-obsidian-950/90 border border-[var(--border-subtle)] rounded-[var(--radius-sm)] px-4 py-3 text-ivory placeholder:text-[#665f55] focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/40 transition-all duration-200 disabled:opacity-50 ${props.className || ""}`}
        />
    );
}

export function EditorialLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return (
        <label className={`block text-[11px] font-semibold uppercase tracking-[0.16em] text-stone mb-2 ${className}`}>
            {children}
        </label>
    );
}

export function EditorialSkeleton({ className = "h-12 w-full" }: { className?: string }) {
    return (
        <div className={`relative overflow-hidden rounded-[var(--radius-md)] bg-obsidian-900 border border-[var(--border-subtle)] ${className}`}>
            <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-gold-400/10 to-transparent" />
        </div>
    );
}

/**
 * Animated mono digit/currency display for smooth numeric transitions.
 */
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
