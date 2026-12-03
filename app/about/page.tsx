import Image from 'next/image';
import {
    SculptedSparkleIcon,
    SculptedFlameIcon,
    SculptedSageLeafIcon,
    SculptedClocheIcon,
} from '@/components/ui/SculptedIcons';
import { ArchitecturalCTABand } from '@/components/ui/CTASections';

const CORE_VALUES = [
    {
        num: '01',
        Icon: SculptedSparkleIcon,
        title: 'Excellence',
        desc: 'Striving for precision in every glaze, reduction, and plated course.',
    },
    {
        num: '02',
        Icon: SculptedFlameIcon,
        title: 'Passion',
        desc: 'Reverence for hearth cooking and classical discipline drives our kitchen.',
    },
    {
        num: '03',
        Icon: SculptedSageLeafIcon,
        title: 'Community',
        desc: 'Long-standing partnerships with organic farmers and coastal harvesters.',
    },
    {
        num: '04',
        Icon: SculptedClocheIcon,
        title: 'Innovation',
        desc: 'Honoring French roots while evolving modern botanical gastronomy.',
    },
];

const CHEFS = [
    {
        name: 'Chef Alexandre Dubois',
        role: 'Executive Chef',
        img: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&q=80&w=800',
    },
    {
        name: 'Chef Maria Rodriguez',
        role: 'Pastry Chef',
        img: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&q=80&w=800',
    },
    {
        name: 'Chef Kenji Tanaka',
        role: 'Sous Chef',
        img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800',
    },
];

export default function AboutPage() {
    return (
        <div className="bg-[#FBF7EF] text-[#1E1A16] pt-28 sm:pt-36 pb-10">
            <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-20 sm:mb-28">
                <div className="relative mb-14 pb-8 border-b border-[rgba(30,26,22,0.10)] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                    <div>
                        <span className="text-[11px] uppercase tracking-[0.24em] text-[#B4521F] font-semibold block mb-3">
                            Heritage &amp; Craft
                        </span>
                        <h1 className="font-display text-5xl sm:text-7xl font-semibold text-[#1E1A16] tracking-tight leading-[0.95]">
                            Our <span className="italic text-[#B4521F]">Story</span>
                        </h1>
                    </div>
                    <div className="font-mono text-5xl sm:text-7xl font-bold text-stroke-ink select-none leading-none">
                        1999
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                    <div className="lg:col-span-6 relative h-[420px] sm:h-[520px] rounded-[var(--radius-lg)] overflow-hidden border border-[rgba(30,26,22,0.12)] shadow-[var(--shadow-card)] editorial-photo">
                        <Image
                            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1200"
                            alt="Savory and Sage Restaurant Interior"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>

                    <div className="lg:col-span-6 space-y-6">
                        <span className="inline-block px-3.5 py-1 rounded-full bg-[#E4ECE3] text-[#3F5A46] font-mono text-xs uppercase tracking-[0.18em] font-semibold">
                            Twenty-Five Years of Service
                        </span>
                        <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#1E1A16] leading-[1.06] tracking-tight">
                            Where Tradition Meets <span className="italic text-[#B4521F]">Innovation</span>
                        </h2>
                        <p className="text-[#6B6358] text-base sm:text-lg leading-relaxed">
                            Founded in 1999, Savory &amp; Sage has been at the forefront of fine dining, combining classical French techniques with modern culinary innovation. Our commitment to excellence has earned us three Michelin stars and the loyalty of guests worldwide.
                        </p>
                        <p className="text-[#6B6358] text-base sm:text-lg leading-relaxed">
                            Every dish tells a story, crafted with locally-sourced ingredients and international flavors. Our team of award-winning chefs brings decades of experience to create unforgettable dining rituals.
                        </p>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-20 sm:mb-28">
                <div className="mb-12">
                    <span className="text-[11px] uppercase tracking-[0.24em] text-[#B4521F] font-semibold block mb-2">
                        Philosophy
                    </span>
                    <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#1E1A16] tracking-tight">
                        Our Core <span className="italic text-[#B4521F]">Values</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {CORE_VALUES.map((value) => (
                        <div
                            key={value.num}
                            className="bg-[#FFFFFF] border border-[rgba(30,26,22,0.10)] hover:border-[rgba(180,82,31,0.32)] rounded-[var(--radius-md)] p-7 transition-colors duration-300 shadow-[var(--shadow-card)] flex flex-col justify-between"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <span className="font-mono text-xs text-[#6B6358]">{value.num}</span>
                                <div className="w-12 h-12 rounded-2xl bg-[#FBF7EF] border border-[rgba(30,26,22,0.10)] flex items-center justify-center">
                                    <value.Icon size={26} />
                                </div>
                            </div>
                            <div>
                                <h3 className="font-display text-2xl font-semibold text-[#1E1A16] mb-2">
                                    {value.title}
                                </h3>
                                <p className="text-[#6B6358] text-sm leading-relaxed">{value.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-10">
                <div className="mb-12">
                    <span className="text-[11px] uppercase tracking-[0.24em] text-[#B4521F] font-semibold block mb-2">
                        The Brigade
                    </span>
                    <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#1E1A16] tracking-tight">
                        Meet Our <span className="italic text-[#B4521F]">Chefs</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {CHEFS.map((chef) => (
                        <article
                            key={chef.name}
                            className="group relative overflow-hidden rounded-[var(--radius-lg)] border border-[rgba(30,26,22,0.10)] hover:border-[rgba(180,82,31,0.35)] h-[420px] editorial-photo shadow-[var(--shadow-card)] transition-colors duration-300"
                        >
                            <Image
                                src={chef.img}
                                alt={chef.name}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-[var(--ease-out-expo)]"
                            />
                            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[#FFFFFF]/92 backdrop-blur-md border border-[rgba(30,26,22,0.10)] p-5 z-10">
                                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B4521F] font-semibold mb-1">
                                    {chef.role}
                                </p>
                                <h3 className="font-display text-2xl font-semibold text-[#1E1A16]">
                                    {chef.name}
                                </h3>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <ArchitecturalCTABand />
        </div>
    );
}
