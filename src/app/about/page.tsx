import Link from 'next/link';
import type { Metadata } from 'next';
import Image from 'next/image';
import MascotImage from '../../components/MascotImage';
import { team } from '../../data/content';
import { AiOutlineCheckCircle, AiOutlinePhone, AiOutlineArrowRight } from 'react-icons/ai';
import { LuCompass, LuLayers, LuSparkles, LuGlobe, LuCpu, LuShield } from 'react-icons/lu';
import RabbitMark from '../../components/RabbitMark';

export const metadata: Metadata = {
  title: 'About Us | BITnWIT',
  description:
    'Meet BITnWIT, our leadership, approach, and remote-first process for delivering digital projects across India and worldwide.',
  alternates: { canonical: '/about' }
};

const principles = [
  {
    title: 'Clarity over complexity',
    copy: 'We turn broad business goals into clear sprint priorities, practical scopes, and architectural decisions everyone can understand.'
  },
  {
    title: 'Senior attention',
    copy: 'Strategy, design, and engineering stay close together, with direct access to the technical founders doing the work.'
  },
  {
    title: 'Visible progress',
    copy: 'Work moves in focused iterations with deployable staging builds, so you can review and adjust before expensive assumptions compound.'
  },
  {
    title: 'Built for momentum',
    copy: 'We create clean, modular, reusable code foundations that help your team launch today and scale smoothly tomorrow.'
  }
];

const processSteps = [
  { step: '01', title: 'Discover', copy: 'Goals, audience research, technical constraints, and measurable success metrics.' },
  { step: '02', title: 'Define', copy: 'Architecture blueprints, priorities, milestone scope, and sprint roadmap.' },
  { step: '03', title: 'Design & Build', copy: 'Collaborative two-week sprints with visible staging deployments and tests.' },
  { step: '04', title: 'Launch & Scale', copy: 'Production deployment, Core Web Vitals optimization, and post-launch analytics tuning.' }
];

