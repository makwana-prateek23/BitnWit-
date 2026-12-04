'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  AiFillGithub,
  AiFillInstagram,
  AiFillLinkedin,
  AiOutlineWhatsApp
} from 'react-icons/ai';
import { LuArrowUp, LuCopy, LuCheck, LuSparkles } from 'react-icons/lu';
import TalkToRabbitButton from './TalkToRabbitButton';
import { LineHoverLink } from './vengeance/LineHoverLink';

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

/**
 * Vengeance UI — AnimatedFooter
 * Full-bleed dark editorial footer with cursor-lit oversized display wordmark and LineHoverLink nav.
 */
export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [wordSpot, setWordSpot] = useState({ x: 50, y: 50, active: false });
  const wordRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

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

  const handleWordMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!wordRef.current) return;
    const rect = wordRef.current.getBoundingClientRect();
    setWordSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true
    });
  };

  return (
    <footer className="relative mt-24 overflow-hidden bg-[#0B0B0C] text-[#F4EEE1] border-t border-white/12 transition-colors duration-200">
      <div className="relative mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 pb-10 pt-16 sm:pt-20">
        {/* Main 4-Column Editorial Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand & Studio Mission Column (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <Link
                href="/"
                className="inline-flex rounded-xl bg-white/95 px-3 py-2 transition hover:bg-white"
                aria-label="BITnWIT Home"
              >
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

              <p className="font-mono text-xs font-bold uppercase tracking-widest text-white">
                Innovate <span className="text-white/50">/</span> Build{' '}
                <span className="text-[#D7263D]">/ Solve</span>
              </p>

              <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-[#F4EEE1]/70">
                A modern software engineering and digital technology studio. Websites, mobile apps, and practical AI built directly by senior engineers.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://wa.me/918949728810?text=Hi%20BITnWIT!%20I%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-[#F4EEE1] transition-colors hover:border-[#D7263D] hover:bg-[#D7263D] hover:text-white"
                >
                  <AiOutlineWhatsApp size={15} />
                  <span>WhatsApp Studio</span>
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-[#F4EEE1] transition-colors hover:border-white/35"
                >
                  {copied ? (
                    <>
                      <LuCheck size={14} className="text-[#D7263D]" />
                      <span>Copied Email!</span>
                    </>
                  ) : (
                    <>
                      <LuCopy size={14} className="text-white/60" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F4EEE1]/70 transition-colors hover:border-[#D7263D] hover:text-[#D7263D]"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Engineering & AI (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-white/50">
              Engineering &amp; AI
            </h3>
            <ul className="space-y-3">
              {engineeringServices.map((link) => (
                <li key={link.href}>
                  <LineHoverLink
                    href={link.href}
                    className="text-sm font-medium text-[#F4EEE1]/85 dark:text-[#F4EEE1]/85"
                  >
                    {link.label}
                  </LineHoverLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Design & Growth (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-white/50">
              Design &amp; Growth
            </h3>
            <ul className="space-y-3">
              {growthServices.map((link) => (
                <li key={link.href}>
                  <LineHoverLink
                    href={link.href}
                    className="text-sm font-medium text-[#F4EEE1]/85 dark:text-[#F4EEE1]/85"
                  >
                    {link.label}
                  </LineHoverLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company & Assistant (2 cols) */}
          <div className="lg:col-span-2 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-white/50">
                Company
              </h3>
              <ul className="space-y-3">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <LineHoverLink
                      href={link.href}
                      className="text-sm font-medium text-[#F4EEE1]/85 dark:text-[#F4EEE1]/85"
                    >
                      {link.label}
                    </LineHoverLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10">
              <TalkToRabbitButton className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4EEE1] transition-colors hover:text-[#D7263D]">
                <LuSparkles size={14} className="text-[#D7263D]" />
                <span>Talk to White Rabbit</span>
              </TalkToRabbitButton>
            </div>
          </div>
        </div>

        {/* Vengeance UI Animated Cursor-Lit Oversized Wordmark */}
        <div
          ref={wordRef}
          onMouseMove={handleWordMove}
          onMouseLeave={() => setWordSpot((s) => ({ ...s, active: false }))}
          className="relative mt-14 select-none overflow-hidden border-t border-white/10 pt-8"
          aria-hidden="true"
        >
          <p
            className="font-display text-[15vw] sm:text-[13vw] lg:text-[11vw] font-extrabold leading-[0.86] tracking-[-0.04em] text-transparent bg-clip-text transition-opacity duration-300 text-center"
            style={{
              backgroundImage: wordSpot.active
                ? `radial-gradient(280px circle at ${wordSpot.x}% ${wordSpot.y}%, #D7263D 0%, rgba(244,238,225,0.22) 45%, rgba(255,255,255,0.06) 80%)`
                : 'linear-gradient(180deg, rgba(244,238,225,0.14) 0%, rgba(244,238,225,0.03) 100%)'
            }}
          >
            BITnWIT
          </p>
        </div>

        {/* Bottom Meta Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 pb-16 lg:pb-2 text-xs text-white/55 sm:flex-row">
          <div className="flex flex-col sm:flex-row items-center gap-2.5 text-center sm:text-left">
            <p className="text-white/60">© {new Date().getFullYear()} BITnWIT Technologies Pvt. Ltd. All rights reserved.</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 sm:mr-44">
            <span className="inline-flex items-center gap-2 text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D7263D]" />
              Pan-India &amp; Global Remote
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1 text-xs font-medium text-[#F4EEE1] transition-colors hover:border-[#D7263D] hover:text-[#D7263D]"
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
