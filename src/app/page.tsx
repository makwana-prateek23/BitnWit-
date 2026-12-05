import type { Metadata } from 'next';
import { AiOutlineArrowRight, AiOutlineMail, AiOutlineWhatsApp } from 'react-icons/ai';
import { LuCheck } from 'react-icons/lu';
import MascotImage from '../components/MascotImage';
import Reveal from '../components/Reveal';
import TalkToRabbitButton from '../components/TalkToRabbitButton';
import StudioCapabilityConsole from '../components/StudioCapabilityConsole';
import ServicesFaqAccordion from '../components/ServicesFaqAccordion';
import JsonLd from '../components/JsonLd';
import { services, collaborationProfiles } from '../data/content';
import {
  AnimatedRays,
  PerspectiveGrid,
  AnimatedButton,
  LiquidButton,
  RadialGlowButton,
  LineHoverLink,
  CornerButton,
  StaggerText,
  FlipText,
  StatsCounter,
  AsciiGlitchRipple,
  ImageRevealList,
  HighlightGrid,
  CursorCard,
  MagneticSpotlightMarquee,
  SharedTooltipAvatars,
  type RevealListItem,
  type HighlightCell,
  type AvatarPerson
} from '../components/vengeance';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bitnwit.com';

export const metadata: Metadata = {
  title: 'BITnWit | Digital Solutions for Growing Businesses',
  description:
    'Good ideas deserve good execution. BITnWit builds business websites, mobile apps, custom software, SEO, and digital marketing for growing businesses in India and worldwide.',
  alternates: { canonical: '/' }
};

const whyWorkWithUsCells: HighlightCell[] = [
  {
    id: 'why-1',
    index: '01',
    eyebrow: 'Direct Contact',
    title: 'Talk directly to the builders',
    description:
      'You speak directly with Sandeep Kumar and Prateek Makwana—the technical team designing and writing your software—without layers of account managers.'
  },
  {
    id: 'why-2',
    index: '02',
    eyebrow: 'Clarity',
    title: 'Plain English, clear scope',
    description:
      'We explain options simply, share a written scope before starting, and keep milestones easy to track.'
  },
  {
    id: 'why-3',
    index: '03',
    eyebrow: 'Ownership',
    title: 'Full ownership stays with you',
    description:
      'Your domain, website, source code, design files, and cloud accounts stay in your name from day one.'
  },
  {
    id: 'why-4',
    index: '04',
    eyebrow: 'Built to Last',
    title: 'Practical, maintainable work',
    description:
      'We avoid unnecessary complexity so your website or software stays fast, reliable on phones, and easy to update later.'
  }
];

const processCells: HighlightCell[] = [
  {
    id: 'step-01',
    index: '01',
    eyebrow: 'Understand',
    title: 'Listen & Plan',
    description:
      'We learn how your business works, what customers ask for, and agree on a practical plan and timeline.',
    meta: 'Written Project Scope'
  },
  {
    id: 'step-02',
    index: '02',
    eyebrow: 'Design',
    title: 'Layout & Preview',
    description:
      'We sketch the page structure or app screens so you can click through and suggest changes early.',
    meta: 'Design & Flow Preview'
  },
  {
    id: 'step-03',
    index: '03',
    eyebrow: 'Build',
    title: 'Build & Review',
    description:
      'We develop your website, app, or dashboard in steady steps and share private preview links along the way.',
    meta: 'Working Staging Link'
  },
  {
    id: 'step-04',
    index: '04',
    eyebrow: 'Launch',
    title: 'Launch & Handover',
    description:
      'We publish everything cleanly on your domain, check mobile usability and SEO, and transfer full repository access.',
    meta: 'Complete Handover'
  }
];

