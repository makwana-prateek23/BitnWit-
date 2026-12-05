import type { Metadata } from 'next';
import { collaborationProfiles, services } from '../../data/content';
import { AiOutlineWhatsApp, AiOutlineArrowRight } from 'react-icons/ai';
import Reveal from '../../components/Reveal';
import JsonLd from '../../components/JsonLd';
import {
  AnimatedRays,
  PerspectiveGrid,
  AnimatedButton,
  LiquidButton,
  LineHoverLink,
  StaggerText,
  FlipText,
  AsciiGlitchRipple,
  HighlightGrid,
  type HighlightCell
} from '../../components/vengeance';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bitnwit.com';

export const metadata: Metadata = {
  title: 'Who We Work With: SMEs, Manufacturers & Startups | BITnWit',
  description:
    'BITnWit helps manufacturing companies, small and medium businesses (SMEs), startups, service companies, growing brands, and international clients build websites, apps, and software.',
  keywords: [
    'website development for manufacturers India',
    'digital solutions for small and medium businesses',
    'startup MVP and app development India',
    'BITnWit clients and industries'
  ],
  alternates: { canonical: '/clients' }
};

const WHATSAPP_URL =
  'https://wa.me/918949728810?text=Hi%20BITnWit!%20I%20would%20like%20to%20discuss%20how%20we%20can%20work%20together.';

export default function ClientsPage() {
  const clientCells: HighlightCell[] = collaborationProfiles.map((c, idx) => ({
    id: c.initials,
    index: `0${idx + 1}`,
    eyebrow: c.type,
    title: c.name,
    description: c.work
  }));

  const engagementModels: HighlightCell[] = [
    {
      id: 'model-1',
      index: '01',
      eyebrow: 'One-Time Project',
      title: 'Fixed-Scope Website or App Build',
      description:
        'Best when you have a clear goal—such as launching a company website, online store, internal dashboard, or first mobile app version—with agreed milestones and cost.'
    },
    {
      id: 'model-2',
      index: '02',
      eyebrow: 'Ongoing Support',
      title: 'Monthly Growth & Maintenance Support',
      description:
        'Best for businesses that want steady help with SEO improvements, social and paid campaigns, website updates, and continuous software improvements.'
    }
  ];

  const clientsSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Who We Work With', item: `${siteUrl}/clients` }
    ]
  };

  return (
    <main className="min-h-screen overflow-x-clip transition-colors duration-200">
      <JsonLd data={clientsSchema} />

      <AnimatedRays className="border-b border-[#14213D]/14 dark:border-white/12">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 pt-12 sm:pt-16 lg:pt-20 pb-16 space-y-6">
          <div className="inline-flex items-center gap-2.5 text-xs font-mono font-bold tracking-wider text-[#14213D] dark:text-[#F4EEE1]">
            <span className="h-2 w-2 rounded-full bg-[#D7263D]" />
            <AsciiGlitchRipple text="WHO WE HELP" />
          </div>

          <h1 className="font-display hero-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[#14213D] dark:text-white leading-[1.06] max-w-4xl">
            <StaggerText
              text="Digital solutions for growing businesses."
              highlightWords={['growing', 'businesses.']}
            />
          </h1>

          <p className="max-w-2xl text-base sm:text-xl text-slate-700 dark:text-[#F4EEE1]/80 leading-relaxed">
            Whether you run a manufacturing unit looking for B2B enquiries, an SME upgrading an older website, a founder building an MVP, or an international team needing reliable delivery—we adapt to how your business actually works.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <AnimatedButton href="/contact">
              <span>Discuss Your Business Needs</span>
              <AiOutlineArrowRight size={15} />
            </AnimatedButton>
            <LiquidButton href={WHATSAPP_URL} external>
              <AiOutlineWhatsApp size={17} />
              <span>Message on WhatsApp</span>
            </LiquidButton>
          </div>
        </div>
      </AnimatedRays>

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 space-y-24 py-20 lg:py-24">
        <Reveal as="section" className="space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
              <span className="h-[2px] w-6 bg-[#D7263D]" />
              <span>01 / Businesses We Support</span>
            </div>
            <h2 className="text-3xl font-extrabold sm:text-5xl text-[#14213D] dark:text-white">
              How we help different kinds of teams
            </h2>
          </div>

          <HighlightGrid cells={clientCells} columns={3} />
        </Reveal>

        <Reveal as="section" className="space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
              <span className="h-[2px] w-6 bg-[#D7263D]" />
              <span>02 / Ways to Work Together</span>
            </div>
            <h2 className="text-3xl font-extrabold sm:text-5xl text-[#14213D] dark:text-white">
              Simple engagement options
            </h2>
          </div>

          <HighlightGrid cells={engagementModels} columns={2} />
        </Reveal>

        {/* INTERNAL LINKS TO SERVICES */}
        <Reveal as="section" className="border-t border-[#14213D]/14 dark:border-white/12 pt-12 space-y-4">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
            Services by Goal
          </span>
          <div className="flex flex-wrap gap-6 pt-1">
            {services.slice(0, 5).map((s) => (
              <LineHoverLink key={s.slug} href={`/services/${s.slug}`} className="text-sm font-bold">
                <span>{s.title}</span>
                <AiOutlineArrowRight size={13} />
              </LineHoverLink>
            ))}
          </div>
        </Reveal>
      </div>

      <PerspectiveGrid className="bg-[#0B0B0C] dark:bg-[#14213D]/35 text-white border-y border-white/12 py-20 text-center">
        <div className="mx-auto max-w-3xl px-4 space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
            <FlipText>Let&apos;s plan what your business needs next.</FlipText>
          </h2>
          <div className="pt-2">
            <AnimatedButton href={WHATSAPP_URL} external>
              <AiOutlineWhatsApp size={18} />
              <span>Talk to Sandeep &amp; Prateek</span>
            </AnimatedButton>
          </div>
        </div>
      </PerspectiveGrid>
    </main>
  );
}
