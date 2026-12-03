"use client"

import { motion, useReducedMotion } from 'motion/react';
import { EASE_EXPO } from '@/components/ui/MotionPrimitives';

export default function Template({ children }: { children: React.ReactNode }) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, ease: EASE_EXPO }}
        >
            {children}
        </motion.div>
    );
}
