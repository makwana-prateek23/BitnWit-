import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findProject, projects, services } from '../../../data/content';
import JsonLd from '../../../components/JsonLd';
import { LuCheck, LuExternalLink, LuArrowLeft } from 'react-icons/lu';
import { AiOutlineWhatsApp, AiOutlineArrowRight } from 'react-icons/ai';
import {
  AnimatedRays,
  PerspectiveGrid,
  AnimatedButton,
  LiquidButton,
  LineHoverLink,
  StaggerText,
  FlipText,
  HighlightGrid,
  type HighlightCell
} from '../../../components/vengeance';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bitnwit.com';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = findProject(params.slug);
  return project
    ? {
        title: `${project.title} | BITnWit Case Study`,
        description: `${project.projectType}: ${project.summary}`,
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
    `Hi BITnWit! I was looking at "${project.title}" on your site and would like to build something similar.`
  )}`;

  const problemApproachCells: HighlightCell[] = [
    {
      id: 'problem',
      index: '01',
      eyebrow: 'The Problem',
      title: 'What needed fixing',
      description: project.challenge
    },
    {
      id: 'approach',
      index: '02',
      eyebrow: 'The Approach',
      title: 'How we planned it',
      description: project.approach
    },
    {
      id: 'built',
      index: '03',
      eyebrow: 'What We Built',
      title: 'The finished solution',
      description: project.whatWeBuilt
    }
  ];

  const featureCells: HighlightCell[] = project.features.map((feat, idx) => ({
    id: `feat-${idx}`,
    index: `0${idx + 1}`,
    eyebrow: 'Key Feature',
    title: feat,
    description: 'Designed around clarity and everyday usability.'
  }));

  const relatedServiceItems = services.filter((s) =>
    project.services.some((ps) => ps.toLowerCase().includes(s.title.toLowerCase().split(' ')[0]))
  );

  const workJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Our Work', item: `${siteUrl}/work` },
        { '@type': 'ListItem', position: 3, name: project.title, item: `${siteUrl}/work/${project.slug}` }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.title,
      description: project.summary,
      creator: { '@id': `${siteUrl}/#organization` },
      url: `${siteUrl}/work/${project.slug}`
    }
  ];

  return (
    <main className="min-h-screen overflow-x-clip transition-colors duration-200">
      <JsonLd data={workJsonLd} />

      {/* 1. PROJECT INTRODUCTION */}
      <AnimatedRays className="border-b border-[#14213D]/14 dark:border-white/12">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#14213D]/12 dark:border-white/12 pb-5">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-[#F4EEE1]/70 hover:text-[#D7263D] transition-colors"
            >
              <LuArrowLeft size={14} />
              <span>All Work &amp; Concepts</span>
            </Link>

            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#D7263D]">
              {project.projectType} · {project.category} · {project.year}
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
                    <span>View Live Product</span>
                    <LuExternalLink size={15} />
                  </AnimatedButton>
                )}

                <LiquidButton href={whatsappHref} external>
                  <AiOutlineWhatsApp size={17} />
                  <span>Discuss Something Similar</span>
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
        {/* 2, 3, 4. THE PROBLEM / THE APPROACH / WHAT WE BUILT */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
              Breakdown
            </span>
            <h2 className="text-3xl font-extrabold text-[#14213D] dark:text-white">
              Problem, approach &amp; build
            </h2>
          </div>
          <HighlightGrid cells={problemApproachCells} columns={3} />
        </section>

        {/* 5. KEY FEATURES */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
              Key Features
            </span>
            <h2 className="text-3xl font-extrabold text-[#14213D] dark:text-white">
              What it includes
            </h2>
          </div>
          <HighlightGrid cells={featureCells} columns={4} />
        </section>

        {/* 6. TECHNOLOGY USED & 7. ACTUAL RESULTS / STATUS */}
        <section className="grid lg:grid-cols-2 gap-12 lg:divide-x lg:divide-[#14213D]/15 dark:lg:divide-white/15 border-y border-[#14213D]/15 dark:border-white/15 py-10">
          <div className="lg:pr-10 space-y-4">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
              Technology Used
            </span>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
              {project.techUsed.map((tech) => (
                <span key={tech} className="font-mono text-sm font-bold text-[#14213D] dark:text-[#F4EEE1]">
                  # {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:pl-10 space-y-4">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
              Current Status &amp; Results
            </span>
            <ul className="space-y-2.5 pt-1">
              {project.results.map((res) => (
                <li key={res} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-[#F4EEE1]/85">
                  <LuCheck size={16} className="mt-1 shrink-0 text-[#D7263D]" />
                  <span>{res}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* RELATED SERVICES */}
        {relatedServiceItems.length > 0 && (
          <section className="space-y-4">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
              Related Services
            </span>
            <div className="flex flex-wrap gap-6 pt-1">
              {relatedServiceItems.map((svc) => (
                <LineHoverLink key={svc.slug} href={`/services/${svc.slug}`} className="text-sm font-bold">
                  <span>{svc.title}</span>
                  <AiOutlineArrowRight size={13} />
                </LineHoverLink>
              ))}
            </div>
          </section>
        )}
      </div>

      <PerspectiveGrid className="bg-[#0B0B0C] dark:bg-[#14213D]/35 text-white border-y border-white/12 py-20 text-center">
        <div className="mx-auto max-w-3xl px-4 space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
            <FlipText>Want to build something like this?</FlipText>
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <AnimatedButton href="/contact">
              <span>Discuss Your Project</span>
              <AiOutlineArrowRight size={15} />
            </AnimatedButton>
          </div>
        </div>
      </PerspectiveGrid>
    </main>
  );
}
