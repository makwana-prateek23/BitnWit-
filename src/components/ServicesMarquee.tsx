'use client';

import React from 'react';
import Link from 'next/link';
import {
  LuGlobe,
  LuSmartphone,
  LuCpu,
  LuLayers,
  LuServer,
  LuSparkles,
  LuArrowUpRight
} from 'react-icons/lu';

interface MarqueeItem {
  label: string;
  category: string;
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const defaultItems: MarqueeItem[] = [
  { label: 'High-Speed Web Platforms', category: 'Next.js 14', href: '/services/web-development', icon: LuGlobe },
  { label: 'iOS & Android Mobile Apps', category: 'Flutter / Native', href: '/services/app-development', icon: LuSmartphone },
  { label: 'Applied AI & RAG Workflows', category: 'OpenAI / Claude', href: '/services/ai-integration', icon: LuCpu },
  { label: 'Product UI/UX & Design Systems', category: 'Figma / Tokens', href: '/services/ui-ux-design', icon: LuLayers },
  { label: 'Custom APIs & Cloud DBs', category: 'Node / PostgreSQL', href: '/services/custom-code', icon: LuServer },
  { label: 'Technical SEO & Performance', category: 'Core Web Vitals', href: '/services/seo-analytics', icon: LuSparkles }
];

export default function ServicesMarquee({ items = defaultItems }: { items?: MarqueeItem[] }) {
  // Duplicate array to create a seamless infinite loop
  const list = [...items, ...items];

  return (
    <div className="relative w-full overflow-hidden border-y border-navy/15 dark:border-white/10 bg-[#F4EEE1]/60 dark:bg-white/[0.02] py-3.5 sm:py-4 transition-colors">
      {/* Left/Right Vignette gradients for seamless fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-cream dark:from-ink to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-cream dark:from-ink to-transparent z-10" />

      <div className="flex w-max marquee-track hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
        {list.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Link
              key={idx}
              href={item.href}
              className="group mx-3 sm:mx-5 inline-flex items-center gap-2.5 rounded-full border border-navy/15 dark:border-white/10 bg-white dark:bg-[#14213D] px-4 py-1.5 text-xs font-semibold text-navy dark:text-cream shadow-2xs transition-all duration-150 hover:border-red hover:text-red hover:shadow-xs active:scale-[0.98]"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-navy/5 text-navy dark:bg-white/10 dark:text-cream group-hover:bg-red group-hover:text-white transition-colors">
                <Icon size={12} />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-cream/60 group-hover:text-red">
                {item.category}
              </span>
              <span className="text-slate-800 dark:text-cream font-medium">
                {item.label}
              </span>
              <LuArrowUpRight size={13} className="text-slate-400 group-hover:text-red group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