export default function AboutPage() {
  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8 2xl:px-12 lg:py-12 pb-28 sm:pb-20 transition-colors duration-200">
      <div className="mx-auto w-full max-w-7xl space-y-16 lg:space-y-24">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-10 lg:p-14 shadow-sm transition-colors duration-200 grid lg:grid-cols-[1.2fr_.8fr] gap-10 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-wider">About BITnWIT Technologies</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-navy dark:text-white leading-[1.08]">
              A digital engineering partner built for <br />
              <span className="text-red">forward motion.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-700 dark:text-cream/80 leading-relaxed max-w-2xl">
              BITnWIT combines product strategy, design systems, software engineering, and practical AI automation. Headquartered in India and working with founders and growing teams globally, from first concept to launch and scale.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red hover:bg-[#c80018] text-white px-7 py-3.5 text-sm sm:text-base font-semibold shadow-sm hover:shadow transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red"
              >
                <span>Work With Us</span>
                <AiOutlineArrowRight size={14} />
              </Link>

              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy/20 dark:border-white/20 bg-white dark:bg-white/[0.04] hover:bg-navy/5 dark:hover:bg-white/10 hover:border-navy dark:hover:border-cream text-navy dark:text-cream px-6 py-3.5 text-sm sm:text-base font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
              >
                <span>Explore Selected Work</span>
              </Link>
            </div>
          </div>

          {/* Mascot Showcase Card */}
          <div className="relative">
            <div className="rounded-2xl border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/40 dark:bg-white/[0.03] p-6 sm:p-8 text-center shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] px-3 py-1 text-xs font-semibold text-navy dark:text-cream">
                <span className="w-1.5 h-1.5 rounded-full bg-red" />
                <span className="font-mono text-xs uppercase tracking-wider">Bitty · Studio Mascot</span>
              </div>

              <div className="relative mx-auto max-h-[340px] overflow-hidden rounded-2xl bg-white dark:bg-[#070b19] p-2 border border-navy/10 dark:border-white/10">
                <Image
                  src="/mascot-about.jpg"
                  alt="Bitty ideating with tablet and lightbulb"
                  width={340}
                  height={340}
                  className="mx-auto rounded-xl object-contain max-h-[300px]"
                />
              </div>

              <p className="text-xs font-medium text-slate-600 dark:text-cream/70 italic">
                &ldquo;We innovate with purpose, build with precision, and solve with empathy.&rdquo;
              </p>
            </div>
          </div>
        </section>

        {/* OPERATING PRINCIPLES */}
        <section className="space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
              <span className="w-1.5 h-1.5 rounded-full bg-red" />
              <span className="font-mono text-xs uppercase tracking-wider">Why Choose BITnWIT</span>
            </div>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl text-navy dark:text-white tracking-tight">
              Small enough to care. Experienced enough to deliver.
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {principles.map((item, i) => (
              <div
                key={item.title}
                className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-8 space-y-3 shadow-sm hover:border-navy dark:hover:border-cream/40 transition-colors"
              >
                <span className="font-mono text-xs font-bold text-red bg-red/10 dark:bg-red/20 px-2.5 py-1 rounded-md inline-block">
                  0{i + 1}
                </span>
                <h3 className="text-xl font-bold text-navy dark:text-white">{item.title}</h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-cream/80">{item.copy}</p>
              </div>
            ))}
          </div>
        </section>

        {/* HOW WE WORK (METHODOLOGY) */}
        <section className="space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
              <span className="w-1.5 h-1.5 rounded-full bg-red" />
              <span className="font-mono text-xs uppercase tracking-wider">Our Methodology</span>
            </div>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl text-navy dark:text-white tracking-tight">
              One transparent process from discovery to outcome.
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 space-y-3 shadow-sm"
              >
                <span className="font-mono text-xs font-bold text-red bg-red/10 dark:bg-red/20 px-2.5 py-1 rounded-md inline-block">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold text-navy dark:text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-cream/80">{item.copy}</p>
              </div>
            ))}
          </div>
        </section>

        {/* LEADERSHIP SECTION */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
                <span className="w-1.5 h-1.5 rounded-full bg-red" />
                <span className="font-mono text-xs uppercase tracking-wider">Engineering Leadership</span>
              </div>
              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl text-navy dark:text-white tracking-tight">
                The practitioners behind the work.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-cream/70 max-w-md">
              Direct technical collaboration without the dilution of non-technical middlemen.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {team.map((person) => (
              <div
                key={person.name}
                className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center shadow-sm hover:border-navy dark:hover:border-cream/40 transition-colors"
              >
                <div className="h-16 w-16 rounded-2xl bg-navy text-white dark:bg-white dark:text-navy flex items-center justify-center text-xl font-bold shrink-0 shadow-2xs">
                  {person.initials}
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-bold text-navy dark:text-white">{person.name}</h3>
                    <span className="text-[11px] font-semibold text-red bg-red/10 dark:bg-red/20 px-2 py-0.5 rounded">
                      {person.role}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-cream/70">
                    {person.specialties.join(' • ')}
                  </p>

                  <a
                    href={`tel:${person.phone.replace(/\s/g, '')}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-navy dark:text-cream hover:text-red transition-colors pt-1"
                  >
                    <AiOutlinePhone size={14} className="text-red" />
                    <span>{person.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PAN-INDIA & GLOBAL REACH */}
        <section className="rounded-3xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-10 lg:p-14 grid lg:grid-cols-2 gap-8 items-center shadow-sm">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
              <span className="w-1.5 h-1.5 rounded-full bg-red" />
              <span className="font-mono text-xs uppercase tracking-wider">Pan-India • Global-Ready</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy dark:text-white leading-tight">
              Great software engineering does not depend on a pin code.
            </h2>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl border border-navy/10 dark:border-white/10 bg-[#FCEBE5]/30 dark:bg-white/[0.03] text-sm sm:text-base leading-relaxed text-slate-700 dark:text-cream/80 space-y-4">
            <p>
              Our remote-first delivery model supports client teams across India and international markets. Clear asynchronous updates, daily communication on private Slack or WhatsApp channels, and weekly milestone staging reviews ensure you are never in the dark.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-navy/10 dark:border-white/10 bg-white dark:bg-[#070b19] text-xs font-bold text-navy dark:text-cream shadow-2xs">
                <AiOutlineCheckCircle className="text-red" size={14} />
                Async Pull Requests
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-navy/10 dark:border-white/10 bg-white dark:bg-[#070b19] text-xs font-bold text-navy dark:text-cream shadow-2xs">
                <AiOutlineCheckCircle className="text-red" size={14} />
                Timezone Overlap Hours
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-navy/10 dark:border-white/10 bg-white dark:bg-[#070b19] text-xs font-bold text-navy dark:text-cream shadow-2xs">
                <AiOutlineCheckCircle className="text-red" size={14} />
                Staging Previews on Vercel
              </span>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
