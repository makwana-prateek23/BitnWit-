'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LuGlobe,
  LuSmartphone,
  LuCpu,
  LuServer,
  LuCheck,
  LuArrowRight,
  LuClock,
  LuLayers
} from 'react-icons/lu';
import { AiOutlineWhatsApp } from 'react-icons/ai';

interface Capability {
  id: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  name: string;
  shortTag: string;
  headline: string;
  summary: string;
  audience: string;
  timeline: string;
  stack: string[];
  deliverables: string[];
  href: string;
  whatsappMessage: string;
}

const capabilities: Capability[] = [
  {
    id: 'web',
    icon: LuGlobe,
    name: 'Web Platforms',
    shortTag: 'Fast & SEO',
    headline: 'High-speed websites built to turn visitors into paying customers.',
    summary:
      'We design and code clean, ultra-fast web platforms using Next.js and TypeScript. No bloated page builders, no slow plugins. Your pages load in under a second and look sharp on every phone and screen.',
    audience: 'Growing businesses, ecommerce stores, and service companies that need a website that actually sells.',
    timeline: '2 to 4 weeks',
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Vercel Edge'],
    deliverables: [
      'Mobile-first responsive design tested on real devices',
      'Clean SEO structure and Google Search Console indexation',
      'Sub-second page loading speed (95+ Lighthouse score)',
      'Easy content management so you can update text and images yourself'
    ],
    href: '/services/web-development',
    whatsappMessage: 'Hi BITnWit! I am interested in building a high-speed website for my business.'
  },
  {
    id: 'app',
    icon: LuSmartphone,
    name: 'Mobile Apps',
    shortTag: 'iOS & Android',
    headline: 'Fluid mobile applications people enjoy using every day.',
    summary:
      'Launch on both the Apple App Store and Google Play from a single, reliable codebase. We build with Flutter and React Native so you get native performance, offline sync, and push notifications without paying double the cost.',
    audience: 'Founders building a new digital product or businesses bringing their services to mobile.',
    timeline: '4 to 8 weeks',
    stack: ['Flutter', 'React Native', 'Firebase', 'SQLite Offline', 'Store Deployment'],
    deliverables: [
      'Apple App Store & Google Play Store compliance and launch',
      'Smooth animations and intuitive navigation for iOS and Android',
      'Offline data caching and instant push notifications',
      'Secure login via phone OTP, Google, and Apple ID'
    ],
    href: '/services/app-development',
    whatsappMessage: 'Hi BITnWit! I want to discuss building a mobile app for iOS and Android.'
  },
  {
    id: 'ai',
    icon: LuCpu,
    name: 'Applied AI',
    shortTag: 'AI & Automate',
    headline: 'Practical AI tools that save hours of manual work every week.',
    summary:
      'We build custom AI assistants that know your business inside and out. From answering repetitive customer questions 24/7 to searching internal company documents and automating repetitive back-office tasks.',
    audience: 'Companies spending too much staff time answering the same questions or processing repetitive requests.',
    timeline: '2 to 4 weeks',
    stack: ['OpenAI API', 'Claude 3.5', 'Custom RAG', 'Vector Search', 'LangChain'],
    deliverables: [
      '24/7 automated customer support assistant trained on your FAQs and data',
      'Internal knowledge search across PDFs, spreadsheets, and documents',
      'Human-in-the-loop controls so you always stay in total command',
      'Real-time analytics showing conversations and hours saved'
    ],
    href: '/services/ai-integration',
    whatsappMessage: 'Hi BITnWit! I want to explore how practical AI can automate work in my business.'
  },
  {
    id: 'design',
    icon: LuLayers,
    name: 'UI/UX & Growth',
    shortTag: 'UI/UX Design',
    headline: 'Intuitive product designs that make complex software simple to use.',
    summary:
      'We map user journeys, craft clickable prototypes in Figma, and build scalable design systems. Every layout, button, and interaction is engineered to maximize usability and customer retention.',
    audience: 'Startups preparing for launch or existing platforms needing a professional, modern redesign.',
    timeline: '1 to 3 weeks',
    stack: ['Figma', 'Interactive Prototypes', 'Design Systems', 'User Testing', 'WCAG 2.2 AA'],
    deliverables: [
      'Clickable mobile & desktop prototypes you can test on your phone',
      'Complete component design system with reusable UI tokens',
      'User flow mapping and conversion funnel optimization',
      'Developer handoff with precise spacing, typography, and states'
    ],
    href: '/services/ui-ux-design',
    whatsappMessage: 'Hi BITnWit! I want to discuss UI/UX product design and design systems.'
  },
  {
    id: 'backend',
    icon: LuServer,
    name: 'Custom APIs',
    shortTag: 'APIs & Data',
    headline: 'Reliable backend software tailored to your exact business rules.',
    summary:
      'When off-the-shelf software cannot fit your operations, we build custom databases, internal dashboards, and automated integrations between your CRM, billing, and inventory systems.',
    audience: 'Teams that have outgrown spreadsheets and need a unified system that never crashes.',
    timeline: '3 to 6 weeks',
    stack: ['Node.js', 'Python', 'PostgreSQL', 'Docker', 'REST / GraphQL'],
    deliverables: [
      'Tailored internal portals and dashboards for your employees',
      'Secure database design with automated daily backups',
      'Seamless API integrations with payment gateways, CRMs, and ERPs',
      'Complete documentation and 100% transfer of all source code'
    ],
    href: '/services/custom-code',
    whatsappMessage: 'Hi BITnWit! I need custom backend software and system integrations.'
  }
];

