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
    name: 'Web Development',
    shortTag: '01 · Websites',
    headline: 'A better website for your business.',
    summary:
      'We build clear, fast websites, online stores, landing pages, and web applications. Everything works smoothly on mobile phones and helps visitors understand your business quickly.',
    audience: 'Small businesses, manufacturing companies, and service teams that want a website customers trust.',
    timeline: 'Depends on scope',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
    deliverables: [
      'Business websites and product catalogues',
      'E-commerce storefronts and landing pages',
      'Clean SEO page structure and mobile responsiveness',
      'Easy content updates and ongoing maintenance'
    ],
    href: '/services/web-development',
    whatsappMessage: 'Hi BITnWit! I would like to discuss building a website for my business.'
  },
  {
    id: 'app',
    icon: LuSmartphone,
    name: 'Mobile Apps',
    shortTag: '02 · Apps',
    headline: 'Turn your idea into an app.',
    summary:
      'We design and build Android and iOS apps using Flutter and modern native frameworks—so your users get a smooth experience on both phones without maintaining two completely separate codebases.',
    audience: 'Founders launching a new product or businesses bringing their services to mobile customers.',
    timeline: 'Milestone-based',
    stack: ['Flutter', 'React Native', 'Firebase', 'SQLite', 'App Store & Play Store'],
    deliverables: [
      'Android and iOS mobile app development',
      'Clickable screen designs before coding starts',
      'Secure user login, push notifications, and backend APIs',
      'Guidance for Google Play Store and Apple App Store release'
    ],
    href: '/services/app-development',
    whatsappMessage: 'Hi BITnWit! I want to talk about building a mobile app.'
  },
  {
    id: 'ai',
    icon: LuCpu,
    name: 'AI & Automation',
    shortTag: '03 · AI Tools',
    headline: 'Spend less time on repetitive tasks.',
    summary:
      'We build practical website chatbots, internal document search helpers, and workflow automations using approved company information—helping small teams respond faster without extra manual work.',
    audience: 'Growing teams spending hours replying to the same questions or copying details between tools.',
    timeline: 'Scoped by workflow',
    stack: ['OpenAI', 'Claude', 'Custom Chatbots', 'Workflow Automation'],
    deliverables: [
      'Website chat assistants using your approved FAQs',
      'Workflow automation between forms, sheets, and CRMs',
      'Document and knowledge-base search helpers',
      'Clear handoff to WhatsApp or your team when needed'
    ],
    href: '/services/ai-integration',
    whatsappMessage: 'Hi BITnWit! I want to explore practical AI and automation for my business.'
  },
  {
    id: 'design',
    icon: LuLayers,
    name: 'UI/UX & Marketing',
    shortTag: '04 · Design & Growth',
    headline: 'Make every interaction easier—and reach the right people.',
    summary:
      'From redesigning confusing websites and app screens to running focused Meta Ads, Google Ads, and SEO audits, we help your business look clear and attract real customer enquiries.',
    audience: 'Businesses updating an old online presence or launching campaigns to bring in steady leads.',
    timeline: 'Design & monthly plans',
    stack: ['Figma', 'Google Analytics 4', 'Technical SEO', 'Meta & Google Ads'],
    deliverables: [
      'Website and mobile app UI/UX design & redesigns',
      'Wireframes, clickable prototypes, and brand guidelines',
      'Technical SEO audits and keyword organization',
      'Paid advertising setup and plain-English reporting'
    ],
    href: '/services/ui-ux-design',
    whatsappMessage: 'Hi BITnWit! I want to discuss UI/UX design, SEO, or digital marketing.'
  },
  {
    id: 'backend',
    icon: LuServer,
    name: 'Custom Software',
    shortTag: '05 · Custom Tools',
    headline: 'Software that works the way you do.',
    summary:
      'When spreadsheets or standard apps cannot keep up with how your business operates, we build tailored admin panels, CRMs, inventory dashboards, and backend APIs built around your exact workflow.',
    audience: 'Manufacturers, distributors, and service companies replacing scattered spreadsheets with one system.',
    timeline: 'Phased delivery',
    stack: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'REST APIs'],
    deliverables: [
      'Custom admin panels and business management dashboards',
      'Bespoke CRM and order-tracking tools',
      'API integrations with billing, payments, and existing software',
      'Full source code handover and clear documentation'
    ],
    href: '/services/custom-code',
    whatsappMessage: 'Hi BITnWit! I need custom software or an internal dashboard for my business.'
  }
];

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
      <div
        role="tablist"
        aria-label="What BITnWit builds"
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
          <div className="lg:col-span-7 lg:pr-10 space-y-6">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#14213D] dark:text-white leading-[1.15]">
              {activeCap.headline}
            </h3>

            <p className="text-base sm:text-lg leading-relaxed text-slate-700 dark:text-[#F4EEE1]/80 max-w-2xl">
              {activeCap.summary}
            </p>

            <div className="border-l-2 border-[#D7263D] pl-4 py-1">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#D7263D]">
                Helpful for
              </span>
              <p className="mt-1 text-sm text-[#14213D] dark:text-[#F4EEE1]/90 font-medium">
                {activeCap.audience}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#F4EEE1]/55">
                Tools we use:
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

          <div className="lg:col-span-5 lg:pl-10 flex flex-col justify-between space-y-8">
            <div>
              <div className="flex items-center justify-between border-b border-[#14213D]/15 dark:border-white/15 pb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#14213D] dark:text-[#F4EEE1]">
                  What is included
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
                <span>Let&apos;s Talk on WhatsApp</span>
              </AnimatedButton>

              <LiquidButton href={activeCap.href}>
                <span>Explore {activeCap.name}</span>
                <LuArrowRight size={14} />
              </LiquidButton>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
