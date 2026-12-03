"use client"

import { useId } from 'react';

interface IconProps {
    size?: number;
    className?: string;
}

/**
 * 3D-styled layered SVG icons updated for the Ivory Garden palette:
 * Champagne Gold (#E8C27A / #D9A441), Sage (#3F5A46 / #6F8B74), Terracotta (#B4521F), Cream (#FBF7EF).
 */

export function SculptedClocheIcon({ size = 28, className = "" }: IconProps) {
    const uid = useId();
    return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
            <defs>
                <linearGradient id={`${uid}-dome`} x1="10" y1="12" x2="38" y2="34" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F8E7BF" />
                    <stop offset="50%" stopColor="#E8C27A" />
                    <stop offset="100%" stopColor="#B8832A" />
                </linearGradient>
                <linearGradient id={`${uid}-base`} x1="6" y1="34" x2="42" y2="38" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#8F6520" />
                    <stop offset="50%" stopColor="#F5DEA7" />
                    <stop offset="100%" stopColor="#8F6520" />
                </linearGradient>
            </defs>
            <ellipse cx="24" cy="40" rx="18" ry="2.8" fill="#1E1A16" fillOpacity="0.16" />
            <circle cx="24" cy="12.5" r="3.2" fill={`url(#${uid}-dome)`} />
            <path d="M9 33C9 23.611 15.716 16 24 16C32.284 16 39 23.611 39 33H9Z" fill={`url(#${uid}-dome)`} />
            <path d="M14.5 29C15.2 23.5 19 19.6 24 19" stroke="#FFFFFF" strokeOpacity="0.72" strokeWidth="2.4" strokeLinecap="round" />
            <rect x="6" y="33" width="36" height="4" rx="2" fill={`url(#${uid}-base)`} />
        </svg>
    );
}

export function SculptedPlateIcon({ size = 28, className = "" }: IconProps) {
    const uid = useId();
    return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
            <defs>
                <linearGradient id={`${uid}-rim`} x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="60%" stopColor="#F4EEDF" />
                    <stop offset="100%" stopColor="#E4D8BE" />
                </linearGradient>
                <linearGradient id={`${uid}-gold`} x1="12" y1="12" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F0CF85" />
                    <stop offset="100%" stopColor="#B8832A" />
                </linearGradient>
            </defs>
            <circle cx="24" cy="26" r="18.5" fill="#1E1A16" fillOpacity="0.14" />
            <circle cx="24" cy="24" r="18.5" fill={`url(#${uid}-rim)`} stroke={`url(#${uid}-gold)`} strokeWidth="1.8" />
            <circle cx="24" cy="24" r="12" fill="#FBF7EF" stroke="rgba(30,26,22,0.12)" strokeWidth="1" />
            <circle cx="24" cy="24" r="3.2" fill="#B4521F" />
        </svg>
    );
}

export function SculptedSageLeafIcon({ size = 28, className = "" }: IconProps) {
    const uid = useId();
    return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
            <defs>
                <linearGradient id={`${uid}-leaf`} x1="10" y1="38" x2="38" y2="10" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#2F4635" />
                    <stop offset="55%" stopColor="#3F5A46" />
                    <stop offset="100%" stopColor="#97B29B" />
                </linearGradient>
            </defs>
            <path d="M38 10C22 10 12 20 12 34C26 34 38 24 38 10Z" fill={`url(#${uid}-leaf)`} />
            <path d="M10 38C16 30 24 22 33 15" stroke="#F8E7BF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
    );
}

export function SculptedSealCheckIcon({ size = 28, className = "" }: IconProps) {
    const uid = useId();
    return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
            <defs>
                <linearGradient id={`${uid}-badge`} x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#5D8066" />
                    <stop offset="55%" stopColor="#3F5A46" />
                    <stop offset="100%" stopColor="#26382B" />
                </linearGradient>
            </defs>
            <circle cx="24" cy="25.5" r="18" fill="#1E1A16" fillOpacity="0.16" />
            <circle cx="24" cy="24" r="18" fill={`url(#${uid}-badge)`} />
            <circle cx="24" cy="24" r="14.5" stroke="#E4ECE3" strokeOpacity="0.45" strokeWidth="1.2" />
            <path
                d="M17 24.5L21.8 29.2L31.5 19"
                stroke="#FFFFFF"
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
                    <stop offset="0%" stopColor="#E8915C" />
                    <stop offset="55%" stopColor="#B4521F" />
                    <stop offset="100%" stopColor="#7B320D" />
                </linearGradient>
            </defs>
            <path
                d="M25.5 7C25.5 7 35 16 35 26C35 32.627 30.075 38 24 38C17.925 38 13 32.627 13 26C13 21 15.8 16.5 19 13.5C19 13.5 18.8 18.2 21.5 19.5C21.5 19.5 21 12.5 25.5 7Z"
                fill={`url(#${uid}-outer)`}
            />
            <path
                d="M24 35C26.761 35 29 32.5 29 29.5C29 26.8 26.5 24 24 21.5C21.5 24 19 26.8 19 29.5C19 32.5 21.239 35 24 35Z"
                fill="#FBF7EF"
                fillOpacity="0.72"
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
                    <stop offset="0%" stopColor="#F5DEA7" />
                    <stop offset="50%" stopColor="#D9A441" />
                    <stop offset="100%" stopColor="#9A6818" />
                </linearGradient>
            </defs>
            <path d="M18 3L21.4 14.6L33 18L21.4 21.4L18 33L14.6 21.4L3 18L14.6 14.6L18 3Z" fill={`url(#${uid}-star)`} />
        </svg>
    );
}

export function SculptedDeliveryIcon({ size = 32, className = "" }: IconProps) {
    const uid = useId();
    return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
            <defs>
                <linearGradient id={`${uid}-box`} x1="8" y1="12" x2="40" y2="38" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#DC7A48" />
                    <stop offset="55%" stopColor="#B4521F" />
                    <stop offset="100%" stopColor="#7C3410" />
                </linearGradient>
            </defs>
            <ellipse cx="24" cy="41" rx="16" ry="2.5" fill="#1E1A16" fillOpacity="0.15" />
            <rect x="8" y="14" width="32" height="23" rx="6" fill={`url(#${uid}-box)`} />
            <path d="M18 14V11C18 8.79 19.79 7 22 7H26C28.21 7 30 8.79 30 11V14" stroke="#D9A441" strokeWidth="2.5" />
            <rect x="14" y="22" width="20" height="3" rx="1.5" fill="#FBF7EF" fillOpacity="0.85" />
        </svg>
    );
}
