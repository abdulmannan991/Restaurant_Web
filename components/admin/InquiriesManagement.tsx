"use client"

import { useEffect, useState } from 'react';
import { Mail, Trash2, RefreshCw } from 'lucide-react';
import { contactApi, type ContactMessage } from '@/lib/api';
import { useToast } from '@/context/ToastContext';
import { EditorialSkeleton } from '@/components/ui/MotionPrimitives';

export default function InquiriesManagement() {
    const { showToast } = useToast();
    const [messages, setMessages] = useState<ContactMessage[]>([]);
    const [loading, setLoading] = useState(true);

    const loadMessages = async () => {
        try {
            setLoading(true);
            const data = await contactApi.getMessages();
            setMessages(data);
        } catch (err: unknown) {
            showToast(err instanceof Error ? err.message : 'Failed to load inquiries', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadMessages();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleDelete = async (id: number) => {
        try {
            await contactApi.deleteMessage(id);
            setMessages((prev) => prev.filter((m) => m.id !== id));
            showToast('Inquiry removed', 'success');
        } catch (err: unknown) {
            showToast(err instanceof Error ? err.message : 'Failed to delete inquiry', 'error');
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1A16]">
                        Guest Inquiries &amp; Table Requests
                    </h2>
                    <p className="text-[#6B6358] text-sm">
                        Messages submitted via the Contact &amp; Reservations desk
                    </p>
                </div>
                <button
                    type="button"
                    onClick={loadMessages}
                    className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#FFFFFF] border border-[rgba(30,26,22,0.12)] hover:border-[#B4521F] text-xs uppercase tracking-[0.16em] font-semibold text-[#1E1A16] inline-flex items-center gap-2 self-start sm:self-auto cursor-pointer transition"
                >
                    <RefreshCw size={15} />
                    <span>Refresh</span>
                </button>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[1, 2].map((n) => (
                        <EditorialSkeleton key={n} className="h-48" />
                    ))}
                </div>
            ) : messages.length === 0 ? (
                <div className="bg-[#FFFFFF] border border-[rgba(30,26,22,0.10)] rounded-[var(--radius-lg)] p-16 text-center shadow-[var(--shadow-card)]">
                    <Mail className="mx-auto text-[#6B6358]/60 mb-4" size={44} />
                    <p className="font-display text-2xl text-[#1E1A16] mb-1">No inquiries yet</p>
                    <p className="text-[#6B6358] text-sm">Customer messages and reservation requests will appear here.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className="bg-[#FFFFFF] border border-[rgba(30,26,22,0.10)] hover:border-[rgba(180,82,31,0.3)] rounded-[var(--radius-md)] p-6 shadow-[var(--shadow-card)] flex flex-col justify-between gap-4 transition-colors"
                        >
                            <div className="space-y-3">
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <h3 className="font-display text-xl font-semibold text-[#1E1A16]">
                                            {msg.name}
                                        </h3>
                                        <a
                                            href={`mailto:${msg.email}`}
                                            className="text-xs font-mono text-[#B4521F] hover:underline"
                                        >
                                            {msg.email}
                                        </a>
                                    </div>
                                    <span className="font-mono text-[11px] text-[#6B6358]">
                                        {new Date(msg.created_at).toLocaleString()}
                                    </span>
                                </div>
                                <p className="text-[#6B6358] text-sm leading-relaxed bg-[#FBF7EF] border border-[rgba(30,26,22,0.08)] rounded-xl p-4">
                                    {msg.message}
                                </p>
                            </div>
                            <div className="flex justify-end">
                                <button
                                    type="button"
                                    onClick={() => handleDelete(msg.id)}
                                    className="min-h-[40px] px-4 py-2 rounded-xl bg-[#F3D9CF]/60 hover:bg-[#F3D9CF] border border-[#B8332A]/25 text-[#B8332A] text-xs uppercase tracking-wider font-semibold inline-flex items-center gap-2 cursor-pointer transition"
                                >
                                    <Trash2 size={14} />
                                    <span>Archive</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
