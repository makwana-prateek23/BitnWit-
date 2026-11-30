import type { Metadata } from 'next';
import Image from 'next/image';
import { AiFillGithub, AiFillInstagram, AiFillLinkedin, AiOutlinePhone, AiOutlineWhatsApp } from 'react-icons/ai';
import WhatsAppContactForm from '../../components/WhatsAppContactForm';
import TalkToRabbitButton from '../../components/TalkToRabbitButton';
import { contactTeam as team } from '../../data/content';
import { LuSparkles, LuClock, LuGlobe, LuShieldCheck } from 'react-icons/lu';
import RabbitMark from '../../components/RabbitMark';

export const metadata: Metadata = {
  title: 'Contact BITnWIT | Start a Project',
  description:
    'Start a web, app, AI, design, or digital growth project with BITnWIT. Available across India and internationally.',
  alternates: { canonical: '/contact' }
};

const socials = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/sandeep-kumar-0766b7249', icon: AiFillLinkedin },
  { name: 'Instagram', href: 'https://www.instagram.com/bitnwit.in', icon: AiFillInstagram },
  { name: 'GitHub', href: 'https://github.com/Sandeep1-dev', icon: AiFillGithub }
];

const WHATSAPP_URL = 'https://wa.me/918949728810?text=Hi%20BITnWIT!%20I%20would%20like%20to%20discuss%20a%20project.';

export default function ContactPage() {
  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8 2xl:px-12 lg:py-12 pb-28 sm:pb-20 transition-colors duration-200">
      <div className="mx-auto w-full max-w-7xl space-y-16 lg:space-y-24">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-10 lg:p-14 shadow-sm transition-colors duration-200 grid lg:grid-cols-[1.15fr_.85fr] gap-10 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-wider">Contact BITnWIT</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-navy dark:text-white leading-[1.08]">
              Let’s start with an honest <br />
              <span className="text-red">conversation.</span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg text-slate-700 dark:text-cream/80 leading-relaxed">
              Based in India and operating Pan-India and internationally. Call our technical founders directly or submit your project brief below to receive an architectural estimate.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-red hover:bg-[#c80018] text-white px-7 py-3.5 text-sm sm:text-base font-semibold shadow-sm hover:shadow transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red"
              >
                <AiOutlineWhatsApp size={18} />
                <span>Chat on WhatsApp</span>
              </a>

              <TalkToRabbitButton className="w-full sm:w-auto">
                <span className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-navy/20 dark:border-white/20 bg-white dark:bg-white/[0.04] hover:bg-navy/5 dark:hover:bg-white/10 hover:border-navy dark:hover:border-cream text-navy dark:text-cream px-6 py-3.5 text-sm sm:text-base font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy">
                  <LuSparkles size={16} className="text-red" />
                  <span>Talk to Bitty AI</span>
                </span>
              </TalkToRabbitButton>
            </div>
          </div>

          {/* Bitty Mascot Assistant Card */}
          <div className="relative">
            <div className="rounded-2xl border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/40 dark:bg-white/[0.03] p-6 sm:p-8 text-center space-y-4 shadow-sm">
              <div className="relative mx-auto h-36 w-36 overflow-hidden rounded-2xl bg-white dark:bg-[#070b19] p-2 border border-navy/10 dark:border-white/10 shadow-2xs">
                <Image
                  src="/mascot-contact.jpg"
                  alt="Bitty AI Assistant ready to help"
                  width={240}
                  height={240}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] px-3 py-1 text-xs font-semibold text-navy dark:text-cream">
                <span className="w-1.5 h-1.5 rounded-full bg-red" />
                <span className="font-mono text-xs uppercase tracking-wider">Instant AI Guidance</span>
              </div>

              <h2 className="text-lg font-bold text-navy dark:text-white">Prefer a quick inquiry?</h2>
              <p className="text-xs text-slate-600 dark:text-cream/70 max-w-xs mx-auto leading-relaxed">
                Bitty can answer questions about budgets, timelines, and sprint scopes right now.
              </p>

              <div className="pt-1">
                <TalkToRabbitButton className="inline-flex">
                  <span className="inline-flex items-center gap-2 rounded-xl border border-navy/20 dark:border-white/20 bg-white dark:bg-[#070b19] hover:bg-navy/5 dark:hover:bg-white/10 text-navy dark:text-cream px-5 py-2.5 text-xs font-bold transition-colors">
                    <LuSparkles size={14} className="text-red" />
                    <span>Open Bitty Chat</span>
                  </span>
                </TalkToRabbitButton>
              </div>
            </div>
          </div>
        </section>

        {/* DIRECT LEADERSHIP CARDS */}
        <section className="space-y-6">
          <div className="max-w-xl space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
              <span className="w-1.5 h-1.5 rounded-full bg-red" />
              <span className="font-mono text-xs uppercase tracking-wider">Direct Contact</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy dark:text-white tracking-tight">
              Connect Directly With Technical Leadership
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {team.map((person) => (
              <div
                key={person.name}
                className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 flex items-center gap-5 shadow-sm hover:border-navy dark:hover:border-cream/40 transition-colors"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy text-white dark:bg-white dark:text-navy font-bold text-lg shadow-2xs">
                  {person.initials}
                </span>

                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-lg text-navy dark:text-white">{person.name}</h3>
                    <span className="text-[11px] font-semibold text-red bg-red/10 dark:bg-red/20 px-2 py-0.5 rounded">
                      {person.role}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-cream/70 truncate">
                    {person.specialties.join(' · ')}
                  </p>
                  <a
                    href={`tel:${person.phone.replace(/\s/g, '')}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-navy dark:text-cream hover:text-red transition-colors pt-1"
                  >
                    <AiOutlinePhone size={14} className="text-red" />
                    <span>{person.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* MAIN CONTACT FORM & ASIDE LAYOUT */}
        <div className="grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
          <aside className="space-y-6">
            <div className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-7 space-y-4 shadow-sm">
              <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3 py-0.5 text-xs font-semibold text-navy dark:text-cream">
                <LuClock size={12} className="text-red" />
                <span>Operating Rhythm</span>
              </div>
              <h3 className="text-xl font-bold text-navy dark:text-white">
                India · Remote-First Studio
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-cream/70 leading-relaxed">
                Serving clients across India and international time zones through structured remote collaboration.
              </p>
              <div className="p-4 rounded-xl border border-navy/10 dark:border-white/10 bg-[#FCEBE5]/30 dark:bg-white/[0.03] text-xs space-y-1 font-semibold text-navy dark:text-white">
                <p>Monday to Saturday</p>
                <p className="text-slate-500 dark:text-cream/60">9:00 AM to 7:00 PM IST (Global overlap by appointment)</p>
              </div>
            </div>

            <div className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-7 space-y-4 shadow-sm">
              <h3 className="font-bold text-base text-navy dark:text-white">Connect Socially</h3>
              <div className="flex gap-3">
                {socials.map(({ name, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={name}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-navy/15 dark:border-white/10 bg-navy/5 dark:bg-white/5 text-lg text-navy dark:text-cream hover:bg-navy hover:text-white dark:hover:bg-white dark:hover:text-navy transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </aside>

          {/* Contact Form Card */}
          <div className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-10 space-y-6 shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-navy/10 dark:border-white/10 pb-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-navy dark:text-white">Submit Project Brief</h2>
                <p className="text-xs text-slate-500 dark:text-cream/60 mt-1">Guaranteed response and scope estimation within 24 hours</p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Free Discovery Call Included</span>
              </span>
            </div>

            <WhatsAppContactForm />
          </div>
        </div>

      </div>
    </main>
  );
}
