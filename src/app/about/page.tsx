import type { Metadata } from 'next';
import Image from 'next/image';
import { team } from '../../data/content';
import { AiOutlinePhone, AiOutlineArrowRight } from 'react-icons/ai';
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
  HighlightGrid,
  SharedTooltipAvatars,
  type HighlightCell,
  type AvatarPerson
} from '../../components/vengeance';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bitnwit.com';

export const metadata: Metadata = {
  title: 'About BITnWit Technologies Pvt. Ltd. | Our Team & Approach',
  description:
    'A small team with a practical approach. Meet Sandeep Kumar and Prateek Makwana at BITnWit Technologies Pvt. Ltd. and see how we build websites, apps, and software.',
  keywords: [
    'BITnWit Technologies Pvt. Ltd.',
    'about BITnWit',
    'software development team India',
    'Sandeep Kumar BITnWit',
    'Prateek Makwana BITnWit'
  ],
  alternates: { canonical: '/about' }
};

const principles: HighlightCell[] = [
  {
    id: 'p1',
    index: '01',
    eyebrow: 'Clarity',
    title: 'Plain English over jargon',
    description:
      'We explain technical options in simple terms so you always know what is being built, why it matters, and what it costs.'
  },
  {
    id: 'p2',
    index: '02',
    eyebrow: 'Direct Team',
    title: 'Talk straight to the builders',
    description:
      'You collaborate directly with Sandeep and Prateek—not layers of sales reps or account managers passing messages along.'
  },
  {
    id: 'p3',
    index: '03',
    eyebrow: 'Visibility',
    title: 'Progress you can actually see',
    description:
      'Instead of waiting months for a big reveal, we share working links and design previews regularly so adjustments happen early.'
  },
  {
    id: 'p4',
    index: '04',
    eyebrow: 'Ownership',
    title: 'Clean handover after launch',
    description:
      'We write clean, maintainable code and hand over your repository, domains, and design files cleanly with no vendor lock-in.'
  }
];

const processSteps: HighlightCell[] = [
  {
    id: 'm1',
    index: '01',
    eyebrow: 'Step 1',
    title: 'Listen & Scope',
    description: 'We learn about your customers, daily workflow, and goals, then agree on a written plan.'
  },
  {
    id: 'm2',
    index: '02',
    eyebrow: 'Step 2',
    title: 'Design & Flow',
    description: 'We outline pages or mobile screens so you can review the experience before coding begins.'
  },
  {
    id: 'm3',
    index: '03',
    eyebrow: 'Step 3',
    title: 'Build & Test',
    description: 'We write the website, app, or software in steady steps and share test links with you.'
  },
  {
    id: 'm4',
    index: '04',
    eyebrow: 'Step 4',
    title: 'Launch & Support',
    description: 'We publish on your domain, verify mobile usability and SEO tags, and support future updates.'
  }
];

const leadershipAvatars: AvatarPerson[] = team.map((person) => ({
  id: person.initials.toLowerCase(),
  initials: person.initials,
  name: person.name,
  role: person.role,
  detail: person.specialties[0]
}));

export default function AboutPage() {
  const aboutSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'About Us', item: `${siteUrl}/about` }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About BITnWit Technologies Pvt. Ltd.',
      url: `${siteUrl}/about`,
      mainEntity: { '@id': `${siteUrl}/#organization` }
    }
  ];

  return (
    <main className="min-h-screen overflow-x-clip transition-colors duration-200">
      <JsonLd data={aboutSchema} />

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
                  text="A small team with a practical approach."
                  highlightWords={['practical', 'approach.']}
                />
              </h1>

              <p className="text-base sm:text-xl text-slate-700 dark:text-[#F4EEE1]/80 leading-relaxed max-w-2xl">
                BITnWit Technologies Pvt. Ltd. helps growing businesses build dependable websites, mobile apps, custom software, and marketing systems. Good ideas deserve good execution—without unnecessary hype.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <AnimatedButton href="/contact">
                  <span>Let&apos;s Talk</span>
                  <AiOutlineArrowRight size={15} />
                </AnimatedButton>
                <LiquidButton href="/work">
                  <span>Explore Our Work</span>
                </LiquidButton>
              </div>
            </div>

            <Reveal direction="left" className="flex flex-col items-center text-center space-y-4">
              <div className="relative overflow-hidden rounded-2xl border border-[#14213D]/15 dark:border-white/15 p-3 bg-white/70 dark:bg-white/[0.04]">
                <Image
                  src="/mascot-about.jpg"
                  alt="Bitty the BITnWit mascot working on digital ideas"
                  width={340}
                  height={340}
                  className="mx-auto rounded-xl object-contain max-h-[300px]"
                />
              </div>
              <p className="font-mono text-xs text-slate-600 dark:text-[#F4EEE1]/70">
                Good ideas deserve good execution.
              </p>
            </Reveal>
          </div>
        </div>
      </AnimatedRays>

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 space-y-24 lg:space-y-28 py-20 lg:py-24">
        {/* WHAT CLIENTS CAN EXPECT / VALUES */}
        <Reveal as="section" className="space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
              <span className="h-[2px] w-6 bg-[#D7263D]" />
              <span>01 / Our Working Principles</span>
            </div>
            <h2 className="text-3xl font-extrabold sm:text-5xl text-[#14213D] dark:text-white tracking-tight">
              What you can expect when working with us
            </h2>
          </div>

          <HighlightGrid cells={principles} columns={2} />
        </Reveal>

        {/* HOW WE APPROACH PROJECTS */}
        <Reveal as="section" className="space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
              <span className="h-[2px] w-6 bg-[#D7263D]" />
              <span>02 / How We Approach Projects</span>
            </div>
            <h2 className="text-3xl font-extrabold sm:text-5xl text-[#14213D] dark:text-white tracking-tight">
              Simple steps from idea to launch
            </h2>
          </div>

          <HighlightGrid cells={processSteps} columns={4} />
        </Reveal>

        {/* OUR TEAM */}
        <Reveal as="section" className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
                <span className="h-[2px] w-6 bg-[#D7263D]" />
                <span>03 / Our Team</span>
              </div>
              <h2 className="text-3xl font-extrabold sm:text-5xl text-[#14213D] dark:text-white tracking-tight">
                The people behind BITnWit
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-[#F4EEE1]/70 max-w-md">
              Direct technical communication from your first call through launch and maintenance.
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

      {/* GLOBAL REACH */}
      <PerspectiveGrid className="bg-[#0B0B0C] dark:bg-[#14213D]/35 text-white border-y border-white/12 py-20 text-center">
        <div className="mx-auto max-w-3xl px-4 space-y-6">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
            Based in India · Working Worldwide
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
            <FlipText>Built for businesses everywhere.</FlipText>
          </h2>
          <p className="text-base text-[#F4EEE1]/80 max-w-2xl mx-auto leading-relaxed">
            We partner remotely with businesses across India and international time zones through regular check-ins, shared preview links, and clear written updates.
          </p>
          <div className="pt-2">
            <AnimatedButton href="/contact">
              <span>Let&apos;s Talk</span>
              <AiOutlineArrowRight size={15} />
            </AnimatedButton>
          </div>
        </div>
      </PerspectiveGrid>
    </main>
  );
}
