import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findPost, posts } from '../../../data/content';
import JsonLd from '../../../components/JsonLd';
import { LuClock, LuArrowLeft } from 'react-icons/lu';
import { AiOutlineWhatsApp, AiOutlineArrowRight } from 'react-icons/ai';
import {
  AnimatedRays,
  PerspectiveGrid,
  AnimatedButton,
  LiquidButton,
  StaggerText,
  FlipText
} from '../../../components/vengeance';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bitnwit.com';

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = findPost(params.slug);
  return post
    ? {
        title: `${post.title} | BITnWit Blog`,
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

const WHATSAPP_URL =
  'https://wa.me/918949728810?text=Hi%20BITnWit!%20I%20was%20reading%20your%20article%20and%20would%20like%20to%20talk.';

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = findPost(params.slug);
  if (!post) notFound();

  const articleSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: `${siteUrl}/blog/${post.slug}` }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      image: `${siteUrl}${post.image}`,
      publisher: { '@id': `${siteUrl}/#organization` },
      author: { '@type': 'Organization', name: 'BITnWit Technologies Pvt. Ltd.' },
      url: `${siteUrl}/blog/${post.slug}`
    }
  ];

  return (
    <main className="min-h-screen overflow-x-clip transition-colors duration-200">
      <JsonLd data={articleSchema} />

      <AnimatedRays className="border-b border-[#14213D]/14 dark:border-white/12">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-8 pt-10 sm:pt-14 pb-16 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#14213D]/12 dark:border-white/12 pb-5">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-[#F4EEE1]/70 hover:text-[#D7263D] transition-colors"
            >
              <LuArrowLeft size={14} />
              <span>All Articles</span>
            </Link>

            <div className="flex items-center gap-3 font-mono text-xs text-slate-600 dark:text-[#F4EEE1]/70">
              <span className="font-bold text-[#D7263D] uppercase">{post.category}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <LuClock size={12} /> {post.readTime}
              </span>
            </div>
          </div>

          <h1 className="font-display hero-heading text-3xl font-extrabold tracking-tight sm:text-5xl text-[#14213D] dark:text-white leading-[1.1]">
            <StaggerText text={post.title} />
          </h1>

          <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#F4EEE1]/60">
            {post.date} · BITnWit Team
          </p>

          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#14213D]/5 dark:bg-white/5 mt-6">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 896px, 100vw"
            />
          </div>
        </div>
      </AnimatedRays>

      <article className="mx-auto w-full max-w-3xl px-4 sm:px-8 py-16 space-y-12 divide-y divide-[#14213D]/12 dark:divide-white/12">
        {post.sections.map((section, idx) => (
          <section key={section.heading} className={idx > 0 ? 'pt-10 space-y-4' : 'space-y-4'}>
            <span className="font-mono text-xs font-bold text-[#D7263D]">0{idx + 1}</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#14213D] dark:text-white">
              {section.heading}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-slate-700 dark:text-[#F4EEE1]/85">
              {section.body}
            </p>
          </section>
        ))}
      </article>

      <PerspectiveGrid className="bg-[#0B0B0C] dark:bg-[#14213D]/35 text-white border-y border-white/12 py-20 text-center">
        <div className="mx-auto max-w-3xl px-4 space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
            <FlipText>Want to talk about your project?</FlipText>
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <AnimatedButton href="/contact">
              <span>Contact Us</span>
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
