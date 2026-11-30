'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  AiFillGithub,
  AiFillInstagram,
  AiFillLinkedin,
  AiOutlineWhatsApp,
  AiOutlineArrowRight
} from 'react-icons/ai';
import { LuArrowUp, LuCopy, LuCheck, LuSparkles } from 'react-icons/lu';
import TalkToRabbitButton from './TalkToRabbitButton';

const engineeringServices = [
  { label: 'Web Development', href: '/services/web-development' },
  { label: 'Mobile App Development', href: '/services/app-development' },
  { label: 'AI Integration & Automation', href: '/services/ai-integration' },
  { label: 'Custom Engineering & APIs', href: '/services/custom-code' }
];

const growthServices = [
  { label: 'Digital Marketing & Growth', href: '/services/digital-marketing' },
  { label: 'UI/UX & Product Design', href: '/services/ui-ux-design' },
  { label: 'SEO & Growth Analytics', href: '/services/seo-analytics' },
  { label: 'Branding & Strategy', href: '/services/branding-strategy' }
];

const companyLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Selected Work & Case Studies', href: '/work' },
  { label: 'Clients & Collaborations', href: '/clients' },
  { label: 'Insights & Blog', href: '/blog' },
  { label: 'Contact & Sprints', href: '/contact' }
];

const socials = [
  { icon: AiFillInstagram, href: 'https://www.instagram.com/bitnwit.in', label: 'Instagram' },
  { icon: AiFillLinkedin, href: 'https://www.linkedin.com/in/sandeep-kumar-0766b7249', label: 'LinkedIn' },
  { icon: AiFillGithub, href: 'https://github.com/Sandeep1-dev', label: 'GitHub' }
];

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const pathname = usePathname();

  // Hide footer on administrative console routes
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('Sanbook1.0.0.0@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="relative mt-24 overflow-hidden bg-[#010313] text-[#FCEBE5] border-t border-white/10 transition-colors duration-200">
      <div className="relative mx-auto w-full max-w-[1520px] px-6 pb-12 pt-16 sm:px-8 lg:px-12">
        {/* Main 4-Column Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          
          {/* Brand & Studio Mission Column (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <Link href="/" className="inline-flex rounded-xl bg-white/95 px-3 py-2 shadow-xs transition hover:bg-white" aria-label="BITnWIT Home">
                <Image
                  src="/bitnwit-logo-transparent.png"
                  alt="BITnWIT"
                  width={240}
                  height={102}
                  priority
                  unoptimized
                  className="h-8 w-auto object-contain"
                />
              </Link>

              <p className="text-xs font-bold uppercase tracking-widest text-white">
                Innovate <span className="text-white/60">• Build</span>{' '}
                <span className="text-red">• Solve</span>
              </p>

              <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-slate-400">
                A modern digital engineering and technology studio. We design, code, and scale high-performance web applications, cross-platform mobile products, and practical AI systems.
              </p>

              {/* Direct Studio Connect Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href="https://wa.me/918949728810?text=Hi%20BITnWIT!%20I%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-400"
                >
                  <AiOutlineWhatsApp size={16} className="text-emerald-400" />
                  <span>WhatsApp Studio</span>
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-white/25 hover:bg-white/10"
                >
                  {copied ? (
                    <>
                      <LuCheck size={14} className="text-emerald-400" />
                      <span className="text-emerald-300">Copied!</span>
                    </>
                  ) : (
                    <>
                      <LuCopy size={14} className="text-slate-400" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Engineering & AI (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Engineering &amp; AI
            </h3>
            <ul className="space-y-2.5">
              {engineeringServices.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 text-xs text-slate-300 transition-colors hover:text-white hover:underline"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Design & Growth (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Design &amp; Growth
            </h3>
            <ul className="space-y-2.5">
              {growthServices.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 text-xs text-slate-300 transition-colors hover:text-white hover:underline"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company & Assistant (2 cols) */}
          <div className="lg:col-span-2 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Company
              </h3>
              <ul className="space-y-2.5">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-1 text-xs text-slate-300 transition-colors hover:text-white hover:underline"
                    >
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* AI Assistant Quick Trigger */}
            <div className="pt-4 border-t border-white/10">
              <TalkToRabbitButton className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 transition-colors hover:text-white">
                <LuSparkles size={13} className="text-red" />
                <span>Talk to White Rabbit</span>
              </TalkToRabbitButton>
            </div>
          </div>
        </div>

        {/* Bottom Meta Bar with clearance for White Rabbit floating trigger */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 pb-16 lg:pb-4 text-xs text-slate-400 sm:flex-row">
          <div className="flex flex-col sm:flex-row items-center gap-2.5 text-center sm:text-left">
            <p>© {new Date().getFullYear()} BITnWIT Technologies Pvt. Ltd. All rights reserved.</p>
            <span className="hidden sm:inline text-white/20">•</span>
            <p className="text-slate-500 font-medium">INNOVATE • BUILD • SOLVE</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 sm:mr-44">
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Pan-India &amp; Global Remote
            </span>

            {/* Back to Top */}
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white"
            >
              <span>Back to top</span>
              <LuArrowUp size={12} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
