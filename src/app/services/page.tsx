import type { Metadata } from 'next';
import { AiOutlineArrowRight, AiOutlineWhatsApp } from 'react-icons/ai';
import { LuSparkles } from 'react-icons/lu';
import { services } from '../../data/content';
import TalkToRabbitButton from '../../components/TalkToRabbitButton';
import ServicesHeroMockup from '../../components/ServicesHeroMockup';
import ServicesFaqAccordion from '../../components/ServicesFaqAccordion';
import Reveal from '../../components/Reveal';
import {
  AnimatedRays,
  PerspectiveGrid,
  AnimatedButton,
  LiquidButton,
  CornerButton,
  StaggerText,
  FlipText,
  AsciiGlitchRipple,
  ImageRevealList,
  HighlightGrid,
  MagneticSpotlightMarquee,
  type RevealListItem,
  type HighlightCell
} from '../../components/vengeance';

export const metadata: Metadata = {
  title: 'Digital Engineering & Creative Agency Services | BITnWIT',
  description:
    'Explore BITnWIT digital engineering, AI integration, web & mobile app development, UI/UX design, custom software, digital marketing, and brand strategy.',
  alternates: { canonical: '/services' }
};

const serviceMeta: Record<string, { turnaround: string; stack: string[] }> = {
  'digital-marketing': { turnaround: '2–4 weeks', stack: ['Meta Ads', 'Google Ads', 'Conversion API'] },
  'web-development': { turnaround: '3–6 weeks', stack: ['Next.js 14', 'TypeScript', 'PostgreSQL'] },
  'app-development': { turnaround: '4–8 weeks', stack: ['Flutter', 'React Native', 'Firebase'] },
  'custom-code': { turnaround: '4–10 weeks', stack: ['Node.js', 'Python', 'GraphQL'] },
  'ai-integration': { turnaround: '2–5 weeks', stack: ['OpenAI', 'Claude', 'Custom RAG'] },
  'ui-ux-design': { turnaround: '2–4 weeks', stack: ['Figma', 'Design Systems', 'WCAG AA'] },
  'seo-analytics': { turnaround: '2–3 weeks', stack: ['GA4', 'Search Console', 'Schema.org'] },
  'branding-strategy': { turnaround: '2–3 weeks', stack: ['Identity', 'Typography', 'Tone of Voice'] }
};

const sprintBenefits: HighlightCell[] = [
  {
    id: 'ben-1',
    index: '01',
    eyebrow: 'Week 0',
    title: 'Written Scope & Fixed Budget',
    description: 'Clear milestone plan and fixed cost before a single line of production code is written.'
  },
  {
    id: 'ben-2',
    index: '02',
    eyebrow: 'Weekly',
    title: 'Private Staging Previews',
    description: 'Every Friday you test live working software on a real staging URL—never slide decks.'
  },
  {
    id: 'ben-3',
    index: '03',
    eyebrow: 'Direct',
    title: 'Senior Engineers Only',
    description: 'You work directly with the practitioners shipping your architecture, UI, and deployments.'
  },
  {
    id: 'ben-4',
    index: '04',
    eyebrow: 'Handover',
    title: '100% IP & Repo Transfer',
    description: 'Full source code, Figma tokens, and cloud infrastructure pushed cleanly to your accounts.'
  }
];

const WHATSAPP_URL =
  'https://wa.me/918949728810?text=Hi%20BITnWIT!%20I%20would%20like%20to%20discuss%20a%20service%20sprint.';

export default function ServicesPage() {
  const serviceItems: RevealListItem[] = services.map((s, idx) => {
    const meta = serviceMeta[s.slug] ?? { turnaround: '2–4 weeks', stack: ['Next.js', 'TypeScript'] };
    return {
      id: s.slug,
      index: `0${idx + 1}`,
      category: s.eyebrow,
      title: s.title,
      summary: s.description,
      meta: meta.turnaround,
      tags: meta.stack,
      image: s.image,
      imageAlt: s.imageAlt,
      href: `/services/${s.slug}`
    };
  });

  return (
    <main className="min-h-screen overflow-x-clip transition-colors duration-200">
      {/* BORDERLESS HERO */}
      <AnimatedRays className="border-b border-[#14213D]/14 dark:border-white/12">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 pt-12 sm:pt-16 lg:pt-20 pb-16 lg:pb-24">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono font-bold tracking-wider text-[#14213D] dark:text-[#F4EEE1]">
                <span className="h-2 w-2 rounded-full bg-[#D7263D]" />
                <AsciiGlitchRipple text="08 CORE DISCIPLINES" />
              </div>

              <h1 className="font-display hero-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[#14213D] dark:text-white leading-[1.06]">
                <StaggerText
                  text="Engineering & design built for forward motion."
                  highlightWords={['forward', 'motion.']}
                />
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-700 dark:text-[#F4EEE1]/80">
                From sub-second web platforms and mobile apps to custom AI automation and growth systems—shipped in transparent, fixed-scope sprints.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <AnimatedButton href={WHATSAPP_URL} external>
                  <AiOutlineWhatsApp size={18} />
                  <span>Start a Sprint</span>
                </AnimatedButton>

                <TalkToRabbitButton>
                  <CornerButton>
                    <LuSparkles size={14} className="text-[#D7263D]" />
                    <span>Ask Bitty for Pricing</span>
                  </CornerButton>
                </TalkToRabbitButton>
              </div>
            </div>

            <Reveal direction="left">
              <ServicesHeroMockup />
            </Reveal>
          </div>
        </div>
      </AnimatedRays>

      <MagneticSpotlightMarquee />

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 space-y-24 lg:space-y-32 py-20 lg:py-28">
        {/* ALL 8 SERVICES — IMAGE REVEAL LIST (NO CARD GRID) */}
        <Reveal as="section" className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
                <span className="h-[2px] w-6 bg-[#D7263D]" />
                <span>01 / Service Directory</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-[#14213D] dark:text-white">
                <StaggerText text="Pick the sprint your business needs" />
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-[#F4EEE1]/75 max-w-md">
              Hover any row to preview the discipline, or click through for full deliverables and FAQs.
            </p>
          </div>

          <ImageRevealList items={serviceItems} />
        </Reveal>

        {/* HOW SPRINTS WORK — HIGHLIGHT GRID */}
        <Reveal as="section" className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
              <span className="h-[2px] w-6 bg-[#D7263D]" />
              <span>02 / Execution Guarantee</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-[#14213D] dark:text-white">
              How every sprint stays on schedule
            </h2>
          </div>

          <HighlightGrid cells={sprintBenefits} columns={4} />
        </Reveal>

        {/* FAQ */}
        <Reveal as="section" className="max-w-4xl mx-auto space-y-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
              <span className="h-[2px] w-6 bg-[#D7263D]" />
              <span>03 / Questions</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-[#14213D] dark:text-white">
              Service &amp; pricing FAQs
            </h2>
          </div>
          <ServicesFaqAccordion />
        </Reveal>
      </div>

      {/* DARK CONVERSION BAND */}
      <PerspectiveGrid className="bg-[#0B0B0C] dark:bg-[#14213D]/35 text-white border-y border-white/12 py-20 lg:py-24 text-center">
        <div className="mx-auto max-w-3xl px-4 space-y-6">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
            24-Hour Proposal
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
            <FlipText>Not sure which sprint fits best?</FlipText>
          </h2>
          <p className="text-base text-[#F4EEE1]/80 max-w-xl mx-auto">
            Share your goal in plain English. We will recommend the leanest path to launch.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <AnimatedButton href="/contact">
              <span>Submit Brief</span>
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