const workItems: RevealListItem[] = [
  {
    id: 'resume-iq',
    index: '01',
    category: 'Live Internal Product',
    badge: 'Live Web App',
    title: 'ResumeIQ Workspace',
    summary:
      'Built internally at BITnWit: upload an existing resume, compare it against a job description, edit in a live preview, and export an ATS-ready PDF or Word file.',
    meta: '2026',
    tags: ['Next.js', 'TypeScript', 'PDF & DOCX Export'],
    image: '/work-resume-iq.png',
    imageAlt: 'ResumeIQ workspace showing structured resume editing',
    href: '/work/resume-iq',
    externalHref: 'https://resume-iq-nine-ruby.vercel.app/'
  },
  {
    id: 'service-website',
    index: '02',
    category: 'Product Concept',
    title: 'SME & Manufacturer Business Website',
    summary:
      'A clear, mobile-first website concept showing how manufacturers and B2B service companies can present catalogues and capture WhatsApp enquiries.',
    meta: 'Reference Build',
    tags: ['Business Website', 'SEO Structure', 'WhatsApp Enquiries'],
    image: '/services/web-development-v2.png',
    imageAlt: 'Website layout built for manufacturers and service teams',
    href: '/work/service-website'
  },
  {
    id: 'app-concept',
    index: '03',
    category: 'Product Concept',
    title: 'Mobile App MVP Prototype',
    summary:
      'A focused mobile prototype flow built to validate an app idea with real Android and iOS users before full backend investment.',
    meta: 'Reference Build',
    tags: ['Flutter', 'Android & iOS', 'User Flows'],
    image: '/services/app-development-v2.png',
    imageAlt: 'Mobile product screens for Android and iOS',
    href: '/work/app-concept'
  },
  {
    id: 'operations-dashboard',
    index: '04',
    category: 'Live Internal Product',
    title: 'BITnWit Operations & Admin Console',
    summary:
      'Our custom internal admin panel powering lead management, services, projects, blog articles, and SEO settings without third-party CMS bloat.',
    meta: '2026',
    tags: ['Custom Software', 'MongoDB', 'Admin Dashboard'],
    image: '/services/custom-code.png',
    imageAlt: 'Custom operations dashboard interface',
    href: '/work/operations-dashboard'
  }
];

const leadershipAvatars: AvatarPerson[] = [
  {
    id: 'sk',
    initials: 'SK',
    name: 'Sandeep Kumar',
    role: 'Founder',
    detail: 'Web & Apps'
  },
  {
    id: 'pm',
    initials: 'PM',
    name: 'Prateek Makwana',
    role: 'Technical Head',
    detail: 'Software & Systems'
  }
];

