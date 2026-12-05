import type { Metadata } from 'next';
import Image from 'next/image';
import { AiFillGithub, AiFillInstagram, AiFillLinkedin, AiOutlineMail, AiOutlinePhone, AiOutlineWhatsApp } from 'react-icons/ai';
import WhatsAppContactForm from '../../components/WhatsAppContactForm';
import TalkToRabbitButton from '../../components/TalkToRabbitButton';
import JsonLd from '../../components/JsonLd';
import { contactTeam as team } from '../../data/content';
import { LuSparkles, LuGlobe } from 'react-icons/lu';
import {
  AnimatedRays,
  AnimatedButton,
  CornerButton,
  StaggerText,
  AsciiGlitchRipple
} from '../../components/vengeance';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bitnwit.com';

export const metadata: Metadata = {
  title: 'Contact BITnWit | Discuss Your Website, App or Marketing Project',
  description:
    'Let’s talk about your next project. Contact BITnWit Technologies Pvt. Ltd. via WhatsApp, email, phone, or our project enquiry form.',
  keywords: [
    'contact BITnWit',
    'hire website developer India',
    'app development enquiry India',
    'BITnWit contact number'
  ],
  alternates: { canonical: '/contact' }
};

const socials = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/sandeep-kumar-0766b7249', icon: AiFillLinkedin },
  { name: 'Instagram', href: 'https://www.instagram.com/bitnwit.in', icon: AiFillInstagram },
  { name: 'GitHub', href: 'https://github.com/Sandeep1-dev', icon: AiFillGithub }
];

const WHATSAPP_URL =
  'https://wa.me/918949728810?text=Hi%20BITnWit!%20I%20would%20like%20to%20talk%20about%20a%20project.';

export default function ContactPage() {
  const contactSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Contact Us', item: `${siteUrl}/contact` }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact BITnWit Technologies Pvt. Ltd.',
      url: `${siteUrl}/contact`,
      mainEntity: { '@id': `${siteUrl}/#organization` }
    }
  ];

  return (
    <main className="min-h-screen overflow-x-clip transition-colors duration-200">
      <JsonLd data={contactSchema} />

      <AnimatedRays className="border-b border-[#14213D]/14 dark:border-white/12">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 pt-12 sm:pt-16 lg:pt-20 pb-16">
          <div className="grid lg:grid-cols-[1.15fr_.85fr] gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono font-bold tracking-wider text-[#14213D] dark:text-[#F4EEE1]">
                <span className="h-2 w-2 rounded-full bg-[#D7263D]" />
                <AsciiGlitchRipple text="CONTACT BITnWIT" />
              </div>

              <h1 className="font-display hero-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[#14213D] dark:text-white leading-[1.06]">
                <StaggerText
                  text="Let’s talk about your next project."
                  highlightWords={['next', 'project.']}
                />
              </h1>

              <p className="max-w-xl text-base sm:text-xl text-slate-700 dark:text-[#F4EEE1]/80 leading-relaxed">
                Tell us what your business wants to build or improve. Reach out on WhatsApp, send an email, call our team directly, or use the project form below.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <AnimatedButton href={WHATSAPP_URL} external>
                  <AiOutlineWhatsApp size={18} />
                  <span>Chat on WhatsApp</span>
                </AnimatedButton>

                <TalkToRabbitButton>
                  <CornerButton>
                    <LuSparkles size={14} className="text-[#D7263D]" />
                    <span>Ask Bitty First</span>
                  </CornerButton>
                </TalkToRabbitButton>
              </div>
            </div>

            <div className="flex flex-col items-center text-center space-y-4">
              <div className="relative h-40 w-40 overflow-hidden rounded-full border border-[#14213D]/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] p-2">
                <Image
                  src="/mascot-contact.jpg"
                  alt="Bitty the BITnWit mascot ready to help with project enquiries"
                  width={240}
                  height={240}
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#D7263D] font-bold">
                Simple &amp; Direct Support
              </p>
            </div>
          </div>
        </div>
      </AnimatedRays>

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 py-16 lg:py-24 space-y-20">
        {/* DIRECT CONTACTS */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
            <span className="h-[2px] w-6 bg-[#D7263D]" />
            <span>01 / Direct Contacts</span>
          </div>

          <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#14213D]/15 dark:divide-white/15 border-y border-[#14213D]/15 dark:border-white/15">
            {team.map((person, idx) => (
              <div
                key={person.name}
                className={`py-6 sm:py-8 flex items-center justify-between gap-4 ${
                  idx === 0 ? 'md:pr-8' : 'md:pl-8'
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#14213D] text-white dark:bg-[#F4EEE1] dark:text-[#0B0B0C] font-mono font-bold text-sm">
                    {person.initials}
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-bold text-lg text-[#14213D] dark:text-white">{person.name}</h2>
                    <p className="font-mono text-xs text-[#D7263D] uppercase">{person.role}</p>
                    <p className="text-xs text-slate-600 dark:text-[#F4EEE1]/65 truncate">
                      {person.specialties.join(' · ')}
                    </p>
                  </div>
                </div>

                <a
                  href={`tel:${person.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-bold text-[#14213D] dark:text-[#F4EEE1] hover:text-[#D7263D] transition-colors shrink-0"
                >
                  <AiOutlinePhone size={15} className="text-[#D7263D]" />
                  <span>{person.phone}</span>
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* FORM & INFO */}
        <section className="grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:divide-x divide-[#14213D]/15 dark:divide-white/15">
          <aside className="space-y-8 lg:pr-10">
            <div className="space-y-3 border-b border-[#14213D]/12 dark:border-white/12 pb-6">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#D7263D]">
                <LuGlobe size={13} />
                <span>How We Work</span>
              </div>
              <h2 className="text-2xl font-extrabold text-[#14213D] dark:text-white">
                India &amp; Remote Worldwide
              </h2>
              <p className="text-sm text-slate-700 dark:text-[#F4EEE1]/75 leading-relaxed">
                BITnWit Technologies Pvt. Ltd. works with businesses across India as well as international teams.
              </p>
              <a
                href="mailto:Sanbook1.0.0.0@gmail.com"
                className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-[#14213D] dark:text-[#F4EEE1] hover:text-[#D7263D] transition-colors"
              >
                <AiOutlineMail size={16} className="text-[#D7263D]" />
                <span>Sanbook1.0.0.0@gmail.com</span>
              </a>
            </div>

            <div className="space-y-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#F4EEE1]/60">
                Follow BITnWit
              </h3>
              <div className="flex gap-3">
                {socials.map(({ name, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={name}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#14213D]/20 dark:border-white/20 text-lg text-[#14213D] dark:text-[#F4EEE1] hover:border-[#D7263D] hover:bg-[#D7263D] hover:text-white transition-all duration-200"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </aside>

          <div className="lg:pl-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#14213D]/15 dark:border-white/15 pb-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#14213D] dark:text-white">
                  Send a Project Enquiry
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-[#F4EEE1]/70 mt-1">
                  Fill in the details below and we will follow up to discuss your idea.
                </p>
              </div>
            </div>

            <WhatsAppContactForm />
          </div>
        </section>
      </div>
    </main>
  );
}
