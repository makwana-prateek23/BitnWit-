import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findPost, posts } from '../../../data/content';
import { LuClock, LuArrowLeft } from 'react-icons/lu';
import { AiOutlineWhatsApp, AiOutlineArrowRight } from 'react-icons/ai';

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = findPost(params.slug);
  return post
    ? {
        title: `${post.title} | BITnWIT Insights`,
        description: post.excerpt,
        alternates: { canonical: `/blog/${post.slug}` },
        openGraph: {
          type: 'article',
          title: post.title,
          description: post.excerpt,
          images: [{ url: post.image, alt: post.imageAlt }]
        }
      }
    : {};
}

const WHATSAPP_URL = 'https://wa.me/918949728810?text=Hi%20BITnWIT!%20I%20would%20like%20to%20discuss%20your%20insights.';

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = findPost(params.slug);
  if (!post) notFound();

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8 2xl:px-12 lg:py-12 pb-28 sm:pb-20 transition-colors duration-200">
      <article className="mx-auto w-full max-w-4xl space-y-12 lg:space-y-16">

        {/* ARTICLE HEADER */}
        <section className="relative overflow-hidden rounded-3xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-10 lg:p-14 text-center space-y-6 shadow-sm transition-colors duration-200">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
              <span className="w-1.5 h-1.5 rounded-full bg-red" />
              <span className="font-mono text-[11px] uppercase tracking-wider">{post.category}</span>
            </span>
            <span className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-500 dark:text-cream/60">
              <LuClock size={13} className="text-red" />
              <span>{post.readTime}</span>
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl text-navy dark:text-white leading-[1.15] max-w-3xl mx-auto">
            {post.title}
          </h1>

          <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
            Published {post.date} by BITnWIT Engineering
          </p>

          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-slate-700 dark:text-cream/80">
            {post.excerpt}
          </p>

          <div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-red hover:underline"
            >
              <LuArrowLeft size={13} />
              <span>Back to all insights</span>
            </Link>
          </div>
        </section>

        {/* VISUAL SHOWCASE */}
        <div className="overflow-hidden rounded-3xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-3 sm:p-4 shadow-sm">
          <div className="relative aspect-[16/8] sm:aspect-[16/7] w-full overflow-hidden rounded-2xl bg-navy/5 dark:bg-white/5">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </div>
        </div>

        {/* ARTICLE BODY */}
        <div className="rounded-3xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-12 lg:p-16 space-y-10 shadow-sm transition-colors duration-200">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-3.5">
              <h2 className="text-2xl sm:text-3xl font-bold text-navy dark:text-white tracking-tight">
                {section.heading}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-slate-700 dark:text-cream/85">
                {section.body}
              </p>
            </section>
          ))}

          {/* BOTTOM INLINE BANNER */}
          <div className="rounded-2xl border border-navy/10 dark:border-white/10 bg-[#FCEBE5]/40 dark:bg-white/[0.03] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 mt-12">
            <div className="space-y-1 text-center sm:text-left">
              <p className="font-bold text-lg text-navy dark:text-white">Have a project where this thinking could help?</p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-cream/70">Discuss architecture, scope, and roadmap directly with our tech leads.</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-red hover:bg-[#c80018] text-white px-6 py-3 text-sm font-semibold shadow-sm hover:shadow transition-all duration-150 shrink-0"
            >
              <span>Talk to BITnWIT</span>
              <AiOutlineArrowRight size={14} />
            </Link>
          </div>
        </div>

      </article>
    </main>
  );
}
