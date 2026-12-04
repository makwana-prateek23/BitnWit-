import type { Metadata } from 'next';
import { collaborationProfiles } from '../../data/content';
import { AiOutlineWhatsApp, AiOutlineArrowRight } from 'react-icons/ai';
import Reveal from '../../components/Reveal';
import {
  AnimatedRays,
  PerspectiveGrid,
  AnimatedButton,
  LiquidButton,
  StaggerText,
  FlipText,
  AsciiGlitchRipple,
  HighlightGrid,
  type HighlightCell
} from '../../components/vengeance';

export const metadata: Metadata = {
  title: 'Our Clients & Collaborations | BITnWIT',
  description:
    'See who BITnWIT supports and how we collaborate with founders, service teams, growing businesses, and global organizations.',
  alternates: { canonical: '/clients' }
};

const WHATSAPP_URL =
  'https://wa.me/918949728810?text=Hi%20BITnWIT!%20I%20would%20like%20to%20discuss%20a%20collaboration.';

export default function ClientsPage() {
  const clientCells: HighlightCell[] = collaborationProfiles.map((c, idx) => ({
    id: c.initials,
    index: `0${idx + 1}`,
    eyebrow: c.type,
    title: c.name,
    description: c.work,
    meta: 'Direct Senior Sprint'
  }));

  const engagementModels: HighlightCell[] = [
    {
      id: 'model-1',
      index: '01',
      eyebrow: 'MVP & Launch',
      title: 'Fixed-Scope Sprint',
      description: 'Ideal for launching a new product, high-speed website, or AI automation tool in 2 to 6 weeks with locked deliverables.',
      meta: 'Fixed Milestone Budget'
    },
    {
      id: 'model-2',
      index: '02',
      eyebrow: 'Scale & Iterate',
      title: 'Dedicated Product Retainer',
      description: 'Ongoing weekly engineering, design systems, and CRO experiments embedded directly alongside your internal leadership.',
      meta: 'Monthly Velocity'
    }
  ];

  return (
    <main className="min-h-screen overflow-x-clip transition-colors duration-200">
      <AnimatedRays className="border-b border-[#14213D]/14 dark:border-white/12">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 pt-12 sm:pt-16 lg:pt-20 pb-16 space-y-6">
          <div className="inline-flex items-center gap-2.5 text-xs font-mono font-bold tracking-wider text-[#14213D] dark:text-[#F4EEE1]">
            <span className="h-2 w-2 rounded-full bg-[#D7263D]" />
            <AsciiGlitchRipple text="CLIENT COLLABORATIONS" />
          </div>

          <h1 className="font-display hero-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[#14213D] dark:text-white leading-[1.06] max-w-4xl">
            <StaggerText
              text="Built around the people and teams we work with."
              highlightWords={['work', 'with.']}
            />
          </h1>

          <p className="max-w-2xl text-base sm:text-xl text-slate-700 dark:text-[#F4EEE1]/80 leading-relaxed">
            We support venture founders, service businesses, growing brands, and global engineering teams with focused sprint execution and zero agency overhead.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <AnimatedButton href="/contact">
              <span>Start a Collaboration</span>
              <AiOutlineArrowRight size={15} />
            </AnimatedButton>
            <LiquidButton href={WHATSAPP_URL} external>
              <AiOutlineWhatsApp size={17} />
              <span>Discuss on WhatsApp</span>
            </LiquidButton>
          </div>
        </div>
      </AnimatedRays>

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 space-y-24 py-20 lg:py-24">
        <Reveal as="section" className="space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
              <span className="h-[2px] w-6 bg-[#D7263D]" />
              <span>01 / Who We Partner With</span>
            </div>
            <h2 className="text-3xl font-extrabold sm:text-5xl text-[#14213D] dark:text-white">
              Teams we help ship faster
            </h2>
          </div>

          <HighlightGrid cells={clientCells} columns={4} />
        </Reveal>

        <Reveal as="section" className="space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
              <span className="h-[2px] w-6 bg-[#D7263D]" />
              <span>02 / Engagement Models</span>
            </div>
            <h2 className="text-3xl font-extrabold sm:text-5xl text-[#14213D] dark:text-white">
              Flexible collaboration built on clarity
            </h2>
          </div>

          <HighlightGrid cells={engagementModels} columns={2} />
        </Reveal>
      </div>

      <PerspectiveGrid className="bg-[#0B0B0C] dark:bg-[#14213D]/35 text-white border-y border-white/12 py-20 text-center">
        <div className="mx-auto max-w-3xl px-4 space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
            <FlipText>Let’s map your next sprint.</FlipText>
          </h2>
          <div className="pt-2">
            <AnimatedButton href={WHATSAPP_URL} external>
              <AiOutlineWhatsApp size={18} />
              <span>Message Sandeep &amp; Prateek</span>
            </AnimatedButton>
          </div>
        </div>
      </PerspectiveGrid>
    </main>
  );
}
