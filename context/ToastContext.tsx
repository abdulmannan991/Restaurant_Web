"use client"

import { createContext, useContext, useState, ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, AlertCircle, Info } from 'lucide-react';
import { SculptedSealCheckIcon } from '@/components/ui/SculptedIcons';

interface Toast {
    id: string;
    message: string;
    type: 'success' | 'error' | 'info';
}

interface ToastContextType {
    showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
        const id = Date.now().toString();
        setToasts(prev => [...prev, { id, message, type }]);

        setTimeout(() => {
            setToasts(prev => prev.filter(toast => toast.id !== id));
        }, 3000);
    };

    const removeToast = (id: string) => {
        setToasts(prev => prev.filter(toast => toast.id !== id));
    };

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <div
                aria-live="polite"
                className="fixed top-24 right-4 left-4 sm:left-auto z-[110] flex flex-col gap-3 pointer-events-none"
            >
                <AnimatePresence mode="popLayout">
                    {toasts.map((toast) => (
                        <motion.div
                            key={toast.id}
                            layout
                            initial={{ opacity: 0, x: 56, scale: 0.9 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 40, scale: 0.94 }}
                            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                            role="status"
                            className={`pointer-events-auto bg-[#FFFFFF]/95 backdrop-blur-md border rounded-2xl p-4 shadow-[var(--shadow-card)] flex items-center gap-3.5 sm:min-w-[320px] max-w-md ${
                                toast.type === 'error'
                                    ? 'border-[#B8332A]/40'
                                    : toast.type === 'info'
                                    ? 'border-[#3F5A46]/40'
                                    : 'border-[rgba(30,26,22,0.12)]'
                            }`}
                        >
                            <div className="shrink-0 flex items-center justify-center">
                                {toast.type === 'error' ? (
                                    <div className="w-9 h-9 rounded-xl bg-[#F3D9CF] border border-[#B8332A]/30 flex items-center justify-center text-[#B8332A]">
                                        <AlertCircle size={18} />
                                    </div>
                                ) : toast.type === 'info' ? (
                                    <div className="w-9 h-9 rounded-xl bg-[#E4ECE3] border border-[#3F5A46]/30 flex items-center justify-center text-[#3F5A46]">
                                        <Info size={18} />
                                    </div>
                                ) : (
                                    <SculptedSealCheckIcon size={34} />
                                )}
                            </div>
                            <p className="text-[#1E1A16] text-sm font-medium flex-1 leading-snug">{toast.message}</p>
                            <button
                                type="button"
                                onClick={() => removeToast(toast.id)}
                                aria-label="Dismiss notification"
                                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-[#6B6358] hover:text-[#1E1A16] hover:bg-[#F4EEDF] transition cursor-pointer"
                            >
                                <X size={16} />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);
    if (context === undefined) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
}
