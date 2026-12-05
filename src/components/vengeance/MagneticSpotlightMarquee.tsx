'use client';

import React, { useRef, useState } from 'react';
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
import { cn } from '@/lib/utils';

interface MarqueeItem {
  label: string;
  category: string;
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const defaultItems: MarqueeItem[] = [
  { label: 'Web Development', category: 'Websites', href: '/services/web-development', icon: LuGlobe },
  { label: 'Mobile App Development', category: 'Android & iOS', href: '/services/app-development', icon: LuSmartphone },
  { label: 'AI & Automation', category: 'Chatbots & Tools', href: '/services/ai-integration', icon: LuCpu },
  { label: 'UI/UX Design', category: 'Web & Mobile UI', href: '/services/ui-ux-design', icon: LuLayers },
  { label: 'Custom Software', category: 'Dashboards & CRM', href: '/services/custom-code', icon: LuServer },
  { label: 'SEO & Digital Marketing', category: 'Search & Ads', href: '/services/seo-analytics', icon: LuSparkles }
];

/**
 * Vengeance UI — MagneticSpotlightMarquee
 * Borderless full-bleed continuous marquee with pointer-reactive radial spotlight glow.
 */
export function MagneticSpotlightMarquee({
  items = defaultItems,
  className = ''
}: {
  items?: MarqueeItem[];
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });
  const list = [...items, ...items, ...items];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={cn(
        'relative w-full overflow-hidden border-y border-[#14213D]/14 dark:border-white/12 bg-transparent py-5 transition-colors',
        className
      )}
    >
      {/* Pointer Spotlight Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spot.x}px ${spot.y}px, rgba(215, 38, 61, 0.08), transparent 70%)`
        }}
      />

      {/* Edge Fade Masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-[#F4EEE1] dark:from-[#0B0B0C] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-[#F4EEE1] dark:from-[#0B0B0C] to-transparent" />

      <div className="flex w-max marquee-track hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
        {list.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Link
              key={idx}
              href={item.href}
              className="group mx-5 sm:mx-8 inline-flex items-center gap-3 text-sm font-semibold text-[#14213D] dark:text-[#F4EEE1] transition-colors hover:text-[#D7263D]"
            >
              <Icon size={15} className="text-[#D7263D] shrink-0" />
              <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500 dark:text-[#F4EEE1]/55">
                {item.category}
              </span>
              <span className="text-base font-bold tracking-tight">{item.label}</span>
              <LuArrowUpRight
                size={14}
                className="text-slate-400 group-hover:text-[#D7263D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
              <span className="ml-4 text-[#14213D]/20 dark:text-white/20 select-none">/</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default MagneticSpotlightMarquee;
