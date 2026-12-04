import type { Metadata } from 'next';
import { projects } from '../../data/content';
import { AiOutlineArrowRight, AiOutlineWhatsApp } from 'react-icons/ai';
import Reveal from '../../components/Reveal';
import {
  AnimatedRays,
  PerspectiveGrid,
  AnimatedButton,
  LiquidButton,
  StaggerText,
  FlipText,
  AsciiGlitchRipple,
  ImageRevealList,
  type RevealListItem
} from '../../components/vengeance';

export const metadata: Metadata = {
  title: 'Our Work & Case Studies | BITnWIT',
  description:
    'Explore BITnWIT case studies across web, mobile applications, AI, marketing, branding, and custom software.',
  alternates: { canonical: '/work' }
};

const WHATSAPP_URL =
  'https://wa.me/918949728810?text=Hi%20BITnWIT!%20I%20saw%20your%20case%20studies%20and%20would%20like%20to%20discuss%20a%20project.';

export default function WorkPage() {
  const workItems: RevealListItem[] = projects.map((p, idx) => ({
    id: p.slug,
    index: `0${idx + 1}`,
    category: p.category,
    badge: idx === 0 ? 'Live in Production' : undefined,
    title: p.title,
    summary: p.summary,
    meta: p.year,
    tags: p.services,
    image: p.image,
    imageAlt: p.imageAlt,
    href: `/work/${p.slug}`,
    externalHref: p.liveUrl
  }));

  return (
    <main className="min-h-screen overflow-x-clip transition-colors duration-200">
      {/* BORDERLESS HERO */}
      <AnimatedRays className="border-b border-[#14213D]/14 dark:border-white/12">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 pt-12 sm:pt-16 lg:pt-20 pb-16">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono font-bold tracking-wider text-[#14213D] dark:text-[#F4EEE1]">
                <span className="h-2 w-2 rounded-full bg-[#D7263D]" />
                <AsciiGlitchRipple text="SELECTED WORK & CASE STUDIES" />
              </div>

              <h1 className="font-display hero-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[#14213D] dark:text-white leading-[1.06]">
                <StaggerText
                  text="Problems solved. Systems shipped. Value created."
                  highlightWords={['Value', 'created.']}
                />
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-700 dark:text-[#F4EEE1]/80 leading-relaxed">
              Representative case studies across web platforms, AI workflows, mobile apps, and custom engineering. Hover any entry to preview the build.
            </p>
          </div>
        </div>
      </AnimatedRays>

      {/* CASE STUDIES — VENGEANCE UI IMAGE REVEAL LIST (ZERO CARD SYSTEM) */}
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
        <Reveal as="section" className="space-y-8">
          <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
            <span className="h-[2px] w-6 bg-[#D7263D]" />
            <span>01 / Engineering Archive ({projects.length} Releases)</span>
          </div>

          <ImageRevealList items={workItems} />
        </Reveal>
      </div>

      {/* DARK CONVERSION BAND */}
      <PerspectiveGrid className="bg-[#0B0B0C] dark:bg-[#14213D]/35 text-white border-y border-white/12 py-20 text-center">
        <div className="mx-auto max-w-3xl px-4 space-y-6">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
            Next Build
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
            <FlipText>Want results like these?</FlipText>
          </h2>
          <p className="text-base text-[#F4EEE1]/80 max-w-xl mx-auto">
            Tell us about your operational bottleneck or product idea. We respond with an actionable sprint plan in 24 hours.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <AnimatedButton href="/contact">
              <span>Start a Conversation</span>
              <AiOutlineArrowRight size={15} />
            </AnimatedButton>
            <LiquidButton href={WHATSAPP_URL} external className="border-white/30 text-white hover:bg-white hover:text-[#0B0B0C]">
              <AiOutlineWhatsApp size={17} />
              <span>Chat on WhatsApp</span>
            </LiquidButton>
          </div>
        </div>
      </PerspectiveGrid>
    </main>
  );
}
