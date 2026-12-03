"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';

interface AuthViewProps {
    type: 'login' | 'signup';
}

export default function AuthView({ type }: AuthViewProps) {
    const router = useRouter();
    const { login, signup, authError, setAuthError } = useApp();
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
        <div className="min-h-screen pt-20 flex items-center justify-center px-4 bg-neutral-950">
            <div className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-[40px] p-10 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-amber-500"></div>

                <h2 className="text-3xl font-black text-white mb-2">{type === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
                <p className="text-neutral-500 mb-10">{type === 'login' ? 'Sign in to access your profile' : 'Join our gourmet community'}</p>

                {authError && (
                    <div role="alert" className="bg-red-500/10 border border-red-500/20 text-red-500 text-sm p-4 rounded-xl mb-6 animate-fade-in">
                        {authError}
                    </div>
                )}

                {successMessage && (
                    <div className="bg-green-500/10 border border-green-500/20 text-green-500 text-sm p-4 rounded-xl mb-6 animate-fade-in">
                        {successMessage}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    {type === 'signup' && (
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-neutral-500 uppercase ml-1">Full Name</label>
                            <input
                                name="name"
                                type="text"
                                required
                                disabled={isLoading}
                                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-amber-500 transition disabled:opacity-50"
                                placeholder="John Doe"
                            />
                        </div>
                    )}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-neutral-500 uppercase ml-1">Email Address</label>
                        <input
                            name="email"
                            type="email"
                            required
                            disabled={isLoading}
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-amber-500 transition disabled:opacity-50"
                            placeholder="name@example.com"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-neutral-500 uppercase ml-1">Password</label>
                        <input
                            name="password"
                            type="password"
                            required
                            disabled={isLoading}
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-amber-500 transition disabled:opacity-50"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-white font-black rounded-xl transition shadow-lg shadow-amber-500/20 mt-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {isLoading ? (
                            <>
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                {type === 'login' ? 'Logging in...' : 'Creating Account...'}
                            </>
                        ) : (
                            type === 'login' ? 'SIGN IN' : 'SIGN UP'
                        )}
                    </button>
                </form>

                <div className="mt-8 pt-8 border-t border-neutral-800 text-center">
                    <p className="text-neutral-500 text-sm">
                        {type === 'login' ? "Don't have an account?" : "Already have an account?"}
                        <Link
                            href={type === 'login' ? '/auth/signup' : '/auth/login'}
                            className="text-amber-500 font-bold ml-2 hover:underline"
                        >
                            {type === 'login' ? 'Create One' : 'Sign In'}
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
