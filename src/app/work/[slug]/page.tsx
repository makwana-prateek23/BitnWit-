import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findProject, projects } from '../../../data/content';
import { LuCheck, LuExternalLink, LuArrowLeft } from 'react-icons/lu';
import { FiAlertCircle } from 'react-icons/fi';
import { AiOutlineWhatsApp, AiOutlineArrowRight } from 'react-icons/ai';
import {
  AnimatedRays,
  PerspectiveGrid,
  AnimatedButton,
  LiquidButton,
  StaggerText,
  FlipText,
  HighlightGrid,
  type HighlightCell
} from '../../../components/vengeance';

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

  const challengeSolutionCells: HighlightCell[] = [
    {
      id: 'challenge',
      index: '01',
      eyebrow: 'Problem Statement',
      title: 'The Challenge',
      description: project.challenge
    },
    {
      id: 'solution',
      index: '02',
      eyebrow: 'Engineering Strategy',
      title: 'The Solution Built',
      description: project.solution
    }
  ];

  const outcomeCells: HighlightCell[] = project.results.map((res, idx) => ({
    id: `res-${idx}`,
    index: `0${idx + 1}`,
    eyebrow: 'Measurable Outcome',
    title: res,
    description: 'Verified in production delivery and stakeholder testing.'
  }));

  return (
    <main className="min-h-screen overflow-x-clip transition-colors duration-200">
      <AnimatedRays className="border-b border-[#14213D]/14 dark:border-white/12">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#14213D]/12 dark:border-white/12 pb-5">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-[#F4EEE1]/70 hover:text-[#D7263D] transition-colors"
            >
              <LuArrowLeft size={14} />
              <span>All Case Studies</span>
            </Link>

            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#D7263D]">
              {project.category} · {project.year}
            </span>
          </div>

          <div className="grid lg:grid-cols-[1.1fr_.9fr] gap-12 items-center">
            <div className="space-y-6">
              <h1 className="font-display hero-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[#14213D] dark:text-white leading-[1.06]">
                <StaggerText text={project.title} />
              </h1>

              <p className="text-base sm:text-xl text-slate-700 dark:text-[#F4EEE1]/80 leading-relaxed max-w-2xl">
                {project.summary}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                {project.liveUrl && (
                  <AnimatedButton href={project.liveUrl} external>
                    <span>Launch Live App</span>
                    <LuExternalLink size={15} />
                  </AnimatedButton>
                )}

                <LiquidButton href={whatsappHref} external>
                  <AiOutlineWhatsApp size={17} />
                  <span>Build Something Similar</span>
                </LiquidButton>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl aspect-[16/10] bg-[#14213D]/5 dark:bg-white/5">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
            </div>
          </div>
        </div>
      </AnimatedRays>

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 space-y-20 py-16 lg:py-24">
        <section className="space-y-6">
          <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
            <FiAlertCircle size={14} />
            <span>Context &amp; Execution</span>
          </div>
          <HighlightGrid cells={challengeSolutionCells} columns={2} />
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
            <LuCheck size={14} />
            <span>Key Outcomes</span>
          </div>
          <HighlightGrid cells={outcomeCells} columns={3} />
        </section>

        <section className="border-y border-[#14213D]/15 dark:border-white/15 py-8 flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
            Services Applied
          </span>
          <div className="flex flex-wrap gap-6">
            {project.services.map((svc) => (
              <span key={svc} className="font-mono text-xs sm:text-sm font-bold text-[#14213D] dark:text-[#F4EEE1]">
                # {svc}
              </span>
            ))}
          </div>
        </section>
      </div>

      <PerspectiveGrid className="bg-[#0B0B0C] dark:bg-[#14213D]/35 text-white border-y border-white/12 py-20 text-center">
        <div className="mx-auto max-w-3xl px-4 space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
            <FlipText>Ready to ship your own case study?</FlipText>
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <AnimatedButton href="/contact">
              <span>Start Your Project</span>
              <AiOutlineArrowRight size={15} />
            </AnimatedButton>
          </div>
        </div>
      </PerspectiveGrid>
    </main>
  );
}
