import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findProject, projects } from '../../../data/content';
import { LuCheck, LuExternalLink, LuArrowLeft } from 'react-icons/lu';
import { FiAlertCircle } from 'react-icons/fi';
import { AiOutlineWhatsApp, AiOutlineArrowRight } from 'react-icons/ai';
import RabbitMark from '../../../components/RabbitMark';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = findProject(params.slug);
  return project
    ? {
        title: `${project.title} | BITnWIT Case Study`,
        description: project.summary,
        alternates: { canonical: `/work/${project.slug}` },
        openGraph: {
          title: project.title,
          description: project.summary,
          images: [{ url: project.image, alt: project.imageAlt }]
        }
      }
    : {};
}

export default function WorkDetailPage({ params }: { params: { slug: string } }) {
  const project = findProject(params.slug);
  if (!project) notFound();

  const whatsappHref = `https://wa.me/918949728810?text=${encodeURIComponent(
    `Hi BITnWIT! I was reviewing your case study on "${project.title}" and would like to build something similar.`
  )}`;

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8 2xl:px-12 lg:py-12 pb-28 sm:pb-20 transition-colors duration-200">
      <article className="mx-auto w-full max-w-7xl space-y-12 lg:space-y-16">

        {/* HEADER SECTION */}
        <section className="relative overflow-hidden rounded-3xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-10 lg:p-14 space-y-6 shadow-sm transition-colors duration-200">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-cream/70 hover:text-red transition-colors"
            >
              <LuArrowLeft size={14} />
              <span>Back to All Case Studies</span>
            </Link>

            <span className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
              <span className="w-1.5 h-1.5 rounded-full bg-red" />
              <span className="font-mono text-[11px] uppercase tracking-wider">{project.category} · {project.year}</span>
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl text-navy dark:text-white leading-[1.1] max-w-5xl">
            {project.title}
          </h1>

          <p className="max-w-4xl text-base sm:text-lg text-slate-700 dark:text-cream/80 leading-relaxed">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.services.map((item) => (
              <span
                key={item}
                className="px-3 py-1 rounded-lg text-xs font-semibold bg-navy/5 dark:bg-white/5 text-navy dark:text-cream border border-navy/10 dark:border-white/10"
              >
                {item}
              </span>
            ))}
          </div>

          {'liveUrl' in project && project.liveUrl && (
            <div className="pt-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-red hover:bg-[#c80018] text-white px-6 py-3 text-sm font-semibold shadow-sm hover:shadow transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red"
              >
                <span>Launch Live Application</span>
                <LuExternalLink size={15} />
              </a>
            </div>
          )}
        </section>

        {/* VISUAL SHOWCASE */}
        <div className="overflow-hidden rounded-3xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-3 sm:p-4 shadow-sm">
          <div className="relative aspect-[16/8] sm:aspect-[16/7] w-full overflow-hidden rounded-2xl bg-navy/5 dark:bg-white/5">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </div>
        </div>

        {/* THE CHALLENGE & THE SOLUTION */}
        <section className="grid gap-8 md:grid-cols-2">
          {/* Challenge */}
          <div className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-8 space-y-4 shadow-sm border-l-4 border-l-red">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-red/10 text-red flex items-center justify-center">
                <FiAlertCircle size={20} />
              </div>
              <div>
                <span className="text-xs uppercase font-mono font-bold text-red tracking-wider">The Operational Bottleneck</span>
                <h2 className="text-2xl font-bold text-navy dark:text-white">The Challenge</h2>
              </div>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-cream/80 pt-1">
              {project.challenge}
            </p>
          </div>

          {/* Solution */}
          <div className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-8 space-y-4 shadow-sm border-l-4 border-l-emerald-500">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <LuCheck size={20} />
              </div>
              <div>
                <span className="text-xs uppercase font-mono font-bold text-emerald-600 dark:text-emerald-400 tracking-wider">The Architecture Deployed</span>
                <h2 className="text-2xl font-bold text-navy dark:text-white">The Solution</h2>
              </div>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-cream/80 pt-1">
              {project.solution}
            </p>
          </div>
        </section>

        {/* RESULTS & OUTCOMES */}
        <section className="rounded-3xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-10 lg:p-14 space-y-8 shadow-sm transition-colors duration-200">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
              <span className="w-1.5 h-1.5 rounded-full bg-red" />
              <span className="font-mono text-xs uppercase tracking-wider">Impact &amp; Metrics</span>
            </div>
            <h2 className="mt-2 text-3xl font-extrabold text-navy dark:text-white tracking-tight">
              What Changed Post-Deployment
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {project.results.map((result) => (
              <div
                key={result}
                className="rounded-2xl border border-navy/10 dark:border-white/10 bg-[#FCEBE5]/30 dark:bg-white/[0.03] p-6 space-y-3"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
                  <LuCheck size={16} />
                </span>
                <p className="text-sm sm:text-base font-semibold leading-relaxed text-navy dark:text-white">
                  {result}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-navy/10 dark:border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 max-w-[280px] xs:max-w-xs sm:max-w-none">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-red hover:bg-[#c80018] text-white px-7 py-3.5 text-sm sm:text-base font-semibold shadow-sm hover:shadow transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red"
            >
              <span>Build Something Similar</span>
              <AiOutlineArrowRight size={14} />
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy/20 dark:border-white/20 bg-white dark:bg-white/[0.04] hover:bg-navy/5 dark:hover:bg-white/10 hover:border-navy dark:hover:border-cream text-navy dark:text-cream px-7 py-3.5 text-sm sm:text-base font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
            >
              <AiOutlineWhatsApp size={18} className="text-emerald-500" />
              <span>Discuss on WhatsApp</span>
            </a>

            <Link
              href="/work"
              className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-cream/70 hover:text-red transition-colors sm:ml-auto"
            >
              <span>Browse All Systems</span>
              <AiOutlineArrowRight size={13} />
            </Link>
          </div>
        </section>

      </article>
    </main>
  );
}
