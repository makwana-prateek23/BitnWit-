import type { Metadata } from 'next';
import Image from 'next/image';
import { team } from '../../data/content';
import { AiOutlinePhone, AiOutlineArrowRight } from 'react-icons/ai';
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
  SharedTooltipAvatars,
  type HighlightCell,
  type AvatarPerson
} from '../../components/vengeance';

export const metadata: Metadata = {
  title: 'About Us | BITnWIT',
  description:
    'Meet BITnWIT, our leadership, approach, and remote-first process for delivering digital projects across India and worldwide.',
  alternates: { canonical: '/about' }
};

const principles: HighlightCell[] = [
  {
    id: 'p1',
    index: '01',
    eyebrow: 'Clarity',
    title: 'Clarity over complexity',
    description:
      'We turn broad business goals into clear sprint priorities, practical scopes, and architectural decisions everyone can understand.'
  },
  {
    id: 'p2',
    index: '02',
    eyebrow: 'Leadership',
    title: 'Senior attention',
    description:
      'Strategy, design, and engineering stay close together, with direct access to the technical founders doing the work.'
  },
  {
    id: 'p3',
    index: '03',
    eyebrow: 'Momentum',
    title: 'Visible weekly progress',
    description:
      'Work moves in focused iterations with deployable staging builds, so you review real progress instead of slide decks.'
  },
  {
    id: 'p4',
    index: '04',
    eyebrow: 'Foundations',
    title: 'Built to scale cleanly',
    description:
      'Modular TypeScript, tested APIs, and tokenized UI foundations that help your team launch today and grow tomorrow.'
  }
];

const processSteps: HighlightCell[] = [
  { id: 'm1', index: '01', eyebrow: 'Phase 1', title: 'Discover', description: 'Goals, audience research, constraints, and measurable metrics.' },
  { id: 'm2', index: '02', eyebrow: 'Phase 2', title: 'Define', description: 'Architecture blueprints, priorities, milestone scope, and sprint plan.' },
  { id: 'm3', index: '03', eyebrow: 'Phase 3', title: 'Design & Build', description: 'Collaborative two-week sprints with live staging deployments.' },
  { id: 'm4', index: '04', eyebrow: 'Phase 4', title: 'Launch & Scale', description: 'Production deployment, Core Web Vitals tuning, and analytics.' }
];

