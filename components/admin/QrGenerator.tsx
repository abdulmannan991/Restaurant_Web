"use client"

import { useState } from 'react';
import QRCode from 'qrcode';
import { QrCode, Download, ExternalLink, Copy, Check } from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import {
    EditorialInput,
    EditorialLabel,
    MagneticButton,
} from '@/components/ui/MotionPrimitives';
import { SculptedClocheIcon } from '@/components/ui/SculptedIcons';

export default function QrGenerator() {
    const { showToast } = useToast();

    const [tableNumber, setTableNumber] = useState('1');
    const [baseUrl, setBaseUrl] = useState(() =>
        typeof window !== 'undefined' ? window.location.origin : 'https://savoryandsage.vercel.app'
    );
    const [includeCardFrame, setIncludeCardFrame] = useState(true);
    const [generatedDataUrl, setGeneratedDataUrl] = useState<string>('');
    const [generatedUrl, setGeneratedUrl] = useState<string>('');
    const [generatedTable, setGeneratedTable] = useState<string>('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [copied, setCopied] = useState(false);

    const buildTargetUrl = (tbl: string, originUrl: string) => {
        const cleanOrigin = originUrl.trim().replace(/\/+$/, '');
        return `${cleanOrigin}/menu?table=${encodeURIComponent(tbl.trim())}`;
    };

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        const trimmedTable = tableNumber.trim();
        const trimmedBase = baseUrl.trim();
        if (!trimmedTable) {
            showToast('Please enter a table number', 'error');
            return;
        }
        if (!trimmedBase) {
            showToast('Please enter the website base URL', 'error');
            return;
        }

        setIsGenerating(true);
        try {
            const targetUrl = buildTargetUrl(trimmedTable, trimmedBase);

            if (!includeCardFrame) {
                const plainUrl = await QRCode.toDataURL(targetUrl, {
                    width: 640,
                    margin: 3,
                    errorCorrectionLevel: 'H',
                    color: {
                        dark: '#1E1A16',
                        light: '#FFFFFF',
                    },
                });
                setGeneratedDataUrl(plainUrl);
                setGeneratedUrl(targetUrl);
                setGeneratedTable(trimmedTable);
                showToast(`QR code generated for Table #${trimmedTable}`, 'success');
                return;
            }

            // Compose a printable luxury Ivory Garden table tent card (800x1040 PNG)
            const qrCanvas = document.createElement('canvas');
            await QRCode.toCanvas(qrCanvas, targetUrl, {
                width: 480,
                margin: 2,
                errorCorrectionLevel: 'H',
                color: {
                    dark: '#1E1A16',
                    light: '#FFFFFF',
                },
            });

            const card = document.createElement('canvas');
            card.width = 800;
            card.height = 1040;
            const ctx = card.getContext('2d');
            if (!ctx) throw new Error('Canvas context unavailable');

            // Cream Background
            ctx.fillStyle = '#FBF7EF';
            ctx.fillRect(0, 0, card.width, card.height);

            // Outer Gold Hairline Frame
            ctx.strokeStyle = '#D9A441';
            ctx.lineWidth = 4;
            ctx.strokeRect(32, 32, card.width - 64, card.height - 64);

            ctx.strokeStyle = 'rgba(30, 26, 22, 0.14)';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(46, 46, card.width - 92, card.height - 92);

            // Brand Title
            ctx.fillStyle = '#1E1A16';
            ctx.textAlign = 'center';
            ctx.font = 'bold 44px Georgia, serif';
            ctx.fillText('SAVORY & SAGE', card.width / 2, 128);

            ctx.fillStyle = '#3F5A46';
            ctx.font = '600 18px sans-serif';
            ctx.fillText('FINE DINING  •  EST. 1999', card.width / 2, 166);

            // Terracotta Table Badge
            const badgeW = 290;
            const badgeH = 56;
            const badgeX = (card.width - badgeW) / 2;
            const badgeY = 200;
            ctx.fillStyle = '#B4521F';
            ctx.beginPath();
            ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 28);
            ctx.fill();

            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 26px monospace';
            ctx.fillText(`TABLE #${trimmedTable.toUpperCase()}`, card.width / 2, badgeY + 37);

            // White QR Frame
            const qrBoxSize = 540;
            const qrBoxX = (card.width - qrBoxSize) / 2;
            const qrBoxY = 296;
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.roundRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 28);
            ctx.fill();
            ctx.strokeStyle = 'rgba(30, 26, 22, 0.12)';
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.drawImage(qrCanvas, qrBoxX + 30, qrBoxY + 30, 480, 480);

            // Footer Callout
            ctx.fillStyle = '#1E1A16';
            ctx.font = 'italic 30px Georgia, serif';
            ctx.fillText('Scan to Explore Menu & Order', card.width / 2, 902);

            ctx.fillStyle = '#6B6358';
            ctx.font = '16px monospace';
            const displayUrl = targetUrl.length > 52 ? `${targetUrl.slice(0, 49)}...` : targetUrl;
            ctx.fillText(displayUrl, card.width / 2, 948);

            setGeneratedDataUrl(card.toDataURL('image/png'));
            setGeneratedUrl(targetUrl);
            setGeneratedTable(trimmedTable);
            showToast(`Printable QR card ready for Table #${trimmedTable}`, 'success');
        } catch (err: unknown) {
            showToast(err instanceof Error ? err.message : 'Failed to generate QR code', 'error');
        } finally {
            setIsGenerating(false);
        }
    };

    const handleDownload = () => {
        if (!generatedDataUrl) return;
        const safeName = generatedTable.toLowerCase().replace(/[^a-z0-9-_]+/g, '-');
        const link = document.createElement('a');
        link.href = generatedDataUrl;
        link.download = `savory-sage-table-${safeName}-qr.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast('QR PNG downloaded!', 'success');
    };

    const handleCopyLink = async () => {
        if (!generatedUrl) return;
        try {
            await navigator.clipboard.writeText(generatedUrl);
            setCopied(true);
            showToast('Table URL copied!', 'success');
            setTimeout(() => setCopied(false), 1800);
        } catch {
            showToast('Could not copy link', 'error');
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1A16]">
                    Table QR Code Studio
                </h2>
                <p className="text-[#6B6358] text-sm">
                    Generate &amp; download printable table QR PNGs so guests scan and get their table number locked automatically
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Form Controls */}
                <form
                    onSubmit={handleGenerate}
                    className="lg:col-span-6 bg-[#FFFFFF] border border-[rgba(30,26,22,0.12)] rounded-[var(--radius-lg)] p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-6"
                >
                    <div className="flex items-center gap-3 pb-4 border-b border-[rgba(30,26,22,0.08)]">
                        <div className="w-11 h-11 rounded-2xl bg-[#FBF7EF] border border-[rgba(30,26,22,0.10)] flex items-center justify-center">
                            <SculptedClocheIcon size={24} />
                        </div>
                        <div>
                            <h3 className="font-display text-xl font-semibold text-[#1E1A16]">
                                Configure Table QR
                            </h3>
                            <p className="text-xs text-[#6B6358]">
                                Automatically uses your active site domain
                            </p>
                        </div>
                    </div>

                    <div>
                        <EditorialLabel>Table Number / Label</EditorialLabel>
                        <EditorialInput
                            type="text"
                            required
                            value={tableNumber}
                            onChange={(e) => setTableNumber(e.target.value)}
                            placeholder="e.g. 5 or VIP-2"
                        />
                    </div>

                    <div>
                        <EditorialLabel>Website Base URL</EditorialLabel>
                        <EditorialInput
                            type="url"
                            required
                            value={baseUrl}
                            onChange={(e) => setBaseUrl(e.target.value)}
                            placeholder="https://your-restaurant.vercel.app"
                        />
                        <p className="text-[11px] text-[#6B6358] mt-1.5">
                            Defaults to your current origin (<span className="font-mono">localhost:3000</span> locally, or your Vercel domain when live).
                        </p>
                    </div>

                    <label className="flex items-center gap-3 p-4 rounded-2xl bg-[#F4EEDF]/70 border border-[rgba(30,26,22,0.08)] cursor-pointer">
                        <input
                            type="checkbox"
                            checked={includeCardFrame}
                            onChange={(e) => setIncludeCardFrame(e.target.checked)}
                            className="w-4 h-4 accent-[#B4521F] cursor-pointer"
                        />
                        <div>
                            <span className="text-sm font-semibold text-[#1E1A16] block">
                                Branded Printable Table Card
                            </span>
                            <span className="text-xs text-[#6B6358]">
                                Includes Savory &amp; Sage header and Table # badge ready for printing
                            </span>
                        </div>
                    </label>

                    <MagneticButton
                        type="submit"
                        disabled={isGenerating}
                        variant="primary"
                        className="w-full py-4 text-xs uppercase tracking-[0.18em] font-bold"
                    >
                        <QrCode size={17} />
                        <span>{isGenerating ? 'Generating...' : 'Generate QR Code'}</span>
                    </MagneticButton>
                </form>

                {/* Preview & Download Card */}
                <div className="lg:col-span-6 bg-[#FFFFFF] border border-[rgba(30,26,22,0.12)] rounded-[var(--radius-lg)] p-6 sm:p-8 shadow-[var(--shadow-card)] flex flex-col items-center justify-center min-h-[420px]">
                    {!generatedDataUrl ? (
                        <div className="text-center max-w-xs space-y-3 py-8">
                            <div className="w-16 h-16 mx-auto rounded-2xl bg-[#F4EEDF] border border-[rgba(30,26,22,0.10)] flex items-center justify-center text-[#B4521F]">
                                <QrCode size={32} />
                            </div>
                            <h3 className="font-display text-2xl font-semibold text-[#1E1A16]">
                                Preview Ready
                            </h3>
                            <p className="text-sm text-[#6B6358]">
                                Enter a table number on the left and click <strong>Generate QR Code</strong> to preview and download its PNG.
                            </p>
                        </div>
                    ) : (
                        <div className="w-full flex flex-col items-center gap-5">
                            <div className="relative rounded-2xl overflow-hidden border border-[rgba(30,26,22,0.12)] shadow-md bg-[#FBF7EF] max-w-[300px] w-full">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={generatedDataUrl}
                                    alt={`QR Code for Table ${generatedTable}`}
                                    className="w-full h-auto block"
                                />
                            </div>

                            <div className="w-full bg-[#F4EEDF] border border-[rgba(30,26,22,0.10)] rounded-xl px-4 py-2.5 flex items-center justify-between gap-2">
                                <span className="font-mono text-xs text-[#1E1A16] truncate">
                                    {generatedUrl}
                                </span>
                                <button
                                    type="button"
                                    onClick={handleCopyLink}
                                    aria-label="Copy generated QR link"
                                    className="min-w-[36px] min-h-[36px] rounded-lg bg-[#FFFFFF] border border-[rgba(30,26,22,0.10)] flex items-center justify-center text-[#1E1A16] hover:text-[#B4521F] cursor-pointer shrink-0"
                                >
                                    {copied ? <Check size={15} className="text-[#3F5A46]" /> : <Copy size={15} />}
                                </button>
                            </div>

                            <div className="w-full flex flex-col sm:flex-row gap-3">
                                <MagneticButton
                                    onClick={handleDownload}
                                    variant="primary"
                                    className="flex-1 py-3.5 text-xs uppercase tracking-[0.16em] font-bold"
                                >
                                    <Download size={16} />
                                    <span>Download PNG</span>
                                </MagneticButton>
                                <a
                                    href={generatedUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 min-h-[44px] px-5 py-3 rounded-full bg-[#E4ECE3] hover:bg-[#D5E3D3] text-[#3F5A46] text-xs uppercase tracking-[0.16em] font-bold inline-flex items-center justify-center gap-2 transition"
                                >
                                    <span>Test Table Link</span>
                                    <ExternalLink size={15} />
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
