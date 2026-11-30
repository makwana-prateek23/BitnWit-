import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { projects } from '../../data/content';
import { AiOutlineArrowRight, AiOutlineWhatsApp } from 'react-icons/ai';
import { LuCheck, LuExternalLink, LuSparkles } from 'react-icons/lu';
import RabbitMark from '../../components/RabbitMark';

export const metadata: Metadata = {
  title: 'Our Work & Case Studies | BITnWIT',
  description:
    'Explore BITnWIT case studies across web, mobile applications, AI, marketing, branding, and custom software.',
  alternates: { canonical: '/work' }
};

const WHATSAPP_URL = 'https://wa.me/918949728810?text=Hi%20BITnWIT!%20I%20saw%20your%20case%20studies%20and%20would%20like%20to%20discuss%20a%20project.';

export default function WorkPage() {
  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8 2xl:px-12 lg:py-12 pb-28 sm:pb-20 transition-colors duration-200">
      <div className="mx-auto w-full max-w-7xl space-y-16 lg:space-y-24">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-10 lg:p-14 shadow-sm transition-colors duration-200">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-[11px] uppercase tracking-wider">Selected Work &amp; Systems</span>
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-navy dark:text-white leading-[1.08]">
                Problems solved. Systems shipped. <br />
                <span className="text-red">Value created.</span>
              </h1>
            </div>
            <p className="text-base sm:text-lg text-slate-700 dark:text-cream/80 leading-relaxed">
              Representative case studies across product development, web platforms, AI workflows, and custom engineering. Each one starts with a clear operational challenge, not a predetermined deliverable.
            </p>
          </div>
        </section>

        {/* CASE STUDIES GRID */}
        <section className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => {
            const isFeatured = index === 0;

            return (
              <div
                key={project.slug}
                className={`rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] overflow-hidden flex flex-col justify-between group hover:border-navy dark:hover:border-cream/40 transition-all duration-200 shadow-sm ${
                  isFeatured ? 'md:col-span-2 md:grid md:grid-cols-2' : ''
                }`}
              >
                {/* Media Container */}
                <div className="relative min-h-[260px] sm:min-h-[320px] overflow-hidden bg-navy/5 dark:bg-white/5">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes={isFeatured ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 50vw, 100vw'}
                    priority={isFeatured}
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white/95 dark:bg-[#070b19]/95 text-navy dark:text-cream shadow-2xs backdrop-blur-sm">
                      {project.category}
                    </span>
                    {isFeatured && (
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-emerald-500/90 text-white shadow-2xs backdrop-blur-sm">
                        Live in Production
                      </span>
                    )}
                  </div>
                </div>

                {/* Content Container */}
                <div className="flex flex-col justify-between p-6 sm:p-8 space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-500 dark:text-cream/60">
                      <span className="uppercase tracking-widest">{project.category}</span>
                      <span>{project.year}</span>
                    </div>

                    <h2 className="text-2xl font-bold text-navy dark:text-white group-hover:text-red transition-colors">
                      {project.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-700 dark:text-cream/80 leading-relaxed">
                      {project.summary}
                    </p>

                    {/* Primary Outcome Callout */}
                    <div className="p-4 rounded-xl border border-navy/10 dark:border-white/10 bg-[#FCEBE5]/40 dark:bg-white/[0.03] space-y-1">
                      <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-red">
                        Primary Outcome
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-navy dark:text-white">
                        {project.results[0]}
                      </p>
                    </div>

                    {/* Service Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.services.slice(0, 4).map((srv) => (
                        <span
                          key={srv}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-navy/5 dark:bg-white/5 text-navy dark:text-cream border border-navy/10 dark:border-white/10"
                        >
                          {srv}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-navy/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-4">
                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex items-center gap-1.5 font-bold text-red hover:underline"
                      >
                        <span>Read Case Study</span>
                        <AiOutlineArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                      </Link>

                      {'liveUrl' in project && project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-navy dark:text-cream hover:text-red transition-colors"
                        >
                          <span>Live App</span>
                          <LuExternalLink size={12} />
                        </a>
                      )}
                    </div>

                    <span className="font-mono text-xs font-bold text-slate-400">
                      0{index + 1}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* BOTTOM CALL TO ACTION WITH MASCOT */}
        <section className="rounded-3xl border border-navy/20 dark:border-white/10 bg-navy dark:bg-[#070b19] text-white p-8 sm:p-14 overflow-hidden shadow-sm relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-cream">
                <div className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-navy">
                  <RabbitMark size={10} badge={false} className="text-navy" />
                </div>
                <span className="font-mono uppercase tracking-wider">Engineering Velocity</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Your technical challenge could be next.
              </h2>

              <p className="text-sm sm:text-base text-cream/80 max-w-xl leading-relaxed">
                Tell us where your team is stuck and we will map a practical sprint plan with senior engineering craft, documented milestones, and zero agency fluff.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2 max-w-[280px] xs:max-w-xs sm:max-w-none">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-red hover:bg-[#c80018] text-white px-7 py-3.5 text-sm sm:text-base font-semibold shadow-sm hover:shadow transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red"
                >
                  <span>Discuss Your Project</span>
                  <AiOutlineArrowRight size={14} />
                </Link>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 text-white px-7 py-3.5 text-sm sm:text-base font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <AiOutlineWhatsApp size={18} />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-cream/70">
                <span>✓ Fixed Sprint Pricing</span>
                <span>✓ 100% Code Ownership</span>
                <span>✓ Direct Senior Engineer Access</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="p-2 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
                <Image
                  src="/mascot-work.jpg"
                  alt="Bitty launching a rocket into space"
                  width={240}
                  height={240}
                  className="h-44 w-44 sm:h-52 sm:w-52 object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