export default function StudioCapabilityConsole() {
  const [activeId, setActiveId] = useState<string>('web');
  const activeIndex = capabilities.findIndex((c) => c.id === activeId);
  const activeCap = capabilities[activeIndex >= 0 ? activeIndex : 0];

  const handleTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = capabilities[(index + 1) % capabilities.length];
      setActiveId(next.id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = capabilities[(index - 1 + capabilities.length) % capabilities.length];
      setActiveId(prev.id);
    }
  };

  return (
    <div className="w-full rounded-3xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-4 sm:p-6 lg:p-8 shadow-sm transition-colors duration-200">
      {/* Top Discipline Switcher Tabs (5 Pillars) */}
      <div
        role="tablist"
        aria-label="Engineering capabilities"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 p-1.5 rounded-2xl bg-[#FCEBE5]/50 dark:bg-white/[0.03] border border-navy/10 dark:border-white/10"
      >
        {capabilities.map((cap, index) => {
          const isActive = cap.id === activeId;
          const Icon = cap.icon;
          return (
            <button
              key={cap.id}
              id={`cap-tab-${cap.id}`}
              role="tab"
              aria-selected={isActive}
              aria-controls={`cap-panel-${cap.id}`}
              tabIndex={isActive ? 0 : -1}
              type="button"
              onClick={() => setActiveId(cap.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={`relative flex flex-col items-start p-3 sm:p-3.5 rounded-xl text-left transition-all duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy dark:focus-visible:ring-cream ${
                isActive
                  ? 'bg-navy text-white shadow-md'
                  : 'text-navy dark:text-cream hover:bg-white/80 dark:hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-1.5 w-full">
                <Icon
                  size={14}
                  className={isActive ? 'text-cream' : 'text-slate-500 dark:text-cream/70'}
                />
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider truncate ${
                    isActive ? 'text-cream/90' : 'text-slate-500 dark:text-cream/60'
                  }`}
                >
                  {cap.shortTag}
                </span>
              </div>
              <span className="mt-1 text-xs sm:text-sm font-bold leading-tight">
                {cap.name}
              </span>
              {isActive && (
                <motion.div
                  layoutId="active-indicator"
                  className="absolute bottom-1.5 left-3 right-3 h-0.5 bg-red rounded-full"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Discipline Presentation Console */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCap.id}
          id={`cap-panel-${activeCap.id}`}
          role="tabpanel"
          aria-labelledby={`cap-tab-${activeCap.id}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="mt-6 lg:mt-8 grid gap-6 lg:grid-cols-12 lg:items-center"
        >
          {/* Left Column: Plain-English Description & Scope */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-navy dark:text-white leading-tight">
              {activeCap.headline}
            </h3>

            <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-cream/80">
              {activeCap.summary}
            </p>

            {/* Audience Context */}
            <div className="rounded-xl border border-navy/10 dark:border-white/10 bg-[#FCEBE5]/40 dark:bg-white/[0.03] p-3.5 sm:p-4">
              <span className="text-xs font-bold uppercase tracking-wider text-navy dark:text-cream">Best for:</span>
              <p className="mt-1 text-xs sm:text-sm text-slate-700 dark:text-cream/90 font-medium leading-relaxed">
                {activeCap.audience}
              </p>
            </div>

            {/* Tech Stack Pills */}
            <div className="pt-1">
              <span className="text-xs font-semibold text-slate-500 dark:text-cream/60">
                Core technologies:
              </span>
              <div className="mt-2 flex flex-wrap gap-1.5 sm:gap-2">
                {activeCap.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium border border-navy/10 dark:border-white/10 bg-white dark:bg-[#070b19] text-navy dark:text-cream shadow-2xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Verified Deliverables & Action Card */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/40 dark:bg-white/[0.03] p-5 sm:p-6 space-y-5 shadow-xs">
            <div>
              <div className="flex items-center justify-between border-b border-navy/10 dark:border-white/10 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-navy dark:text-cream">
                  What you receive
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-cream/80">
                  <LuClock size={13} className="text-red" />
                  {activeCap.timeline}
                </span>
              </div>

              <ul className="mt-4 space-y-2.5">
                {activeCap.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-cream">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-navy text-white text-[10px]">
                      <LuCheck />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-2">
              <a
                href={`https://wa.me/918949728810?text=${encodeURIComponent(activeCap.whatsappMessage)}`}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-red hover:bg-[#c70018] text-white px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors duration-150 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red"
              >
                <AiOutlineWhatsApp size={16} />
                <span>Discuss on WhatsApp</span>
              </a>

              <Link
                href={activeCap.href}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl border border-navy/20 dark:border-white/20 bg-white dark:bg-[#070b19] hover:bg-navy/5 dark:hover:bg-white/10 hover:border-navy dark:hover:border-cream text-navy dark:text-cream px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
              >
                <span>Full details</span>
                <LuArrowRight size={13} className="transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
