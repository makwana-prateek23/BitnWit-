import type { Metadata } from 'next';
import Link from 'next/link';
import { AiOutlineArrowRight, AiOutlineWhatsApp } from 'react-icons/ai';
import { LuSparkles } from 'react-icons/lu';
import { services } from '../../data/content';
import TalkToRabbitButton from '../../components/TalkToRabbitButton';
import ServicesHeroMockup from '../../components/ServicesHeroMockup';
import ServicesFaqAccordion from '../../components/ServicesFaqAccordion';
import Reveal from '../../components/Reveal';
import JsonLd from '../../components/JsonLd';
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
  type RevealListItem,
  type HighlightCell
} from '../../components/vengeance';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bitnwit.com';

export const metadata: Metadata = {
  title: 'Services: Websites, Mobile Apps & Digital Marketing',
  description:
    'Explore BITnWit services: business website development, Android & iOS mobile apps, digital marketing, UI/UX design, SEO, AI automation, custom software, and branding.',
  keywords: [
    'web app and digital marketing services',
    'website development for small businesses India',
    'custom software and mobile app services',
    'BITnWit services'
  ],
  alternates: { canonical: '/services' }
};

const howWeDeliver: HighlightCell[] = [
  {
    id: 'ben-1',
    index: '01',
    eyebrow: 'Step 1',
    title: 'Clear written scope first',
    description: 'We agree on pages, features, and cost before writing code or designing screens.'
  },
  {
    id: 'ben-2',
    index: '02',
    eyebrow: 'Step 2',
    title: 'Regular working previews',
    description: 'You test real links on your phone and computer while the project is being built.'
  },
  {
    id: 'ben-3',
    index: '03',
    eyebrow: 'Step 3',
    title: 'Direct access to the builders',
    description: 'You speak directly with the people designing and building your project—no middle layers.'
  },
  {
    id: 'ben-4',
    index: '04',
    eyebrow: 'Step 4',
    title: 'Clean handover and ownership',
    description: 'Every domain, design file, and line of code belongs to your business after launch.'
  }
];

const WHATSAPP_URL =
  'https://wa.me/918949728810?text=Hi%20BITnWit!%20I%20would%20like%20to%20discuss%20a%20project%20for%20my%20business.';

export default function ServicesPage() {
  const serviceItems: RevealListItem[] = services.map((s, idx) => ({
    id: s.slug,
    index: `0${idx + 1}`,
    category: s.eyebrow,
    title: `${s.title} — ${s.headline}`,
    summary: `${s.description} Helps solve: ${s.problemSolved}`,
    meta: 'Explore service',
    tags: s.deliverables.slice(0, 3),
    image: s.image,
    imageAlt: s.imageAlt,
    href: `/services/${s.slug}`
  }));

  const servicesSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services` }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'BITnWit Digital Services',
      itemListElement: services.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${siteUrl}/services/${s.slug}`,
        name: s.title
      }))
    }
  ];

  return (
    <main className="min-h-screen overflow-x-clip transition-colors duration-200">
      <JsonLd data={servicesSchema} />

      <AnimatedRays className="border-b border-[#14213D]/14 dark:border-white/12">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 pt-12 sm:pt-16 lg:pt-20 pb-16 lg:pb-24">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono font-bold tracking-wider text-[#14213D] dark:text-[#F4EEE1]">
                <span className="h-2 w-2 rounded-full bg-[#D7263D]" />
                <AsciiGlitchRipple text="OUR SERVICES" />
              </div>

              <h1 className="font-display hero-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[#14213D] dark:text-white leading-[1.06]">
                <StaggerText
                  text="What can we help you build?"
                  highlightWords={['build?']}
                />
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-700 dark:text-[#F4EEE1]/80">
                Get the digital services your business needs, all in one place—websites, mobile apps, digital marketing, design, SEO, AI automation, custom software, and branding.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <AnimatedButton href={WHATSAPP_URL} external>
                  <AiOutlineWhatsApp size={18} />
                  <span>Discuss Your Project</span>
                </AnimatedButton>

                <TalkToRabbitButton>
                  <CornerButton>
                    <LuSparkles size={14} className="text-[#D7263D]" />
                    <span>Ask Bitty a Question</span>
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

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 space-y-24 lg:space-y-32 py-20 lg:py-28">
        {/* ALL 8 SERVICES IN CONSISTENT FORMAT */}
        <Reveal as="section" className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
                <span className="h-[2px] w-6 bg-[#D7263D]" />
                <span>01 / Service Directory</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-[#14213D] dark:text-white">
                <StaggerText text="Eight focused ways we help businesses grow" />
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-[#F4EEE1]/75 max-w-md">
              Select any service to read what problem it solves, what we provide, and whether it fits your business.
            </p>
          </div>

          <ImageRevealList items={serviceItems} />

          {/* Clean text summary grid showing Who Needs It per service for fast scanning & SEO */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#14213D]/12 dark:border-white/12 pt-10">
            {services.map((s) => (
              <div key={s.slug} className="space-y-2">
                <Link href={`/services/${s.slug}`} className="font-bold text-base text-[#14213D] dark:text-white hover:text-[#D7263D] transition-colors">
                  {s.title}
                </Link>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-[#F4EEE1]/70">
                  <strong className="text-[#14213D] dark:text-[#F4EEE1]">Best for:</strong> {s.whoNeedsIt}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* HOW WE WORK */}
        <Reveal as="section" className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
              <span className="h-[2px] w-6 bg-[#D7263D]" />
              <span>02 / Working Together</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-[#14213D] dark:text-white">
              How every project stays clear and on track
            </h2>
          </div>

          <HighlightGrid cells={howWeDeliver} columns={4} />
        </Reveal>

        {/* FAQ */}
        <Reveal as="section" className="max-w-4xl mx-auto space-y-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
              <span className="h-[2px] w-6 bg-[#D7263D]" />
              <span>03 / Questions</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-[#14213D] dark:text-white">
              Common questions about our services
            </h2>
          </div>
          <ServicesFaqAccordion />
        </Reveal>
      </div>

      {/* CONVERSION BAND */}
      <PerspectiveGrid className="bg-[#0B0B0C] dark:bg-[#14213D]/35 text-white border-y border-white/12 py-20 lg:py-24 text-center">
        <div className="mx-auto max-w-3xl px-4 space-y-6">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
            Let&apos;s Plan It Together
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
            <FlipText>Not sure where to start?</FlipText>
          </h2>
          <p className="text-base text-[#F4EEE1]/80 max-w-xl mx-auto">
            Tell us what your business does and what is slowing you down. We will suggest the simplest, most useful next step.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <AnimatedButton href="/contact">
              <span>Contact BITnWit</span>
              <AiOutlineArrowRight size={15} />
            </AnimatedButton>
            <LiquidButton href={WHATSAPP_URL} external className="border-white/30 text-white hover:bg-white hover:text-[#0B0B0C]">
              <AiOutlineWhatsApp size={17} />
              <span>Message on WhatsApp</span>
            </LiquidButton>
          </div>
        </div>
      </PerspectiveGrid>
    </main>
  );
}
