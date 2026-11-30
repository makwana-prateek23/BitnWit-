import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  LuArrowRight,
  LuSparkles,
  LuCheck,
  LuClock
} from 'react-icons/lu';
import { AiOutlineWhatsApp, AiOutlineArrowRight, AiOutlineCheckCircle } from 'react-icons/ai';
import { services, projects } from '../../data/content';
import ServiceIcon, { ServiceIconName } from '../../components/ServiceIcon';
import TalkToRabbitButton from '../../components/TalkToRabbitButton';
import ServicesHeroMockup from '../../components/ServicesHeroMockup';
import ServicesProcessStepper from '../../components/ServicesProcessStepper';
import ServicesFaqAccordion from '../../components/ServicesFaqAccordion';
import RabbitMark from '../../components/RabbitMark';

export const metadata: Metadata = {
  title: 'Digital Engineering & Creative Agency Services | BITnWIT',
  description:
    'Explore BITnWIT digital engineering, AI integration, web & mobile app development, UI/UX design, custom software, digital marketing, and brand strategy.',
  alternates: { canonical: '/services' }
};

const serviceMeta: Record<
  string,
  {
    iconName: ServiceIconName;
    stack: string[];
    turnaround: string;
    targetOutcome: string;
  }
> = {
  'digital-marketing': {
    iconName: 'marketing',
    stack: ['Meta Ads', 'Google Ads', 'LinkedIn Ads', 'Conversion API', 'Klaviyo'],
    turnaround: '2–4 week sprint setup',
    targetOutcome: 'Lower CPA & qualified inbound leads'
  },
  'web-development': {
    iconName: 'web',
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Vercel', 'PostgreSQL'],
    turnaround: '3–6 week delivery',
    targetOutcome: 'Sub-second load times & 99+ Lighthouse'
  },
  'app-development': {
    iconName: 'app',
    stack: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase'],
    turnaround: '4–8 week MVP sprint',
    targetOutcome: 'Cross-platform iOS & Android launch'
  },
  'custom-code': {
    iconName: 'code',
    stack: ['Node.js', 'Python', 'Docker', 'GraphQL', 'Redis', 'AWS'],
    turnaround: '4–10 week milestone plan',
    targetOutcome: 'Scalable APIs & zero manual bottleneck'
  },
  'ai-integration': {
    iconName: 'ai',
    stack: ['OpenAI API', 'Claude 3.5', 'LangChain', 'Vector DB', 'Llama 3'],
    turnaround: '2–5 week implementation',
    targetOutcome: 'Automated repetitive customer workflows'
  },
  'ui-ux-design': {
    iconName: 'design',
    stack: ['Figma', 'Interactive Prototypes', 'Design Systems', 'WCAG AA'],
    turnaround: '2–4 week design sprint',
    targetOutcome: 'Tested user flows & production tokens'
  },
  'seo-analytics': {
    iconName: 'seo',
    stack: ['Google Analytics 4', 'GTM', 'Schema.org', 'Semrush', 'Search Console'],
    turnaround: '2–3 week technical audit',
    targetOutcome: 'Search visibility & reliable revenue attribution'
  },
  'branding-strategy': {
    iconName: 'branding',
    stack: ['Brand Guidelines', 'Typography', 'Color Systems', 'Tone of Voice'],
    turnaround: '2–3 week brand sprints',
    targetOutcome: 'Unmistakable digital brand identity'
  }
};

const featuredProjects = projects.slice(0, 3);
const WHATSAPP_URL = 'https://wa.me/918949728810?text=Hi%20BITnWIT!%20I%20would%20like%20to%20discuss%20a%20service%20sprint.';