export default function HomePage() {
  const allServicesCells: HighlightCell[] = services.map((s, idx) => ({
    id: s.slug,
    index: `0${idx + 1}`,
    eyebrow: s.eyebrow,
    title: s.title,
    description: s.headline + ' ' + s.description,
    meta: 'View details',
    href: `/services/${s.slug}`
  }));

  const clientSectorCells: HighlightCell[] = collaborationProfiles.map((c, idx) => ({
    id: c.initials,
    index: `0${idx + 1}`,
    eyebrow: c.type,
    title: c.name,
    description: c.work
  }));

  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'BITnWit | Digital Solutions for Growing Businesses',
    url: siteUrl,
    description:
      'Good ideas deserve good execution. BITnWit builds websites, mobile apps, custom software, SEO, and digital marketing for growing businesses.',
    mainEntity: { '@id': `${siteUrl}/#organization` }
  };

  return (
    <main className="min-h-screen overflow-x-clip transition-colors duration-300">
      <JsonLd data={homeJsonLd} />

      {/* ============================================================= 1. HERO */}
      <AnimatedRays className="border-b border-[#14213D]/14 dark:border-white/12">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 pt-8 sm:pt-12 lg:pt-14 pb-12 lg:pb-16">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#14213D]/12 dark:border-white/12">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono font-bold tracking-wider text-[#14213D] dark:text-[#F4EEE1]">
              <span className="h-2 w-2 rounded-full bg-[#D7263D]" aria-hidden="true" />
              <AsciiGlitchRipple text="DIGITAL SOLUTIONS FOR GROWING BUSINESSES" />
            </div>

            <div className="flex items-center gap-3">
              <SharedTooltipAvatars items={leadershipAvatars} />
              <span className="text-xs font-mono text-slate-600 dark:text-[#F4EEE1]/70 hidden sm:inline">
                BITnWit Technologies Pvt. Ltd.
              </span>
            </div>
          </div>

          <div className="grid lg:grid-cols-[1.2fr_.8fr] lg:items-center gap-12 lg:gap-16 pt-10 sm:pt-12">
            <div className="space-y-7">
              <h1 className="font-display hero-heading text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-[4rem] 2xl:text-[4.5rem] leading-[1.06] text-[#14213D] dark:text-white">
                <StaggerText
                  text="Good ideas deserve good execution."
                  highlightWords={['good', 'execution.']}
                />
              </h1>

              <p className="max-w-2xl text-base sm:text-xl leading-relaxed text-slate-700 dark:text-[#F4EEE1]/80">
                We help businesses build better{' '}
                <CursorCard
                  href="/services/web-development"
                  image="/services/web-development-v2.png"
                  description="Clear, mobile-friendly websites and online stores built for growing businesses."
                >
                  websites
                </CursorCard>
                ,{' '}
                <CursorCard
                  href="/services/app-development"
                  image="/services/app-development-v2.png"
                  description="Android and iOS mobile apps built with Flutter and clean product design."
                >
                  mobile apps
                </CursorCard>{' '}
                and digital solutions. From the first idea to the final launch, we keep things simple and focused on what matters.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <AnimatedButton href="/contact">
                  <AiOutlineWhatsApp size={18} />
                  <span>Let&apos;s Talk</span>
                </AnimatedButton>

                <LiquidButton href="/work">
                  <span>Explore Our Work</span>
                  <AiOutlineArrowRight size={15} />
                </LiquidButton>
              </div>
            </div>

            {/* Selective Bitty Mascot Stage */}
            <Reveal direction="left" delay={0.12} className="relative flex flex-col items-center justify-center lg:pr-8">
              <div className="relative flex items-center justify-center py-2">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-64 w-64 sm:h-72 sm:w-72 rounded-full border border-dashed border-[#14213D]/15 dark:border-white/15"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-48 w-48 sm:h-52 sm:w-52 rounded-full border border-[#D7263D]/25"
                />
                <MascotImage size={205} className="relative z-10" />
              </div>

              <div className="mt-4 flex flex-col items-center text-center gap-3 max-w-xs">
                <p className="font-mono text-[11px] uppercase tracking-widest text-slate-600 dark:text-[#F4EEE1]/70">
                  Bitty · Studio Guide
                </p>
                <TalkToRabbitButton>
                  <CornerButton>
                    <span>Ask Bitty a quick question</span>
                    <AiOutlineArrowRight size={13} />
                  </CornerButton>
                </TalkToRabbitButton>
              </div>
            </Reveal>
          </div>

          {/* Grounded Studio Facts Strip (Zero Fabricated Numbers) */}
          <div className="mt-14 pt-8 border-t border-[#14213D]/14 dark:border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x divide-[#14213D]/14 dark:divide-white/12">
            <div className="sm:pr-8">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#14213D] dark:text-white">
                <StatsCounter value={8} suffix=" Services" />
              </p>
              <p className="mt-1 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-[#F4EEE1]/65">
                Websites, Apps, Marketing &amp; Custom Software
              </p>
            </div>
            <div className="sm:px-8">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#D7263D]">
                India &amp; Global
              </p>
              <p className="mt-1 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-[#F4EEE1]/65">
                Remote Collaboration Across Time Zones
              </p>
            </div>
            <div className="sm:pl-8">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#14213D] dark:text-white">
                Direct Team
              </p>
              <p className="mt-1 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-[#F4EEE1]/65">
                Work With the Engineers Building Your Project
              </p>
            </div>
          </div>
        </div>
      </AnimatedRays>

      {/* ============================================================= 2. SERVICES MARQUEE */}
      <MagneticSpotlightMarquee />

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 space-y-24 lg:space-y-32 py-20 lg:py-28">
        {/* ============================================================= 3. WHAT WE DO */}
        <Reveal as="section" className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
                <span className="h-[2px] w-6 bg-[#D7263D]" aria-hidden="true" />
                <span>01 / What We Do</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-[#14213D] dark:text-white">
                <StaggerText text="Practical digital work for real business needs" />
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-[#F4EEE1]/75 max-w-md leading-relaxed">
              Choose a category below to see what we build, who it helps, and what is included.
            </p>
          </div>

          <StudioCapabilityConsole />
        </Reveal>

        {/* ============================================================= 4. ABOUT BITnWit */}
        <Reveal as="section" className="grid lg:grid-cols-12 gap-10 items-start border-y border-[#14213D]/14 dark:border-white/12 py-16">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
              <span className="h-[2px] w-6 bg-[#D7263D]" aria-hidden="true" />
              <span>02 / About BITnWit</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-[#14213D] dark:text-white">
              A small, focused technology team you can actually talk to.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6 text-base sm:text-lg leading-relaxed text-slate-700 dark:text-[#F4EEE1]/80">
            <p>
              BITnWit Technologies Pvt. Ltd. helps growing businesses build their digital presence cleanly—without confusing agency jargon or bloated timelines.
            </p>
            <p>
              Led directly by Sandeep Kumar (Founder) and Prateek Makwana (Technical Head), we handle websites, mobile apps, design, SEO, marketing, and custom tools under one roof so everything works together smoothly.
            </p>
            <div className="pt-2">
              <LineHoverLink href="/about" className="text-sm">
                <span>Read more about BITnWit and our team</span>
                <AiOutlineArrowRight size={14} />
              </LineHoverLink>
            </div>
          </div>
        </Reveal>

        {/* ============================================================= 5. WHY WORK WITH US */}
        <Reveal as="section" className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
                <span className="h-[2px] w-6 bg-[#D7263D]" aria-hidden="true" />
                <span>03 / Why Work With Us</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-[#14213D] dark:text-white">
                <StaggerText text="Straightforward work, honest communication" />
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-[#F4EEE1]/75 max-w-md">
              How we keep projects simple, transparent, and dependable from day one.
            </p>
          </div>

          <HighlightGrid cells={whyWorkWithUsCells} columns={4} />
        </Reveal>

        {/* ============================================================= 6. OUR SERVICES (8 CORE SERVICES) */}
        <Reveal as="section" className="space-y-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
                <span className="h-[2px] w-6 bg-[#D7263D]" aria-hidden="true" />
                <span>04 / Our Services</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-[#14213D] dark:text-white">
                <StaggerText text="Everything your business needs online" />
              </h2>
            </div>

            <LineHoverLink href="/services" className="text-sm">
              <span>Compare all 8 services</span>
              <AiOutlineArrowRight size={14} />
            </LineHoverLink>
          </div>

          <HighlightGrid cells={allServicesCells} columns={4} />
        </Reveal>

        {/* ============================================================= 7. OUR WORK */}
        <Reveal as="section" className="space-y-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
                <span className="h-[2px] w-6 bg-[#D7263D]" aria-hidden="true" />
                <span>05 / Our Work</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-[#14213D] dark:text-white">
                <StaggerText text="Live products and solution concepts" />
              </h2>
              <p className="text-sm sm:text-base text-slate-700 dark:text-[#F4EEE1]/75">
                Each entry clearly marks whether it is a live BITnWit product or a reference concept built to demonstrate our approach.
              </p>
            </div>

            <LineHoverLink href="/work" className="text-sm">
              <span>See all projects &amp; concepts</span>
              <AiOutlineArrowRight size={14} />
            </LineHoverLink>
          </div>

          <ImageRevealList items={workItems} />
        </Reveal>

        {/* ============================================================= 8. HOW WE WORK */}
        <Reveal as="section" className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
              <span className="h-[2px] w-6 bg-[#D7263D]" aria-hidden="true" />
              <span>06 / How We Work</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-[#14213D] dark:text-white">
              <StaggerText text="Four simple steps from idea to launch" />
            </h2>
          </div>

          <HighlightGrid cells={processCells} columns={4} />
        </Reveal>
      </div>

      {/* ============================================================= 9. WHO WE WORK WITH */}
      <PerspectiveGrid className="bg-[#0B0B0C] dark:bg-[#14213D]/35 text-white border-y border-white/12 py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
                <span className="h-[2px] w-6 bg-[#D7263D]" aria-hidden="true" />
                <span>07 / Who We Work With</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-white">
                Built for SMEs, manufacturers, startups &amp; growing teams
              </h2>
            </div>

            <LineHoverLink href="/clients" className="text-sm text-[#F4EEE1] dark:text-[#F4EEE1]">
              <span>Explore how we help each business type</span>
              <AiOutlineArrowRight size={14} />
            </LineHoverLink>
          </div>

          <HighlightGrid cells={clientSectorCells} columns={3} darkSurface />
        </div>
      </PerspectiveGrid>

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 space-y-24 lg:space-y-32 py-20 lg:py-28">
        {/* ============================================================= 10. FAQ */}
        <Reveal as="section" className="max-w-4xl mx-auto space-y-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
              <span className="h-[2px] w-6 bg-[#D7263D]" aria-hidden="true" />
              <span>08 / Common Questions</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-[#14213D] dark:text-white">
              Clear answers before we start
            </h2>
          </div>

          <ServicesFaqAccordion />
        </Reveal>

        {/* ============================================================= 11. FINAL CTA */}
        <Reveal as="section" className="border-t border-[#14213D]/15 dark:border-white/15 pt-16 sm:pt-20 text-center space-y-8">
          <div className="max-w-3xl mx-auto space-y-5">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
              Start Your Project
            </p>

            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#14213D] dark:text-white leading-[1.08]">
              <FlipText>Have a business idea? Let&apos;s build it well.</FlipText>
            </h2>

            <p className="text-base sm:text-lg text-slate-700 dark:text-[#F4EEE1]/80 leading-relaxed max-w-2xl mx-auto">
              Tell us what you need—whether it is a business website, mobile app, custom dashboard, or marketing help. We will reply clearly with next steps.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <AnimatedButton
                href="https://wa.me/918949728810?text=Hi%20BITnWit!%20I%20would%20like%20to%20discuss%20a%20project."
                external
              >
                <AiOutlineWhatsApp size={19} />
                <span>Message on WhatsApp</span>
              </AnimatedButton>

              <RadialGlowButton href="/contact">
                <AiOutlineMail size={17} />
                <span>Go to Contact Form</span>
              </RadialGlowButton>
            </div>

            <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-slate-600 dark:text-[#F4EEE1]/75">
              <span className="inline-flex items-center gap-1.5">
                <LuCheck className="text-[#D7263D]" /> Plain-English Scope
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LuCheck className="text-[#D7263D]" /> Direct Team Contact
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LuCheck className="text-[#D7263D]" /> Full Ownership
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
