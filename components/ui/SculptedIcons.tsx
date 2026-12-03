"use client"

import { useId } from 'react';

interface IconProps {
    size?: number;
    className?: string;
}

/**
 * 3D-styled layered SVG icons crafted locally with metallic gold/sage gradients
 * and specular highlights (no external hotlinks or emojis).
 */

export function SculptedClocheIcon({ size = 28, className = "" }: IconProps) {
    const uid = useId();
    return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
            <defs>
                <linearGradient id={`${uid}-dome`} x1="10" y1="12" x2="38" y2="34" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F0CF85" />
                    <stop offset="48%" stopColor="#D49B38" />
                    <stop offset="100%" stopColor="#7C5314" />
                </linearGradient>
                <linearGradient id={`${uid}-base`} x1="6" y1="34" x2="42" y2="38" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#3A342C" />
                    <stop offset="50%" stopColor="#F0CF85" />
                    <stop offset="100%" stopColor="#27231E" />
                </linearGradient>
                <radialGradient id={`${uid}-glow`} cx="35%" cy="30%" r="55%">
                    <stop offset="0%" stopColor="#FFF7DF" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#FFF7DF" stopOpacity="0" />
                </radialGradient>
            </defs>
            <ellipse cx="24" cy="40" rx="18" ry="3" fill="#000000" fillOpacity="0.5" />
            <circle cx="24" cy="12.5" r="3.2" fill={`url(#${uid}-dome)`} />
            <path
                d="M9 33C9 23.611 15.716 16 24 16C32.284 16 39 23.611 39 33H9Z"
                fill={`url(#${uid}-dome)`}
            />
            <path
                d="M14 29C14.8 23.2 18.8 19.2 24 18.8"
                stroke={`url(#${uid}-glow)`}
                strokeWidth="2.5"
                strokeLinecap="round"
            />
            <rect x="6" y="33" width="36" height="4.2" rx="2.1" fill={`url(#${uid}-base)`} />
        </svg>
    );
}

export function SculptedPlateIcon({ size = 28, className = "" }: IconProps) {
    const uid = useId();
    return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
            <defs>
                <linearGradient id={`${uid}-rim`} x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#3B352D" />
                    <stop offset="50%" stopColor="#1A1815" />
                    <stop offset="100%" stopColor="#0E0D0B" />
                </linearGradient>
                <linearGradient id={`${uid}-gold`} x1="12" y1="12" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F0CF85" />
                    <stop offset="100%" stopColor="#A97622" />
                </linearGradient>
            </defs>
            <circle cx="24" cy="25" r="19" fill="#000000" fillOpacity="0.45" />
            <circle cx="24" cy="24" r="18.5" fill={`url(#${uid}-rim)`} stroke={`url(#${uid}-gold)`} strokeWidth="1.5" />
            <circle cx="24" cy="24" r="12" fill="#141311" stroke="#3A342C" strokeWidth="1" />
            <path d="M19 24C19 21.239 21.239 19 24 19C26.761 19 29 21.239 29 24" stroke={`url(#${uid}-gold)`} strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="24" cy="24" r="2.5" fill={`url(#${uid}-gold)`} />
        </svg>
    );
}

export function SculptedSageLeafIcon({ size = 28, className = "" }: IconProps) {
    const uid = useId();
    return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
            <defs>
                <linearGradient id={`${uid}-leaf`} x1="10" y1="38" x2="38" y2="10" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#263529" />
                    <stop offset="55%" stopColor="#6F8B74" />
                    <stop offset="100%" stopColor="#BDD2C0" />
                </linearGradient>
            </defs>
            <path
                d="M38 10C22 10 12 20 12 34C26 34 38 24 38 10Z"
                fill={`url(#${uid}-leaf)`}
            />
            <path
                d="M10 38C16 30 24 22 33 15"
                stroke="#F0CF85"
                strokeWidth="1.8"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function SculptedSealCheckIcon({ size = 28, className = "" }: IconProps) {
    const uid = useId();
    return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
            <defs>
                <linearGradient id={`${uid}-badge`} x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F0CF85" />
                    <stop offset="55%" stopColor="#D49B38" />
                    <stop offset="100%" stopColor="#8B5E16" />
                </linearGradient>
            </defs>
            <circle cx="24" cy="25.5" r="18" fill="#000000" fillOpacity="0.45" />
            <circle cx="24" cy="24" r="18" fill={`url(#${uid}-badge)`} />
            <circle cx="24" cy="24" r="14.5" stroke="#FFF4D6" strokeOpacity="0.35" strokeWidth="1.2" />
            <path
                d="M17 24.5L21.8 29.2L31.5 19"
                stroke="#0B0A09"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function SculptedFlameIcon({ size = 28, className = "" }: IconProps) {
    const uid = useId();
    return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
            <defs>
                <linearGradient id={`${uid}-outer`} x1="24" y1="6" x2="24" y2="42" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F0CF85" />
                    <stop offset="60%" stopColor="#D49B38" />
                    <stop offset="100%" stopColor="#8C4A19" />
                </linearGradient>
            </defs>
            <path
                d="M25.5 7C25.5 7 35 16 35 26C35 32.627 30.075 38 24 38C17.925 38 13 32.627 13 26C13 21 15.8 16.5 19 13.5C19 13.5 18.8 18.2 21.5 19.5C21.5 19.5 21 12.5 25.5 7Z"
                fill={`url(#${uid}-outer)`}
            />
            <path
                d="M24 35C26.761 35 29 32.5 29 29.5C29 26.8 26.5 24 24 21.5C21.5 24 19 26.8 19 29.5C19 32.5 21.239 35 24 35Z"
                fill="#FFF1C9"
                fillOpacity="0.65"
            />
        </svg>
    );
}

export function SculptedSparkleIcon({ size = 24, className = "" }: IconProps) {
    const uid = useId();
    return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
            <defs>
                <linearGradient id={`${uid}-star`} x1="6" y1="6" x2="30" y2="30" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFF2CB" />
                    <stop offset="50%" stopColor="#E5B85B" />
                    <stop offset="100%" stopColor="#9A6818" />
                </linearGradient>
            </defs>
            <path
                d="M18 3L21.4 14.6L33 18L21.4 21.4L18 33L14.6 21.4L3 18L14.6 14.6L18 3Z"
                fill={`url(#${uid}-star)`}
            />
        </svg>
    );
}
