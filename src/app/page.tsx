import Link from 'next/link';
import Image from 'next/image';
import {
  AiOutlineArrowRight,
  AiOutlineCheckCircle,
  AiOutlineWhatsApp,
  AiOutlinePhone,
  AiOutlineMail
} from 'react-icons/ai';
import { LuCheck, LuClock, LuShieldCheck, LuSparkles } from 'react-icons/lu';
import MascotImage from '../components/MascotImage';
import RabbitMark from '../components/RabbitMark';
import Reveal from '../components/Reveal';
import TalkToRabbitButton from '../components/TalkToRabbitButton';
import StudioCapabilityConsole from '../components/StudioCapabilityConsole';
import ServicesFaqAccordion from '../components/ServicesFaqAccordion';
import WordReveal from '../components/WordReveal';
import ServicesMarquee from '../components/ServicesMarquee';
import { projects } from '../data/content';

export default function HomePage() {
  return (
    <main className="min-h-screen px-4 py-8 pb-28 sm:px-8 sm:pb-16 lg:px-12 2xl:px-16 lg:py-12 transition-colors duration-300">
      <div className="mx-auto w-full max-w-[1720px] space-y-16 lg:space-y-24 2xl:space-y-32">

        {/* ============================================================= 1. STUDIO HERO */}
        <section className="relative rounded-3xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-10 lg:p-14 2xl:p-16 grid lg:grid-cols-[1.18fr_.82fr] lg:items-center gap-10 lg:gap-14 overflow-hidden shadow-sm">
          {/* Architectural drafting grid backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.45] dark:opacity-[0.22]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(30, 60, 101, 0.14) 1px, transparent 0)',
              backgroundSize: '24px 24px'
            }}
          />

          <Reveal direction="right" className="relative z-10 space-y-6">
            {/* Editorial Studio Availability Eyebrow */}
            <div className="inline-flex items-center gap-2.5 text-xs font-mono font-semibold tracking-wide text-navy dark:text-cream/90">
              <span className="h-2 w-2 rounded-full bg-red" aria-hidden="true" />
              <span>AVAILABLE FOR SPRINTS</span>
              <span className="text-navy/30 dark:text-white/25">/</span>
              <span className="text-slate-600 dark:text-cream/70">PAN-INDIA &amp; GLOBAL REMOTE</span>
            </div>

            {/* Confident Headline with Word-by-Word Motion Reveal */}
            <h1 className="font-display hero-heading text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl 2xl:text-[4.25rem] leading-[1.08] text-navy dark:text-white">
              <WordReveal
                text="Websites, mobile apps, and digital systems built for your business."
                accentWord="digital"
              />
            </h1>

            {/* Plain-English, Non-Technical Subhead */}
            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-700 dark:text-cream/80">
              We design and code fast websites, iOS &amp; Android apps, and practical AI tools. You work directly with the senior engineers building your product—with clear weekly milestones, transparent pricing, and 100% code ownership.
            </p>

            {/* Tactile Primary & Secondary Actions */}
            <div className="flex flex-col gap-3.5 sm:flex-row items-stretch sm:items-center pt-2">
              <a
                href="https://wa.me/918949728810?text=Hi%20BITnWit!%20I%20would%20like%20to%20discuss%20a%20project%20for%20my%20business."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-red hover:bg-[#c70018] text-white px-6 py-3.5 text-sm sm:text-base font-semibold transition-colors duration-150 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red focus-visible:ring-offset-2"
              >
                <AiOutlineWhatsApp size={19} />
                <span>Contact Us on WhatsApp</span>
              </a>

              <Link
                href="/services"
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-navy/20 dark:border-white/20 bg-white dark:bg-white/[0.04] hover:bg-navy/5 dark:hover:bg-white/10 hover:border-navy dark:hover:border-cream text-navy dark:text-cream px-6 py-3.5 text-sm sm:text-base font-semibold transition-all duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
              >
                <span>See What We Do</span>
                <AiOutlineArrowRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Verifiable Direct Commitments */}
            <div className="pt-5 border-t border-navy/10 dark:border-white/10 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-cream/80 max-w-[220px] sm:max-w-none">
              {[
                'Direct senior access',
                'Weekly staging builds',
                '100% code ownership'
              ].map((line) => (
                <span key={line} className="inline-flex items-center gap-2">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red/10 text-red dark:bg-red/20">
                    <AiOutlineCheckCircle size={14} className="text-red" />
                  </span>
                  <span>{line}</span>
                </span>
              ))}
            </div>
          </Reveal>

          {/* Hero Visual: BITnWIT Technical Studio Stage */}
          <Reveal direction="left" delay={0.1} className="relative z-10 w-full">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/40 dark:bg-white/[0.03] p-5 sm:p-7 shadow-sm transition-colors duration-200">
              
              {/* Studio Header Bar */}
              <div className="flex items-center justify-between border-b border-navy/10 dark:border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-white shadow-2xs">
                    <RabbitMark size={20} badge={false} className="text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-navy dark:text-cream">Studio Guide</p>
                    <p className="text-sm font-bold text-navy dark:text-white">Bitty the Rabbit</p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>Active Guide</span>
                </div>
              </div>

              {/* Interactive Cursor-Tracking Mascot on Stage */}
              <div className="relative py-4 sm:py-6 flex flex-col items-center justify-center">
                <div className="absolute h-36 w-36 rounded-full bg-navy/5 dark:bg-white/5 blur-2xl pointer-events-none" />
                <MascotImage
                  size={210}
                  className="relative z-10 mx-auto"
                />
              </div>

              {/* Architectural Capability Micro-Chips */}
              <div className="flex flex-wrap items-center justify-center gap-2 pb-4">
                {[
                  { label: 'Next.js 14 & React', badge: 'Web' },
                  { label: 'Flutter / Native', badge: 'Mobile' },
                  { label: 'LLMs & Automation', badge: 'AI' }
                ].map((tech) => (
                  <span
                    key={tech.label}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-navy/10 dark:border-white/10 bg-white dark:bg-[#070b19] px-2.5 py-1 text-[11px] font-medium text-navy dark:text-cream shadow-2xs"
                  >
                    <span className="font-mono text-[9px] font-bold text-red uppercase">{tech.badge}</span>
                    <span>{tech.label}</span>
                  </span>
                ))}
              </div>

              {/* Direct Speech Prompt with Quick Estimation Trigger */}
              <div className="rounded-xl border border-navy/10 dark:border-white/10 bg-white dark:bg-[#070b19] p-4 text-left shadow-2xs space-y-2">
                <p className="text-xs text-slate-700 dark:text-cream/90 leading-relaxed">
                  &ldquo;Need an honest timeline and estimate for your website, mobile app, or AI idea? Ask me or chat directly with our team.&rdquo;
                </p>
                <div className="pt-2 border-t border-navy/10 dark:border-white/10 flex items-center justify-between">
                  <TalkToRabbitButton className="inline-flex items-center gap-1.5 text-xs font-bold text-red hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red">
                    <span>Ask Bitty a question</span>
                    <AiOutlineArrowRight size={12} />
                  </TalkToRabbitButton>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Live Infinite Services Marquee Strip */}
        <ServicesMarquee />

        {/* ============================================================= 2. WHAT WE DO (CAPABILITY CONSOLE) */}
        <section className="space-y-6">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-red uppercase">
              <span className="h-[2px] w-6 bg-red" aria-hidden="true" />
              <span>01 / Capabilities</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-navy dark:text-white">
              What we do for your business
            </h2>
            <p className="text-base sm:text-lg text-slate-700 dark:text-cream/80 leading-relaxed">
              Click any discipline below to see exactly what you get, who it is for, and how quickly we can launch it.
            </p>
          </div>

          {/* Interactive Discipline Console */}
          <StudioCapabilityConsole />
        </section>

        {/* ============================================================= 3. HOW WE WORK (SPRINT PROCESS) */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-red uppercase">
              <span className="h-[2px] w-6 bg-red" aria-hidden="true" />
              <span>02 / Sprint Methodology</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-navy dark:text-white">
              How we engineer and launch your product
            </h2>
            <p className="text-base sm:text-lg text-slate-700 dark:text-cream/80 leading-relaxed">
              No technical jargon or mystery delays. Every sprint follows four transparent stages with weekly reviewable deliverables so you stay in total control.
            </p>
          </div>

          <div className="relative">
            {/* Desktop horizontal architectural connector line */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-8 right-8 h-px bg-navy/15 dark:bg-white/15 pointer-events-none"
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 relative">
            {[
              {
                step: '01',
                title: 'Discovery & Scope',
                time: 'Day 1–3',
                deliverable: 'Fixed Sprint Proposal',
                copy: 'We analyze your business goals, target users, and technical requirements. You receive a written scope document with fixed costs, timeline, and zero hidden fees.'
              },
              {
                step: '02',
                title: 'Prototypes & Journeys',
                time: 'Week 1–2',
                deliverable: 'Clickable Figma Prototype',
                copy: 'We design the interactive user experience and mobile flows. You tap through clickable prototypes on your actual phone before any code is written.'
              },
              {
                step: '03',
                title: 'Sprint Development',
                time: 'Week 2–4',
                deliverable: 'Weekly Staging Preview',
                copy: 'Senior engineers code your application in lean, focused sprints. You receive private staging preview links each week to test live functionality.'
              },
              {
                step: '04',
                title: 'Deployment & Handover',
                time: 'Week 4+',
                deliverable: '100% Code & IP Transfer',
                copy: 'We deploy to production on your domains, verify speed and SEO, and transfer complete source code, repository access, and credentials with 30-day warranty.'
              }
            ].map((s) => (
              <div
                key={s.step}
                className="group relative rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 space-y-4 shadow-sm flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/30 dark:hover:border-white/25 hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-navy/10 dark:border-white/10 pb-3">
                    <span className="font-display text-xl font-extrabold tabular-nums text-navy dark:text-cream group-hover:text-red transition-colors">
                      {s.step}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-cream/70">
                      <LuClock size={12} className="text-red" />
                      {s.time}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-navy dark:text-white leading-snug">
                    {s.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-700 dark:text-cream/80 leading-relaxed">
                    {s.copy}
                  </p>
                </div>

                <div className="pt-3 border-t border-navy/10 dark:border-white/10">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-cream/60">
                    Deliverable:
                  </span>
                  <p className="mt-0.5 text-xs font-semibold text-red dark:text-[#FF001E]">
                    {s.deliverable}
                  </p>
                </div>
              </div>
            ))}
            </div>
          </div>
        </section>

        {/* ============================================================= 4. REAL CLIENT WORK & CASE STUDIES */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-red uppercase">
                <span className="h-[2px] w-6 bg-red" aria-hidden="true" />
                <span>03 / Selected Work</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-navy dark:text-white">
                Featured work &amp; case studies
              </h2>
              <p className="text-base text-slate-700 dark:text-cream/80">
                Real software engineered for performance, utility, and measurable business results.
              </p>
            </div>

            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-xs font-bold text-navy hover:text-red transition-colors dark:text-cream"
            >
              <span>View all projects</span>
              <AiOutlineArrowRight size={13} className="transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Asymmetric Bento Grid: Flagship Live Product (2 cols) + 2 Supporting Case Studies */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
            {/* Real Project 1: ResumeIQ (Flagship 2-column Bento Card) */}
            <div className="group md:col-span-2 lg:col-span-12 rounded-3xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-8 lg:p-10 grid lg:grid-cols-[1.15fr_.85fr] gap-8 items-center shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/30 dark:hover:border-white/25 hover:shadow-md">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-navy dark:text-cream">
                    <span className="w-2 h-2 rounded-full bg-red" />
                    Flagship · Live in Production
                  </span>
                  <span className="text-xs font-mono tabular-nums text-slate-500">2026</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-navy dark:text-white leading-tight">
                  ResumeIQ Workspace
                </h3>

                <p className="text-sm sm:text-base text-slate-700 dark:text-cream/80 leading-relaxed">
                  An intelligent web application that extracts resume text, analyzes job descriptions, and provides live ATS scoring, keyword gap diagnostics, and instant PDF export.
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {['Next.js 14', 'PDF Parser', 'AI Match Engine', 'Vercel Edge'].map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#FCEBE5]/60 dark:bg-white/[0.04] text-navy dark:text-cream border border-navy/10 dark:border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="border-t border-navy/10 dark:border-white/10 pt-5 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-cream/60">Product Engineering</span>
                  <div className="flex items-center gap-4">
                    <Link
                      href="/work/resume-iq"
                      className="text-xs sm:text-sm font-semibold text-navy dark:text-cream hover:underline"
                    >
                      Read Case Study
                    </Link>
                    <a
                      href="https://resume-iq-nine-ruby.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-red hover:bg-[#c70018] text-white px-4 py-2 text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <span>Launch Live App</span>
                      <AiOutlineArrowRight size={13} className="transition-transform duration-150 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Crafted Product UI Preview Panel (Ink / Cream / Red) */}
              <div className="rounded-2xl border border-navy/15 dark:border-white/10 bg-ink text-white p-5 sm:p-6 space-y-4 shadow-inner">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-[11px] text-cream/70">resumeiq.app / diagnostics</span>
                  <span className="font-mono text-[11px] font-bold text-cream bg-white/10 px-2 py-0.5 rounded">ATS READY</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-cream/60">Match Score</p>
                    <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-white">94<span className="text-red text-base">%</span></p>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-cream/60">Parse Latency</p>
                    <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-cream">180<span className="text-xs font-mono text-cream/60 ml-1">ms</span></p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-cream/80">
                    <span>Keyword Alignment</span>
                    <span className="tabular-nums">18 / 19 matched</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-[94%] rounded-full bg-red" />
                  </div>
                </div>
              </div>
            </div>

            {/* Real Project 2: High-Speed Web Platform */}
            <div className="group lg:col-span-6 rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/30 dark:hover:border-white/25 hover:shadow-md">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy dark:text-cream">
                    <span className="w-1.5 h-1.5 rounded-full bg-red" />
                    Marketing &amp; Conversion
                  </span>
                  <span className="text-xs font-mono tabular-nums text-slate-500">2026</span>
                </div>

                <h3 className="text-xl font-bold text-navy dark:text-white leading-tight">
                  High-Speed Service Platform
                </h3>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-cream/80 leading-relaxed">
                  A modern marketing website engineered to turn complex services into a simple, confident customer journey with sub-second page loads.
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['Next.js', 'Tailwind CSS', 'Technical SEO', 'Analytics'].map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#FCEBE5]/60 dark:bg-white/[0.04] text-navy dark:text-cream border border-navy/10 dark:border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-navy/10 dark:border-white/10 pt-4 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-cream/60">Web Development</span>
                <Link
                  href="/work/service-website"
                  className="text-xs font-bold text-red hover:underline inline-flex items-center gap-1"
                >
                  <span>Read Case Study</span>
                  <AiOutlineArrowRight size={12} className="transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            {/* Real Project 3: Mobile MVP Prototype */}
            <div className="group lg:col-span-6 rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/30 dark:hover:border-white/25 hover:shadow-md">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy dark:text-cream">
                    <span className="w-1.5 h-1.5 rounded-full bg-navy dark:bg-cream" />
                    Mobile Application
                  </span>
                  <span className="text-xs font-mono tabular-nums text-slate-500">2026</span>
                </div>

                <h3 className="text-xl font-bold text-navy dark:text-white leading-tight">
                  Cross-Platform App Concept
                </h3>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-cream/80 leading-relaxed">
                  A mobile-first prototype designed to test and validate a product idea with real users on iOS and Android before full backend investment.
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['Flutter', 'Prototyping', 'User Flows', 'iOS & Android'].map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#FCEBE5]/60 dark:bg-white/[0.04] text-navy dark:text-cream border border-navy/10 dark:border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-navy/10 dark:border-white/10 pt-4 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-cream/60">Product Design</span>
                <Link
                  href="/work/app-concept"
                  className="text-xs font-bold text-red hover:underline inline-flex items-center gap-1"
                >
                  <span>Read Case Study</span>
                  <AiOutlineArrowRight size={12} className="transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================= 5. WHY BITnWIT (CORE COMMITMENTS) */}
        <section className="rounded-3xl border border-navy/15 dark:border-white/10 bg-navy dark:bg-[#070b19] text-white p-8 sm:p-12 lg:p-16 space-y-10 shadow-sm relative overflow-hidden">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-cream uppercase">
              <span className="h-[2px] w-6 bg-red" aria-hidden="true" />
              <span>04 / Core Commitments</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-white">
              Why business founders choose BITnWIT
            </h2>
            <p className="text-base text-cream/80 leading-relaxed">
              We started BITnWIT to provide an honest, high-performance alternative to bloated agency overhead and unreliable freelance churn.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Direct Senior Access',
                tag: 'Leadership',
                copy: 'You collaborate directly with senior technical leadership (Sandeep & Prateek). Zero account managers or junior pass-through.'
              },
              {
                title: 'Fixed Sprint Pricing',
                tag: 'Predictability',
                copy: 'Every sprint begins with agreed milestones, transparent deliverables, and locked pricing. You never receive surprise hourly invoices.'
              },
              {
                title: '100% Code Ownership',
                tag: 'IP Transfer',
                copy: 'You own every line of code, design file, and database schema from day one. Full repository transfer with zero vendor lock-in.'
              },
              {
                title: 'Production Speed',
                tag: 'Engineering',
                copy: 'We build with clean Next.js 14 and mobile architectures engineered for sub-second loading, high conversion, and Google Core Web Vitals.'
              }
            ].map((diff) => (
              <div key={diff.title} className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="h-1.5 w-7 bg-red rounded-full" />
                    <span className="font-mono text-[10px] font-bold text-cream/60 uppercase tracking-wider">{diff.tag}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{diff.title}</h3>
                  <p className="text-xs sm:text-sm text-cream/70 leading-relaxed">
                    {diff.copy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================= 6. FREQUENTLY ASKED QUESTIONS */}
        <section className="space-y-8 max-w-4xl mx-auto">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center justify-center gap-3 text-xs font-mono font-bold tracking-widest text-red uppercase">
              <span className="h-[2px] w-6 bg-red" aria-hidden="true" />
              <span>05 / Transparency</span>
              <span className="h-[2px] w-6 bg-red" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-navy dark:text-white">
              Questions you might have
            </h2>
            <p className="text-base text-slate-700 dark:text-cream/80">
              Clear, straightforward answers about sprints, pricing, code ownership, and timelines.
            </p>
          </div>

          <div className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-8 shadow-sm transition-colors duration-200">
            <ServicesFaqAccordion />
          </div>
        </section>

        {/* ============================================================= 7. FINAL CONTACT DECK */}
        <section className="rounded-3xl border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/50 dark:bg-white/[0.03] p-8 sm:p-12 lg:p-16 text-center space-y-6 shadow-sm transition-colors duration-200">
          <div className="max-w-2xl mx-auto space-y-5">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white dark:bg-[#070b19] border border-navy/10 dark:border-white/10 shadow-xs">
              <Image
                src="/icon.png"
                alt="White Rabbit mascot"
                width={40}
                height={40}
                priority
                unoptimized
                className="h-10 w-10 object-contain"
              />
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy dark:text-white leading-tight">
              Ready to engineer your next release?
            </h2>

            <p className="text-base sm:text-lg text-slate-700 dark:text-cream/80 leading-relaxed">
              Send your project brief directly to WhatsApp or use our inquiry form. You collaborate directly with senior engineers, receiving an actionable written plan within 24 hours.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <a
                href="https://wa.me/918949728810?text=Hi%20BITnWit!%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-red hover:bg-[#c70018] text-white px-7 py-3.5 text-base font-semibold transition-colors duration-150 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red focus-visible:ring-offset-2"
              >
                <AiOutlineWhatsApp size={20} />
                <span>Chat on WhatsApp (+91 89497 28810)</span>
              </a>

              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-navy/20 dark:border-white/20 bg-white dark:bg-[#070b19] hover:bg-navy/5 dark:hover:bg-white/10 text-navy dark:text-cream px-7 py-3.5 text-base font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
              >
                <AiOutlineMail size={18} />
                <span>Send Project Form</span>
              </Link>
            </div>

            <div className="pt-6 border-t border-navy/10 dark:border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-700 dark:text-cream/80">
              <span className="inline-flex items-center gap-1.5">
                <LuCheck className="text-emerald-600 dark:text-emerald-400" /> Direct Senior Engineer Response
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LuCheck className="text-emerald-600 dark:text-emerald-400" /> 24-Hour Reply Time
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LuCheck className="text-emerald-600 dark:text-emerald-400" /> Free Architectural Scope
              </span>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
