import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { posts } from '../../data/content';
import { AiOutlineArrowRight, AiOutlineWhatsApp } from 'react-icons/ai';
import { LuClock, LuBookOpen } from 'react-icons/lu';
import RabbitMark from '../../components/RabbitMark';

export const metadata: Metadata = {
  title: 'Insights & Engineering Blog | BITnWIT',
  description:
    'Practical BITnWIT insights about AI, websites, product strategy, branding, and digital growth.',
  alternates: { canonical: '/blog' }
};

const WHATSAPP_URL = 'https://wa.me/918949728810?text=Hi%20BITnWIT!%20I%20was%20reading%20your%20blog%20and%20would%20like%20to%20discuss%20a%20topic.';

export default function BlogPage() {
  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8 2xl:px-12 lg:py-12 pb-28 sm:pb-20 transition-colors duration-200">
      <div className="mx-auto w-full max-w-7xl space-y-16 lg:space-y-24">

        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-10 lg:p-14 shadow-sm transition-colors duration-200 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-wider">Editorial &amp; Engineering Insights</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-navy dark:text-white leading-[1.08] max-w-4xl">
            Insights for smarter <span className="text-red">digital growth.</span>
          </h1>

          <p className="max-w-2xl text-base sm:text-lg text-slate-700 dark:text-cream/80 leading-relaxed">
            Practical strategies, architectural patterns, and honest perspectives on web engineering, AI workflow automation, branding systems, and conversion funnels for ambitious companies.
          </p>
        </section>

        {/* BLOG POSTS GRID */}
        <section className="grid gap-8 md:grid-cols-2">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] overflow-hidden flex flex-col justify-between group hover:border-navy dark:hover:border-cream/40 transition-all duration-200 shadow-sm"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy/5 dark:bg-white/5">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white/95 dark:bg-[#070b19]/95 text-navy dark:text-cream shadow-2xs backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-red">
                    <LuClock size={13} />
                    <span>{post.readTime}</span>
                  </div>

                  <h2 className="text-2xl font-bold text-navy dark:text-white group-hover:text-red transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-700 dark:text-cream/80 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-navy/10 dark:border-white/10">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-red hover:underline"
                  >
                    <span>Read Full Article</span>
                    <AiOutlineArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* BOTTOM NEWSLETTER / INQUIRY BANNER */}
        <section className="rounded-3xl border border-navy/20 dark:border-white/10 bg-navy dark:bg-[#070b19] text-white p-8 sm:p-14 text-center max-w-4xl mx-auto space-y-6 shadow-sm relative overflow-hidden">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-cream">
            <div className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-navy">
              <RabbitMark size={10} badge={false} className="text-navy" />
            </div>
            <span className="font-mono uppercase tracking-wider">Thought Leadership</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Have a project where this thinking could help?
          </h2>

          <p className="mx-auto max-w-xl text-sm sm:text-base text-cream/80 leading-relaxed">
            Discuss architecture, technology stack, and engineering roadmaps directly with our technical leadership.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 max-w-[280px] xs:max-w-xs sm:max-w-none mx-auto">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-red hover:bg-[#c80018] text-white px-7 py-3.5 text-sm sm:text-base font-semibold shadow-sm hover:shadow transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red"
            >
              <span>Talk to BITnWIT</span>
              <AiOutlineArrowRight size={14} />
            </Link>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 text-white px-7 py-3.5 text-sm sm:text-base font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <AiOutlineWhatsApp size={18} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </section>

      </div>
    </main>
  );
}
