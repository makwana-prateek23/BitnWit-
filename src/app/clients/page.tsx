import Link from 'next/link';
import type { Metadata } from 'next';
import { collaborationProfiles } from '../../data/content';
import { LuGlobe, LuUsers, LuSparkles, LuCheck } from 'react-icons/lu';
import { AiOutlineWhatsApp, AiOutlineArrowRight } from 'react-icons/ai';
import RabbitMark from '../../components/RabbitMark';

export const metadata: Metadata = {
  title: 'Our Clients & Collaborations | BITnWIT',
  description:
    'See who BITnWIT supports and how we collaborate with founders, service teams, growing businesses, and global organizations.',
  alternates: { canonical: '/clients' }
};

const WHATSAPP_URL = 'https://wa.me/918949728810?text=Hi%20BITnWIT!%20I%20would%20like%20to%20discuss%20a%20collaboration.';

export default function ClientsPage() {
  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8 2xl:px-12 lg:py-12 pb-28 sm:pb-20 transition-colors duration-200">
      <div className="mx-auto w-full max-w-7xl space-y-16 lg:space-y-24">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-10 lg:p-14 shadow-sm transition-colors duration-200 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-wider">Client Collaborations</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-navy dark:text-white leading-[1.08] max-w-4xl">
            Built around the people and teams we <span className="text-red">work with.</span>
          </h1>

          <p className="max-w-2xl text-base sm:text-lg text-slate-700 dark:text-cream/80 leading-relaxed">
            We support venture founders, service businesses, growing brands, and global engineering teams with focused sprint execution. Direct senior engineering, transparent delivery, and zero agency overhead.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2 max-w-[280px] xs:max-w-xs sm:max-w-none">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-red hover:bg-[#c80018] text-white px-7 py-3.5 text-sm sm:text-base font-semibold shadow-sm hover:shadow transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red"
            >
              <span>Start a Collaboration</span>
              <AiOutlineArrowRight size={14} />
            </Link>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy/20 dark:border-white/20 bg-white dark:bg-white/[0.04] hover:bg-navy/5 dark:hover:bg-white/10 hover:border-navy dark:hover:border-cream text-navy dark:text-cream px-6 py-3.5 text-sm sm:text-base font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
            >
              <AiOutlineWhatsApp size={18} className="text-emerald-500" />
              <span>Discuss on WhatsApp</span>
            </a>
          </div>
        </section>

        {/* COLLABORATION CATEGORIES */}
        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {collaborationProfiles.map((client) => (
            <div
              key={client.initials}
              className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-7 flex flex-col justify-between h-full space-y-6 shadow-sm hover:border-navy dark:hover:border-cream/40 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-white dark:bg-white dark:text-navy text-base font-bold shadow-2xs">
                    {client.initials}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-[#FCEBE5]/60 dark:bg-white/[0.04] text-navy dark:text-cream border border-navy/10 dark:border-white/10">
                    {client.type}
                  </span>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-navy dark:text-white">
                    {client.name}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-cream/80">
                    {client.work}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-navy/10 dark:border-white/10 text-xs font-semibold text-navy dark:text-cream flex items-center gap-2">
                <LuCheck size={14} className="text-red shrink-0" />
                <span>Dedicated Sprint Pods</span>
              </div>
            </div>
          ))}
        </section>

        {/* PAN-INDIA & WORLDWIDE DELIVERY */}
        <section className="rounded-3xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-10 lg:p-14 space-y-8 shadow-sm">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
                <span className="w-1.5 h-1.5 rounded-full bg-red" />
                <span className="font-mono text-xs uppercase tracking-wider">Where We Collaborate</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy dark:text-white tracking-tight">
                Across India and around the globe.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-cream/80">
                Remote-first delivery gives every client a predictable operating rhythm, with daily progress check-ins, documented PRs, and overlap hours across Indian Standard Time (IST), GMT, and US time zones.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-navy/10 dark:border-white/10 bg-[#FCEBE5]/40 dark:bg-white/[0.03] p-6 sm:p-8 space-y-2 text-center">
                <p className="text-2xl sm:text-3xl font-extrabold text-navy dark:text-white">Pan-India</p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-cream/70">Startups &amp; enterprises nationwide</p>
              </div>

              <div className="rounded-2xl border border-navy/10 dark:border-white/10 bg-[#FCEBE5]/40 dark:bg-white/[0.03] p-6 sm:p-8 space-y-2 text-center">
                <p className="text-2xl sm:text-3xl font-extrabold text-red">Worldwide</p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-cream/70">International async-ready delivery</p>
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM CALL TO ACTION */}
        <section className="rounded-3xl border border-navy/20 dark:border-white/10 bg-navy dark:bg-[#070b19] text-white p-8 sm:p-14 text-center max-w-4xl mx-auto space-y-6 shadow-sm relative overflow-hidden">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-cream">
            <div className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-navy">
              <RabbitMark size={10} badge={false} className="text-navy" />
            </div>
            <span className="font-mono uppercase tracking-wider">Next Steps</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Ready to explore a sprint together?
          </h2>

          <p className="mx-auto max-w-xl text-sm sm:text-base text-cream/80 leading-relaxed">
            Tell us what business goals you are trying to achieve and we will help you map the most practical and efficient technical roadmap.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 max-w-[280px] xs:max-w-xs sm:max-w-none mx-auto">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-red hover:bg-[#c80018] text-white px-7 py-3.5 text-sm sm:text-base font-semibold shadow-sm hover:shadow transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red"
            >
              <span>Start a Conversation</span>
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

          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-medium text-cream/70">
            <span>✓ Fixed Sprint Pricing</span>
            <span>✓ 100% Code Ownership</span>
            <span>✓ Direct Technical Leadership</span>
          </div>
        </section>

      </div>
    </main>
  );
}
