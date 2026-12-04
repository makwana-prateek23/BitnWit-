import type { Metadata } from 'next';
import { posts } from '../../data/content';
import { AiOutlineWhatsApp } from 'react-icons/ai';
import Reveal from '../../components/Reveal';
import {
  AnimatedRays,
  PerspectiveGrid,
  AnimatedButton,
  StaggerText,
  FlipText,
  AsciiGlitchRipple,
  ImageRevealList,
  type RevealListItem
} from '../../components/vengeance';

export const metadata: Metadata = {
  title: 'Insights & Engineering Blog | BITnWIT',
  description:
    'Practical BITnWIT insights about AI, websites, product strategy, branding, and digital growth.',
  alternates: { canonical: '/blog' }
};

const WHATSAPP_URL =
  'https://wa.me/918949728810?text=Hi%20BITnWIT!%20I%20was%20reading%20your%20blog%20and%20would%20like%20to%20discuss%20a%20topic.';

export default function BlogPage() {
  const blogItems: RevealListItem[] = posts.map((p, idx) => ({
    id: p.slug,
    index: `0${idx + 1}`,
    category: p.category,
    title: p.title,
    summary: p.excerpt,
    meta: `${p.date} · ${p.readTime}`,
    image: p.image,
    imageAlt: p.imageAlt,
    href: `/blog/${p.slug}`
  }));

  return (
    <main className="min-h-screen overflow-x-clip transition-colors duration-200">
      <AnimatedRays className="border-b border-[#14213D]/14 dark:border-white/12">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 pt-12 sm:pt-16 lg:pt-20 pb-16 space-y-6">
          <div className="inline-flex items-center gap-2.5 text-xs font-mono font-bold tracking-wider text-[#14213D] dark:text-[#F4EEE1]">
            <span className="h-2 w-2 rounded-full bg-[#D7263D]" />
            <AsciiGlitchRipple text="EDITORIAL & ENGINEERING INSIGHTS" />
          </div>

          <h1 className="font-display hero-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[#14213D] dark:text-white leading-[1.06] max-w-4xl">
            <StaggerText
              text="Insights for smarter digital growth."
              highlightWords={['digital', 'growth.']}
            />
          </h1>

          <p className="max-w-2xl text-base sm:text-xl text-slate-700 dark:text-[#F4EEE1]/80 leading-relaxed">
            Practical strategies, architectural patterns, and honest perspectives on web engineering, AI automation, and branding systems.
          </p>
        </div>
      </AnimatedRays>

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
        <Reveal as="section" className="space-y-8">
          <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
            <span className="h-[2px] w-6 bg-[#D7263D]" />
            <span>01 / Articles</span>
          </div>

          <ImageRevealList items={blogItems} />
        </Reveal>
      </div>

      <PerspectiveGrid className="bg-[#0B0B0C] dark:bg-[#14213D]/35 text-white border-y border-white/12 py-20 text-center">
        <div className="mx-auto max-w-3xl px-4 space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
            <FlipText>Want to apply these ideas?</FlipText>
          </h2>
          <div className="pt-2">
            <AnimatedButton href={WHATSAPP_URL} external>
              <AiOutlineWhatsApp size={18} />
              <span>Discuss With Engineering</span>
            </AnimatedButton>
          </div>
        </div>
      </PerspectiveGrid>
    </main>
  );
}
