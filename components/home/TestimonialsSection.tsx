"use client"

import { Star } from 'lucide-react';

// PLACEHOLDER: Editorial guest testimonials & press blurbs (not fetched from backend)
const ROW_ONE = [
    {
        quote: 'The saffron risotto and truffle ribeye feel like classical opera rendered with modern restraint.',
        author: 'Amina K.',
        context: 'Tasting Menu Guest • Placeholder',
    },
    {
        quote: 'Every plate arrived balanced to the degree—even our home delivery felt like sitting at table four.',
        author: 'Daniel R.',
        context: 'Weekend Order • Placeholder',
    },
    {
        quote: 'Warm light, crisp herbs, and sauces that linger long after the final spoonful.',
        author: 'The Culinary Ledger',
        context: 'Press Review • Placeholder',
    },
    {
        quote: 'Chef Dubois turns simple garden sage into an unforgettable signature note.',
        author: 'Sana M.',
        context: 'Anniversary Dinner • Placeholder',
    },
];

// PLACEHOLDER: Second marquee row of editorial guest testimonials
const ROW_TWO = [
    {
        quote: 'From salmon carpaccio to vanilla bean panna cotta, pacing and plating are effortless.',
        author: 'Farhan A.',
        context: 'Dine-in Guest • Placeholder',
    },
    {
        quote: 'An architectural room with genuine hospitality—never stuffy, always deeply attentive.',
        author: 'City Dining Guide',
        context: 'Editorial Note • Placeholder',
    },
    {
        quote: 'The lobster mac balances comfort and haute cuisine better than anywhere else in the city.',
        author: 'Nadia T.',
        context: 'Regular Guest • Placeholder',
    },
    {
        quote: 'A timeless standard: twenty-five years in and still pushing every seasonal menu forward.',
        author: 'Omar S.',
        context: 'Private Cellar Event • Placeholder',
    },
];

function TestimonialCard({ quote, author, context }: { quote: string; author: string; context: string }) {
    return (
        <div className="w-[310px] sm:w-[360px] shrink-0 bg-[#FFFFFF] border border-[rgba(30,26,22,0.10)] rounded-[var(--radius-md)] p-6 shadow-[var(--shadow-card)] flex flex-col justify-between gap-4">
            <div className="flex gap-1 text-[#D9A441]">
                {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={13} fill="currentColor" />
                ))}
            </div>
            <p className="font-display italic text-lg text-[#1E1A16] leading-snug">
                &ldquo;{quote}&rdquo;
            </p>
            <div className="pt-3 border-t border-[rgba(30,26,22,0.08)] flex items-center justify-between text-xs">
                <span className="font-semibold text-[#1E1A16]">{author}</span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#6B6358]">{context}</span>
            </div>
        </div>
    );
}

export default function TestimonialsSection() {
    return (
        <section className="py-20 sm:py-28 bg-[#F4EEDF]/65 border-y border-[rgba(30,26,22,0.08)] overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B4521F] font-semibold block mb-2">
                        07 • Guest Voices
                    </span>
                    <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1E1A16] tracking-tight leading-none">
                        Words From <span className="italic text-[#B4521F]">Our Table</span>
                    </h2>
                </div>
                <span className="font-mono text-xs text-[#6B6358] uppercase tracking-[0.16em]">
                    4.9 ★ Average Rating • 10K+ Guests
                </span>
            </div>

            <div className="space-y-6 marquee-pause">
                {/* Row 1: Leftward */}
                <div className="overflow-hidden">
                    <div className="flex gap-6 w-max animate-marquee px-3">
                        {[...ROW_ONE, ...ROW_ONE].map((item, i) => (
                            <TestimonialCard key={`r1-${i}`} {...item} />
                        ))}
                    </div>
                </div>

                {/* Row 2: Rightward */}
                <div className="overflow-hidden">
                    <div className="flex gap-6 w-max animate-marquee-reverse px-3">
                        {[...ROW_TWO, ...ROW_TWO].map((item, i) => (
                            <TestimonialCard key={`r2-${i}`} {...item} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