export default function ServicesPage() {
  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8 2xl:px-12 lg:py-12 pb-28 sm:pb-20 transition-colors duration-200">
      <div className="mx-auto w-full max-w-7xl space-y-16 lg:space-y-24">

        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-10 lg:p-14 shadow-sm transition-colors duration-200">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div className="space-y-6 min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-[11px] uppercase tracking-wider">BITnWIT Core Disciplines</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-navy dark:text-white leading-[1.08]">
                Engineering precision. <br />
                <span className="text-red">Creative clarity.</span>
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-700 dark:text-cream/80">
                We design and ship high-performance digital products, practical AI workflows, modern web platforms,
                and targeted growth systems, delivered through milestone-backed sprints.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-red hover:bg-[#c80018] text-white px-6 py-3.5 text-sm sm:text-base font-semibold shadow-sm hover:shadow transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red"
                >
                  <span>Start a Project Brief</span>
                  <AiOutlineArrowRight size={14} />
                </Link>

                <TalkToRabbitButton className="w-full sm:w-auto">
                  <span className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-navy/20 dark:border-white/20 bg-white dark:bg-white/[0.04] hover:bg-navy/5 dark:hover:bg-white/10 hover:border-navy dark:hover:border-cream text-navy dark:text-cream px-6 py-3.5 text-sm sm:text-base font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy">
                    <LuSparkles size={16} className="text-red" />
                    <span>Talk to White Rabbit</span>
                  </span>
                </TalkToRabbitButton>
              </div>

              {/* Trust Indicators */}
              <div className="pt-5 border-t border-navy/10 dark:border-white/10 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-cream/80 max-w-[170px] sm:max-w-none">
                <span className="inline-flex items-center gap-2">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red/10 text-red dark:bg-red/20">
                    <AiOutlineCheckCircle size={14} className="text-red" />
                  </span>
                  <span>100% Code Ownership</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red/10 text-red dark:bg-red/20">
                    <AiOutlineCheckCircle size={14} className="text-red" />
                  </span>
                  <span>Fixed-Scope Milestones</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red/10 text-red dark:bg-red/20">
                    <AiOutlineCheckCircle size={14} className="text-red" />
                  </span>
                  <span>Senior Engineering Craft</span>
                </span>
              </div>
            </div>

            {/* Right Column: Digital Product Mockup Plate */}
            <div className="relative min-w-0 w-full overflow-hidden">
              <ServicesHeroMockup />
            </div>
          </div>
        </section>

        {/* 2. ALL EIGHT DISCIPLINES SPRINT CATALOG */}
        <section className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
              <span className="w-1.5 h-1.5 rounded-full bg-red" />
              <span className="font-mono text-xs uppercase tracking-wider">Sprint Catalog</span>
            </div>
            <h2 className="text-3xl font-extrabold sm:text-4xl text-navy dark:text-white tracking-tight">
              All Eight Disciplines &amp; Deliverables
            </h2>
            <p className="text-base text-slate-700 dark:text-cream/80 leading-relaxed">
              Each discipline is shaped around a concrete business outcome, built with production-grade engineering, and transferred with full IP ownership.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const meta = serviceMeta[service.slug] || {
                iconName: 'code',
                stack: ['TypeScript', 'Next.js'],
                turnaround: '2–4 weeks',
                targetOutcome: 'High performance scalable system'
              };

              return (
                <div
                  key={service.slug}
                  className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 flex flex-col justify-between h-full group hover:border-navy dark:hover:border-cream/40 transition-all duration-200 shadow-sm"
                >
                  <div className="space-y-4">
                    {/* Header: Icon & Order */}
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy/5 dark:bg-white/10 text-navy dark:text-cream group-hover:bg-red/10 group-hover:text-red transition-colors">
                        <ServiceIcon name={meta.iconName} size={22} />
                      </div>
                      <span className="font-mono text-xs font-bold text-red bg-red/10 dark:bg-red/20 px-2 py-0.5 rounded">
                        0{index + 1}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-navy dark:text-white group-hover:text-red transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-700 dark:text-cream/70 leading-relaxed line-clamp-3">
                        {service.description}
                      </p>
                    </div>

                    {/* Deliverables Pills */}
                    <div className="space-y-2 pt-3 border-t border-navy/10 dark:border-white/10">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-cream/60">
                        Key Deliverables:
                      </p>
                      <ul className="space-y-1.5">
                        {service.deliverables.slice(0, 3).map((d) => (
                          <li key={d} className="flex items-start gap-2 text-xs text-slate-700 dark:text-cream/90">
                            <LuCheck size={14} className="text-red shrink-0 mt-0.5" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {meta.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-semibold text-navy dark:text-cream px-2 py-0.5 rounded-md bg-[#FCEBE5]/60 dark:bg-white/[0.04] border border-navy/10 dark:border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer Action */}
                  <div className="mt-6 pt-4 border-t border-navy/10 dark:border-white/10 flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-500 dark:text-cream/60 inline-flex items-center gap-1">
                      <LuClock size={12} />
                      <span>{meta.turnaround.split(' ')[0]}</span>
                    </span>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1 font-bold text-red hover:underline"
                    >
                      <span>Explore Sprint</span>
                      <LuArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. SPRINT PROCESS STEPPER */}
        <section className="space-y-8">
          <ServicesProcessStepper />
        </section>

        {/* 4. GENUINE CASE STUDIES SHOWCASE */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
                <span className="w-1.5 h-1.5 rounded-full bg-red" />
                <span className="font-mono text-xs uppercase tracking-wider">Proof of Delivery</span>
              </div>
              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl text-navy dark:text-white tracking-tight">
                Featured Case Studies
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-navy dark:text-cream hover:text-red transition-colors"
            >
              <span>View All Systems</span>
              <LuArrowRight size={14} />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredProjects.map((p) => (
              <Link key={p.slug} href={`/work/${p.slug}`} className="block group h-full">
                <div className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] overflow-hidden flex flex-col justify-between h-full group hover:border-navy dark:hover:border-cream/40 transition-all duration-200 shadow-sm">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy/5 dark:bg-white/5">
                    <Image
                      src={p.image}
                      alt={p.imageAlt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(min-width: 768px) 33vw, 100vw"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white/95 dark:bg-[#070b19]/95 text-navy dark:text-cream shadow-2xs backdrop-blur-sm">
                        {p.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-navy dark:text-white group-hover:text-red transition-colors">
                        {p.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-700 dark:text-cream/70 line-clamp-2 leading-relaxed">
                        {p.summary}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red pt-3 border-t border-navy/10 dark:border-white/10">
                      <span>Read Case Study</span>
                      <LuArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. SERVICES FAQ ACCORDION */}
        <section className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
              <span className="w-1.5 h-1.5 rounded-full bg-red" />
              <span className="font-mono text-xs uppercase tracking-wider">Sprint FAQs</span>
            </div>
            <h2 className="text-3xl font-extrabold sm:text-4xl text-navy dark:text-white">
              Frequently Asked Questions About Our Sprints
            </h2>
          </div>

          <ServicesFaqAccordion />
        </section>

        {/* 6. WHATSAPP & SPRINT CONVERSION CTA DECK */}
        <section className="rounded-3xl border border-navy/20 dark:border-white/10 bg-navy dark:bg-[#070b19] text-white p-8 sm:p-14 text-center max-w-4xl mx-auto space-y-6 shadow-sm relative overflow-hidden">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-cream">
            <div className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-navy">
              <RabbitMark size={10} badge={false} className="text-navy" />
            </div>
            <span className="font-mono uppercase tracking-wider">Ready to Sprint</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Need a custom technical roadmap?
          </h2>

          <p className="text-sm sm:text-base text-cream/80 max-w-2xl mx-auto leading-relaxed">
            Send us your scope or connect directly on WhatsApp with our technical heads. We will review your requirements and provide an estimated budget and milestone breakdown.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 max-w-[280px] xs:max-w-xs sm:max-w-none mx-auto">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-red hover:bg-[#c80018] text-white px-7 py-3.5 text-sm sm:text-base font-semibold shadow-sm hover:shadow transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red"
            >
              <AiOutlineWhatsApp size={18} />
              <span>Chat on WhatsApp</span>
            </a>

            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 text-white px-7 py-3.5 text-sm sm:text-base font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Submit Online Brief</span>
              <AiOutlineArrowRight size={14} />
            </Link>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-medium text-cream/70">
            <span>✓ 24-Hour Technical Response</span>
            <span>✓ Direct Senior Engineer Consultation</span>
            <span>✓ Zero Obligation or Sales Pressure</span>
          </div>
        </section>

      </div>
    </main>
  );
}
