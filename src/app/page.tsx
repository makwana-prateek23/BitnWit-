import { AiOutlineArrowRight, AiOutlineMail, AiOutlineWhatsApp } from 'react-icons/ai';
import { LuCheck } from 'react-icons/lu';
import MascotImage from '../components/MascotImage';
import Reveal from '../components/Reveal';
import TalkToRabbitButton from '../components/TalkToRabbitButton';
import StudioCapabilityConsole from '../components/StudioCapabilityConsole';
import ServicesFaqAccordion from '../components/ServicesFaqAccordion';
import {
  AnimatedRays,
  PerspectiveGrid,
  AnimatedButton,
  LiquidButton,
  RadialGlowButton,
  LineHoverLink,
  CornerButton,
  StaggerText,
  MorphText,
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

const sprintCells: HighlightCell[] = [
  {
    id: 'step-01',
    index: '01',
    eyebrow: 'Day 1–3',
    title: 'Discovery & Scope',
    description:
      'We clarify your goals, users, and constraints. You get a written sprint plan with fixed costs and zero hidden fees.',
    meta: 'Fixed Sprint Proposal'
  },
  {
    id: 'step-02',
    index: '02',
    eyebrow: 'Week 1–2',
    title: 'Prototypes & Flows',
    description:
      'We design the interface and tap-through mobile flows so you can test the real experience before full engineering begins.',
    meta: 'Interactive Prototype'
  },
  {
    id: 'step-03',
    index: '03',
    eyebrow: 'Week 2–4',
    title: 'Sprint Engineering',
    description:
      'Senior engineers code your product in lean sprints with private weekly staging previews you can test live.',
    meta: 'Weekly Staging Builds'
  },
  {
    id: 'step-04',
    index: '04',
    eyebrow: 'Week 4+',
    title: 'Launch & Handover',
    description:
      'We deploy to your domains, verify speed and SEO, and transfer 100% source code, repositories, and credentials.',
    meta: '100% IP & Code Transfer'
  }
];

const commitmentCells: HighlightCell[] = [
  {
    id: 'diff-1',
    index: '01',
    eyebrow: 'Leadership',
    title: 'Direct Senior Access',
    description:
      'Collaborate directly with technical leadership (Sandeep & Prateek). Zero account managers or junior hand-offs.'
  },
  {
    id: 'diff-2',
    index: '02',
    eyebrow: 'Predictability',
    title: 'Fixed Sprint Pricing',
    description:
      'Every sprint starts with locked milestones, clear deliverables, and transparent pricing. Zero surprise hourly bills.'
  },
  {
    id: 'diff-3',
    index: '03',
    eyebrow: 'Ownership',
    title: '100% Code Ownership',
    description:
      'You own every line of code, design file, and database schema from day one with zero vendor lock-in.'
  },
  {
    id: 'diff-4',
    index: '04',
    eyebrow: 'Performance',
    title: 'Production Speed',
    description:
      'Engineered with modern Next.js and mobile stacks built for sub-second loading and 95+ Core Web Vitals.'
  }
];

const workItems: RevealListItem[] = [
  {
    id: 'resume-iq',
    index: '01',
    category: 'AI Product',
    badge: 'Live in Production',
    title: 'ResumeIQ Workspace',
    summary:
      'An intelligent workspace that extracts resume data, scores job-description match, highlights keyword gaps, and exports ATS-ready resumes.',
    meta: '2026',
    tags: ['Next.js 14', 'PDF Parser', 'AI Match Engine'],
    image: '/work-resume-iq.png',
    imageAlt: 'ResumeIQ workspace preview',
    href: '/work/resume-iq',
    externalHref: 'https://resume-iq-nine-ruby.vercel.app/'
  },
  {
    id: 'service-website',
    index: '02',
    category: 'Web Engineering',
    title: 'High-Speed Service Platform',
    summary:
      'A conversion-focused web platform turning complex services into an effortless buyer journey with sub-second page transitions.',
    meta: '2026',
    tags: ['Next.js', 'Technical SEO', 'Analytics'],
    image: '/services/web-development-v2.png',
    imageAlt: 'High-speed website showcase',
    href: '/work/service-website'
  },
  {
    id: 'app-concept',
    index: '03',
    category: 'Mobile App',
    title: 'Cross-Platform App Concept',
    summary:
      'A mobile-first MVP prototype validated with real iOS and Android users before full backend investment.',
    meta: '2026',
    tags: ['Flutter', 'User Flows', 'iOS & Android'],
    image: '/services/app-development-v2.png',
    imageAlt: 'Mobile app MVP preview',
    href: '/work/app-concept'
  },
  {
    id: 'ai-workflow',
    index: '04',
    category: 'AI Automation',
    title: 'AI-Assisted Support Workflow',
    summary:
      'Knowledge-grounded assistant with human escalation rules that cuts response delays while keeping teams in control.',
    meta: '2026',
    tags: ['RAG Pipeline', 'Workflow Design', 'Guardrails'],
    image: '/services/ai-integration-v2.png',
    imageAlt: 'AI workflow integration preview',
    href: '/work/ai-support-workflow'
  }
];

const leadershipAvatars: AvatarPerson[] = [
  {
    id: 'sk',
    initials: 'SK',
    name: 'Sandeep Kumar',
    role: 'Founder',
    detail: 'Frontend & Apps'
  },
  {
    id: 'pm',
    initials: 'PM',
    name: 'Prateek Makwana',
    role: 'Technical Head',
    detail: 'Systems & AI'
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-clip transition-colors duration-300">
      {/* ============================================================= 1. BORDERLESS STUDIO HERO */}
      <AnimatedRays className="border-b border-[#14213D]/14 dark:border-white/12">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 pt-8 sm:pt-12 lg:pt-14 pb-12 lg:pb-16">
          {/* Top Studio Availability & Leadership Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#14213D]/12 dark:border-white/12">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono font-bold tracking-wider text-[#14213D] dark:text-[#F4EEE1]">
              <span className="h-2 w-2 rounded-full bg-[#D7263D]" aria-hidden="true" />
              <AsciiGlitchRipple text="AVAILABLE FOR SPRINTS" />
              <span className="text-[#14213D]/30 dark:text-white/25">/</span>
              <span className="text-slate-600 dark:text-[#F4EEE1]/70">PAN-INDIA &amp; GLOBAL REMOTE</span>
            </div>

            <div className="flex items-center gap-3">
              <SharedTooltipAvatars items={leadershipAvatars} />
              <span className="text-xs font-mono text-slate-600 dark:text-[#F4EEE1]/70 hidden sm:inline">
                Direct Senior Engineering Team
              </span>
            </div>
          </div>

          {/* Open Two-Column Hero Canvas (Zero Card Enclosures) */}
          <div className="grid lg:grid-cols-[1.22fr_.78fr] lg:items-center gap-12 lg:gap-16 pt-10 sm:pt-14">
            <div className="space-y-7">
              <h1 className="font-display hero-heading text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-[4rem] 2xl:text-[4.5rem] leading-[1.05] text-[#14213D] dark:text-white">
                <StaggerText
                  text="We design and engineer"
                  className="block"
                />
                <span className="block mt-1">
                  <MorphText
                    words={[
                      'fast websites',
                      'mobile apps',
                      'practical AI',
                      'digital systems'
                    ]}
                  />{' '}
                  <StaggerText text="built for your business." delay={0.15} />
                </span>
              </h1>

              <p className="max-w-2xl text-base sm:text-xl leading-relaxed text-slate-700 dark:text-[#F4EEE1]/80">
                Work directly with the senior engineers building products like{' '}
                <CursorCard
                  href="/work/resume-iq"
                  image="/work-resume-iq.png"
                  description="ResumeIQ: Live AI resume analyzer and ATS workspace built by BITnWIT."
                >
                  ResumeIQ
                </CursorCard>{' '}
                and{' '}
                <CursorCard
                  href="/services/web-development"
                  image="/services/web-development-v2.png"
                  description="Sub-second Next.js websites engineered for clarity and conversion."
                >
                  high-speed web platforms
                </CursorCard>
                —with weekly live builds, transparent pricing, and 100% code ownership.
              </p>

              {/* Vengeance UI Tactile CTA Suite */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <AnimatedButton
                  href="https://wa.me/918949728810?text=Hi%20BITnWit!%20I%20would%20like%20to%20discuss%20a%20project%20for%20my%20business."
                  external
                >
                  <AiOutlineWhatsApp size={19} />
                  <span>Start a Sprint on WhatsApp</span>
                </AnimatedButton>

                <LiquidButton href="/services">
                  <span>Explore Capabilities</span>
                  <AiOutlineArrowRight size={15} />
                </LiquidButton>
              </div>
            </div>

            {/* Open Floating Mascot Stage (No Boxed Card) */}
            <Reveal direction="left" delay={0.12} className="relative flex flex-col items-center justify-center lg:pr-8">
              <div className="relative flex items-center justify-center py-2">
                {/* Architectural concentric blueprint rings */}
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
                  Bitty · Interactive Studio Guide
                </p>
                <TalkToRabbitButton>
                  <CornerButton>
                    <span>Ask Bitty for an estimate</span>
                    <AiOutlineArrowRight size={13} />
                  </CornerButton>
                </TalkToRabbitButton>
              </div>
            </Reveal>
          </div>

          {/* Open Architectural Stats Strip (Hairline Divided, Zero Boxes) */}
          <div className="mt-14 pt-8 border-t border-[#14213D]/14 dark:border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x divide-[#14213D]/14 dark:divide-white/12">
            <div className="sm:pr-8">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#14213D] dark:text-white">
                <StatsCounter value={95} suffix="+" />
              </p>
              <p className="mt-1 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-[#F4EEE1]/65">
                Lighthouse Performance Target
              </p>
            </div>
            <div className="sm:px-8">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#D7263D]">
                <StatsCounter value={100} suffix="%" />
              </p>
              <p className="mt-1 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-[#F4EEE1]/65">
                Client Code &amp; IP Ownership
              </p>
            </div>
            <div className="sm:pl-8">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#14213D] dark:text-white">
                <StatsCounter value={24} suffix=" hr" />
              </p>
              <p className="mt-1 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-[#F4EEE1]/65">
                Written Sprint Scope Turnaround
              </p>
            </div>
          </div>
        </div>
      </AnimatedRays>

      {/* ============================================================= 2. SPOTLIGHT MARQUEE STRIP */}
      <MagneticSpotlightMarquee />

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 space-y-24 lg:space-y-32 py-20 lg:py-28">
        {/* ============================================================= 3. CAPABILITIES (BORDERLESS CONSOLE) */}
        <Reveal as="section" className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
                <span className="h-[2px] w-6 bg-[#D7263D]" aria-hidden="true" />
                <span>01 / Capabilities</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-[#14213D] dark:text-white">
                <StaggerText text="What we engineer for your business" />
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-[#F4EEE1]/75 max-w-md leading-relaxed">
              Select a discipline below to inspect deliverables, tech stack, and sprint launch timelines.
            </p>
          </div>

          <StudioCapabilityConsole />
        </Reveal>

        {/* ============================================================= 4. SPRINT METHODOLOGY (HIGHLIGHT GRID) */}
        <Reveal as="section" className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
                <span className="h-[2px] w-6 bg-[#D7263D]" aria-hidden="true" />
                <span>02 / Sprint Process</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-[#14213D] dark:text-white">
                <StaggerText text="Four clear steps from brief to launch" />
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-[#F4EEE1]/75 max-w-md leading-relaxed">
              No mystery delays or agency layers. Weekly live staging builds keep you in full command.
            </p>
          </div>

          <HighlightGrid cells={sprintCells} columns={4} />
        </Reveal>

        {/* ============================================================= 5. SELECTED WORK (IMAGE REVEAL LIST) */}
        <Reveal as="section" className="space-y-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
                <span className="h-[2px] w-6 bg-[#D7263D]" aria-hidden="true" />
                <span>03 / Selected Work</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-[#14213D] dark:text-white">
                <StaggerText text="Systems shipped in production" />
              </h2>
            </div>

            <LineHoverLink href="/work" className="text-sm">
              <span>View all 7 case studies</span>
              <AiOutlineArrowRight size={14} />
            </LineHoverLink>
          </div>

          <ImageRevealList items={workItems} />
        </Reveal>
      </div>

      {/* ============================================================= 6. DARK PERSPECTIVE BAND (CORE COMMITMENTS) */}
      <PerspectiveGrid className="bg-[#0B0B0C] dark:bg-[#14213D]/35 text-white border-y border-white/12 py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
                <span className="h-[2px] w-6 bg-[#D7263D]" aria-hidden="true" />
                <span>04 / Core Commitments</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-white">
                Why founders build with BITnWIT
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#F4EEE1]/75 max-w-md leading-relaxed">
              An honest engineering alternative to bloated agencies and unreliable freelance churn.
            </p>
          </div>

          <HighlightGrid cells={commitmentCells} columns={4} darkSurface />
        </div>
      </PerspectiveGrid>

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 space-y-24 lg:space-y-32 py-20 lg:py-28">
        {/* ============================================================= 7. BORDERLESS FAQ ACCORDION */}
        <Reveal as="section" className="max-w-4xl mx-auto space-y-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
              <span className="h-[2px] w-6 bg-[#D7263D]" aria-hidden="true" />
              <span>05 / Transparency</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-[#14213D] dark:text-white">
              Straight answers before we start
            </h2>
          </div>

          <ServicesFaqAccordion />
        </Reveal>

        {/* ============================================================= 8. OPEN CLOSING CONVERSION BAND */}
        <Reveal as="section" className="border-t border-[#14213D]/15 dark:border-white/15 pt-16 sm:pt-20 text-center space-y-8">
          <div className="max-w-3xl mx-auto space-y-5">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
              Ready when you are
            </p>

            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#14213D] dark:text-white leading-[1.08]">
              <FlipText>Let’s ship your next release.</FlipText>
            </h2>

            <p className="text-base sm:text-lg text-slate-700 dark:text-[#F4EEE1]/80 leading-relaxed max-w-2xl mx-auto">
              Send your brief on WhatsApp or via our project form. You talk directly with senior engineers and receive a clear written scope within 24 hours.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <AnimatedButton
                href="https://wa.me/918949728810?text=Hi%20BITnWit!%20I%20would%20like%20to%20discuss%20a%20project."
                external
              >
                <AiOutlineWhatsApp size={19} />
                <span>Chat on WhatsApp (+91 89497 28810)</span>
              </AnimatedButton>

              <RadialGlowButton href="/contact">
                <AiOutlineMail size={17} />
                <span>Send Project Brief</span>
              </RadialGlowButton>
            </div>

            <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-slate-600 dark:text-[#F4EEE1]/75">
              <span className="inline-flex items-center gap-1.5">
                <LuCheck className="text-[#D7263D]" /> Direct Senior Response
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LuCheck className="text-[#D7263D]" /> 24-Hour Reply Time
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LuCheck className="text-[#D7263D]" /> Free Written Scope
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
