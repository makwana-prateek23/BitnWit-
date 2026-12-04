'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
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
import { AnimatedButton, LiquidButton } from './vengeance/AnimatedButton';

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
    shortTag: '01 · Web',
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
    shortTag: '02 · Apps',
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
    shortTag: '03 · AI',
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
    shortTag: '04 · Design',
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
    shortTag: '05 · Systems',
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

/**
 * Borderless Editorial Capability Switcher (No Boxed Cards)
 */
export default function StudioCapabilityConsole() {
  const [activeId, setActiveId] = useState<string>('web');
  const prefersReducedMotion = useReducedMotion();
  const activeIndex = capabilities.findIndex((c) => c.id === activeId);
  const activeCap = capabilities[activeIndex >= 0 ? activeIndex : 0];

  const handleTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveId(capabilities[(index + 1) % capabilities.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveId(capabilities[(index - 1 + capabilities.length) % capabilities.length].id);
    }
  };

  return (
    <div className="w-full border-t border-[#14213D]/15 dark:border-white/15">
      {/* Hairline-separated Discipline Tab Bar (Zero outer card box) */}
      <div
        role="tablist"
        aria-label="Engineering capabilities"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-b border-[#14213D]/15 dark:border-white/15"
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
              className={`relative flex min-h-[68px] flex-col items-start justify-center px-4 py-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7263D] ${
                isActive
                  ? 'text-[#14213D] dark:text-white bg-[#14213D]/[0.04] dark:bg-white/[0.04]'
                  : 'text-slate-600 dark:text-[#F4EEE1]/65 hover:text-[#14213D] dark:hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <Icon size={14} className={isActive ? 'text-[#D7263D]' : 'text-current opacity-70'} />
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider">
                  {cap.shortTag}
                </span>
              </div>
              <span className="mt-1 text-sm sm:text-base font-bold tracking-tight">
                {cap.name}
              </span>
              {isActive && (
                <motion.div
                  layoutId="active-capability-rule"
                  transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#D7263D]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Borderless Two-Column Editorial Presentation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCap.id}
          id={`cap-panel-${activeCap.id}`}
          role="tabpanel"
          aria-labelledby={`cap-tab-${activeCap.id}`}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-10 lg:grid-cols-12 lg:divide-x lg:divide-[#14213D]/15 dark:lg:divide-white/15 py-8 sm:py-12"
        >
          {/* Left Column: Headline, Description, Best For & Stack */}
          <div className="lg:col-span-7 lg:pr-10 space-y-6">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#14213D] dark:text-white leading-[1.15]">
              {activeCap.headline}
            </h3>

            <p className="text-base sm:text-lg leading-relaxed text-slate-700 dark:text-[#F4EEE1]/80 max-w-2xl">
              {activeCap.summary}
            </p>

            <div className="border-l-2 border-[#D7263D] pl-4 py-1">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#D7263D]">
                Ideal for
              </span>
              <p className="mt-1 text-sm text-[#14213D] dark:text-[#F4EEE1]/90 font-medium">
                {activeCap.audience}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#F4EEE1]/55">
                Stack:
              </span>
              {activeCap.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs font-semibold text-[#14213D] dark:text-[#F4EEE1]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Hairline Deliverables List + Vengeance UI Buttons */}
          <div className="lg:col-span-5 lg:pl-10 flex flex-col justify-between space-y-8">
            <div>
              <div className="flex items-center justify-between border-b border-[#14213D]/15 dark:border-white/15 pb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#14213D] dark:text-[#F4EEE1]">
                  What you receive
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#D7263D]">
                  <LuClock size={13} />
                  {activeCap.timeline}
                </span>
              </div>

              <ul className="mt-5 divide-y divide-[#14213D]/10 dark:divide-white/10">
                {activeCap.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 py-3 text-sm text-slate-800 dark:text-[#F4EEE1]/90">
                    <LuCheck size={16} className="mt-0.5 shrink-0 text-[#D7263D]" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <AnimatedButton
                href={`https://wa.me/918949728810?text=${encodeURIComponent(activeCap.whatsappMessage)}`}
                external
              >
                <AiOutlineWhatsApp size={17} />
                <span>Discuss on WhatsApp</span>
              </AnimatedButton>

              <LiquidButton href={activeCap.href}>
                <span>Full details</span>
                <LuArrowRight size={14} />
              </LiquidButton>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
