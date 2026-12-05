import type { Metadata } from 'next';
import { projects } from '../../data/content';
import { AiOutlineArrowRight, AiOutlineWhatsApp } from 'react-icons/ai';
import Reveal from '../../components/Reveal';
import JsonLd from '../../components/JsonLd';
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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bitnwit.com';

export const metadata: Metadata = {
  title: 'Portfolio: Websites, Apps & Internal Products | BITnWit',
  description:
    'Explore BITnWit’s live internal products (like ResumeIQ) and solution concepts across web development, mobile apps, AI assistants, custom dashboards, and branding.',
  keywords: [
    'BITnWit portfolio',
    'web and app development projects India',
    'ResumeIQ workspace',
    'custom software examples'
  ],
  alternates: { canonical: '/work' }
};

const WHATSAPP_URL =
  'https://wa.me/918949728810?text=Hi%20BITnWit!%20I%20was%20looking%20at%20your%20work%20and%20want%20to%20discuss%20a%20project.';

export default function WorkPage() {
  const workItems: RevealListItem[] = projects.map((p, idx) => ({
    id: p.slug,
    index: `0${idx + 1}`,
    category: p.category,
    badge: p.projectType,
    title: p.title,
    summary: p.summary,
    meta: p.year,
    tags: p.techUsed.slice(0, 4),
    image: p.image,
    imageAlt: p.imageAlt,
    href: `/work/${p.slug}`,
    externalHref: p.liveUrl
  }));

  const workSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Our Work', item: `${siteUrl}/work` }
    ]
  };

  return (
    <main className="min-h-screen overflow-x-clip transition-colors duration-200">
      <JsonLd data={workSchema} />

      <AnimatedRays className="border-b border-[#14213D]/14 dark:border-white/12">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 pt-12 sm:pt-16 lg:pt-20 pb-16">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono font-bold tracking-wider text-[#14213D] dark:text-[#F4EEE1]">
                <span className="h-2 w-2 rounded-full bg-[#D7263D]" />
                <AsciiGlitchRipple text="OUR WORK & CONCEPTS" />
              </div>

              <h1 className="font-display hero-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[#14213D] dark:text-white leading-[1.06]">
                <StaggerText
                  text="Work that speaks for itself."
                  highlightWords={['itself.']}
                />
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-700 dark:text-[#F4EEE1]/80 leading-relaxed">
              A transparent look at what we have built. Each item clearly marks whether it is a <strong>Live Internal Product</strong> shipped by BITnWit or a <strong>Product Concept / Sample Solution</strong> showing how we approach business problems.
            </p>
          </div>
        </div>
      </AnimatedRays>

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
        <Reveal as="section" className="space-y-8">
          <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
            <span className="h-[2px] w-6 bg-[#D7263D]" />
            <span>01 / Projects &amp; Solution Concepts ({projects.length})</span>
          </div>

          <ImageRevealList items={workItems} />
        </Reveal>
      </div>

      <PerspectiveGrid className="bg-[#0B0B0C] dark:bg-[#14213D]/35 text-white border-y border-white/12 py-20 text-center">
        <div className="mx-auto max-w-3xl px-4 space-y-6">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
            Your Project
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
            <FlipText>Have something similar in mind?</FlipText>
          </h2>
          <p className="text-base text-[#F4EEE1]/80 max-w-xl mx-auto">
            Tell us what your business needs to build or fix. We will share honest ideas and next steps.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <AnimatedButton href="/contact">
              <span>Discuss Your Project</span>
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