const leadershipAvatars: AvatarPerson[] = team.map((person) => ({
  id: person.initials.toLowerCase(),
  initials: person.initials,
  name: person.name,
  role: person.role,
  detail: person.specialties[0]
}));

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-clip transition-colors duration-200">
      {/* BORDERLESS HERO */}
      <AnimatedRays className="border-b border-[#14213D]/14 dark:border-white/12">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 pt-12 sm:pt-16 lg:pt-20 pb-16 lg:pb-24">
          <div className="grid lg:grid-cols-[1.15fr_.85fr] gap-12 items-center">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center gap-2.5 text-xs font-mono font-bold tracking-wider text-[#14213D] dark:text-[#F4EEE1]">
                  <span className="h-2 w-2 rounded-full bg-[#D7263D]" />
                  <AsciiGlitchRipple text="ABOUT BITnWIT TECHNOLOGIES" />
                </div>
                <SharedTooltipAvatars items={leadershipAvatars} />
              </div>

              <h1 className="font-display hero-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[#14213D] dark:text-white leading-[1.06]">
                <StaggerText
                  text="A digital engineering partner built for forward motion."
                  highlightWords={['forward', 'motion.']}
                />
              </h1>

              <p className="text-base sm:text-xl text-slate-700 dark:text-[#F4EEE1]/80 leading-relaxed max-w-2xl">
                BITnWIT combines product strategy, design systems, software engineering, and practical AI automation—headquartered in India and partnering with teams globally.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <AnimatedButton href="/contact">
                  <span>Work With Us</span>
                  <AiOutlineArrowRight size={15} />
                </AnimatedButton>
                <LiquidButton href="/work">
                  <span>Explore Selected Work</span>
                </LiquidButton>
              </div>
            </div>

            <Reveal direction="left" className="flex flex-col items-center text-center space-y-4">
              <div className="relative overflow-hidden rounded-2xl border border-[#14213D]/15 dark:border-white/15 p-3 bg-white/70 dark:bg-white/[0.04]">
                <Image
                  src="/mascot-about.jpg"
                  alt="Bitty ideating with tablet and lightbulb"
                  width={340}
                  height={340}
                  className="mx-auto rounded-xl object-contain max-h-[300px]"
                />
              </div>
              <p className="font-mono text-xs text-slate-600 dark:text-[#F4EEE1]/70">
                &ldquo;We innovate with purpose, build with precision, and solve with empathy.&rdquo;
              </p>
            </Reveal>
          </div>
        </div>
      </AnimatedRays>

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 space-y-24 lg:space-y-28 py-20 lg:py-24">
        {/* OPERATING PRINCIPLES — HIGHLIGHT GRID */}
        <Reveal as="section" className="space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
              <span className="h-[2px] w-6 bg-[#D7263D]" />
              <span>01 / Principles</span>
            </div>
            <h2 className="text-3xl font-extrabold sm:text-5xl text-[#14213D] dark:text-white tracking-tight">
              Small enough to care. Experienced enough to deliver.
            </h2>
          </div>

          <HighlightGrid cells={principles} columns={2} />
        </Reveal>

        {/* METHODOLOGY — HIGHLIGHT GRID */}
        <Reveal as="section" className="space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
              <span className="h-[2px] w-6 bg-[#D7263D]" />
              <span>02 / Methodology</span>
            </div>
            <h2 className="text-3xl font-extrabold sm:text-5xl text-[#14213D] dark:text-white tracking-tight">
              One transparent process from discovery to outcome.
            </h2>
          </div>

          <HighlightGrid cells={processSteps} columns={4} />
        </Reveal>

        {/* LEADERSHIP — HAIRLINE EDITORIAL ROWS (NO BOXED CARDS) */}
        <Reveal as="section" className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
                <span className="h-[2px] w-6 bg-[#D7263D]" />
                <span>03 / Leadership</span>
              </div>
              <h2 className="text-3xl font-extrabold sm:text-5xl text-[#14213D] dark:text-white tracking-tight">
                The practitioners behind the work.
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-[#F4EEE1]/70 max-w-md">
              Direct technical collaboration without non-technical middlemen.
            </p>
          </div>

          <div className="divide-y divide-[#14213D]/15 dark:divide-white/15 border-y border-[#14213D]/15 dark:border-white/15">
            {team.map((person) => (
              <div key={person.name} className="grid sm:grid-cols-12 items-center gap-4 py-6 sm:py-8">
                <div className="sm:col-span-5 flex items-center gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#14213D] text-white dark:bg-[#F4EEE1] dark:text-[#0B0B0C] font-mono text-base font-extrabold">
                    {person.initials}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-[#14213D] dark:text-white">{person.name}</h3>
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#D7263D]">
                      {person.role}
                    </span>
                  </div>
                </div>

                <div className="sm:col-span-4 text-sm text-slate-700 dark:text-[#F4EEE1]/75">
                  {person.specialties.join(' • ')}
                </div>

                <div className="sm:col-span-3 sm:text-right">
                  <a
                    href={`tel:${person.phone.replace(/\s/g, '')}`}
                    className="inline-flex items-center gap-2 font-mono text-sm font-bold text-[#14213D] dark:text-[#F4EEE1] hover:text-[#D7263D] transition-colors"
                  >
                    <AiOutlinePhone size={15} className="text-[#D7263D]" />
                    <span>{person.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* GLOBAL REACH DARK BAND */}
      <PerspectiveGrid className="bg-[#0B0B0C] dark:bg-[#14213D]/35 text-white border-y border-white/12 py-20 text-center">
        <div className="mx-auto max-w-3xl px-4 space-y-6">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
            Pan-India · Global Remote
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
            <FlipText>Great engineering has no pin code.</FlipText>
          </h2>
          <p className="text-base text-[#F4EEE1]/80 max-w-2xl mx-auto leading-relaxed">
            Clear async pull requests, scheduled timezone overlap hours, and weekly live Vercel staging reviews keep teams in India and worldwide aligned.
          </p>
          <div className="pt-2">
            <AnimatedButton href="/contact">
              <span>Start a Conversation</span>
              <AiOutlineArrowRight size={15} />
            </AnimatedButton>
          </div>
        </div>
      </PerspectiveGrid>
    </main>
  );
}
