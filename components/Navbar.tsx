"use client"

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, LogOut, LayoutDashboard, Utensils } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function Navbar() {
    const pathname = usePathname();
    const { user, profile, cart, logout } = useApp();
    const [showLogoutMenu, setShowLogoutMenu] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const handleLogout = () => {
        setIsLoggingOut(true);
        setTimeout(() => {
            logout();
            setIsLoggingOut(false);
            setShowLogoutMenu(false);
        }, 1500);
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800">
            <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 cursor-pointer">
                    <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
                        <Utensils className="text-white w-6 h-6" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white uppercase">Savory & Sage</span>
                </Link>

                <div className="hidden md:flex items-center gap-8 text-neutral-400 text-sm font-medium">
                    <Link
                        href="/"
                        className={pathname === '/' ? 'text-amber-500' : 'hover:text-white transition'}
                    >
                        HOME
                    </Link>
                    <Link
                        href="/menu"
                        className={pathname === '/menu' ? 'text-amber-500' : 'hover:text-white transition'}
                    >
                        MENU
                    </Link>
                    {profile?.role === 'admin' && (
                        <Link
                            href="/dashboard"
                            className={`${pathname === '/dashboard' ? 'text-amber-500' : 'hover:text-white transition'} flex items-center gap-1`}
                        >
                            <LayoutDashboard size={16} /> DASHBOARD
                        </Link>
                    )}
                </div>

                <div className="flex items-center gap-4">
                    <Link
                        href="/cart"
                        className="relative p-2 text-neutral-400 hover:text-white transition"
                    >
                        <ShoppingBag size={24} />
                        {cart.length > 0 && (
                            <span className="absolute top-0 right-0 bg-amber-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                                {cart.length}
                            </span>
                        )}
                    </Link>

                    {user ? (
                        <div className="flex items-center gap-4 relative">
                            <span className="hidden sm:block text-sm text-neutral-300 font-medium">Hi, {profile?.name}</span>
                            <div className="relative">
                                <button
                                    onClick={() => setShowLogoutMenu(!showLogoutMenu)}
                                    className="p-2 text-neutral-400 hover:text-white transition"
                                >
                                    <LogOut size={22} />
                                </button>

                                {showLogoutMenu && (
                                    <div className="absolute right-0 mt-2 w-48 bg-neutral-900 border border-neutral-800 rounded-xl shadow-2xl overflow-hidden animate-fade-in">
                                        {isLoggingOut ? (
                                            <div className="p-4 flex flex-col items-center justify-center gap-2">
                                                <svg className="animate-spin h-5 w-5 text-amber-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                <span className="text-xs text-neutral-400 font-medium">Logging out...</span>
                                            </div>
                                        ) : (
                                            <>
                                                <button
                                                    onClick={handleLogout}
                                                    className="w-full px-4 py-3 text-left text-sm text-red-400 hover:bg-neutral-800 transition flex items-center gap-2"
                                                >
                                                    <LogOut size={16} />
                                                    <span>Logout</span>
                                                </button>
                                                <div className="px-4 py-2 bg-neutral-800/50 border-t border-neutral-800">
                                                    <p className="text-xs text-neutral-500 text-center">👋 Bye! See you soon</p>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <Link
                            href="/auth/login"
                            className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-full text-sm font-bold transition shadow-lg shadow-amber-500/20"
                        >
                            LOGIN
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
