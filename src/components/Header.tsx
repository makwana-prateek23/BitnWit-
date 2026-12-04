'use client';

import { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import Logo from './Logo';
import RabbitMark from './RabbitMark';
import NeuThemeToggle from './ui/NeuThemeToggle';
import { AiOutlineWhatsApp } from 'react-icons/ai';

const links = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Clients', href: '/clients' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [spotX, setSpotX] = useState<number | null>(null);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const navTrackRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const handleOpenChat = () => {
    window.dispatchEvent(new CustomEvent('open-white-rabbit-chat'));
  };

  const handleNavMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!navTrackRef.current || prefersReducedMotion) return;
    const rect = navTrackRef.current.getBoundingClientRect();
    setSpotX(e.clientX - rect.left);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 border-b ${
        scrolled
          ? 'bg-[#F4EEE1]/90 dark:bg-[#0B0B0C]/90 backdrop-blur-md border-[#14213D]/15 dark:border-white/12'
          : 'bg-[#F4EEE1]/70 dark:bg-[#0B0B0C]/70 backdrop-blur-sm border-[#14213D]/10 dark:border-white/10'
      }`}
    >
      <div className="relative z-50 mx-auto flex w-full max-w-[1600px] items-center justify-between px-4 sm:px-8 lg:px-12 py-3.5">
        {/* Brand Logo */}
        <Logo />

        {/* Vengeance UI — SpotlightNavbar Track */}
        <nav
          ref={navTrackRef}
          onMouseMove={handleNavMouseMove}
          onMouseLeave={() => setSpotX(null)}
          aria-label="Main Navigation"
          className="relative hidden md:flex items-center gap-1 rounded-full border border-[#14213D]/15 dark:border-white/15 bg-white/75 dark:bg-white/[0.04] px-2 py-1.5 backdrop-blur-md overflow-hidden"
        >
          {/* Pointer-following Spotlight Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              opacity: spotX !== null ? 1 : 0,
              background:
                spotX !== null
                  ? `radial-gradient(120px circle at ${spotX}px 50%, rgba(215, 38, 61, 0.14), transparent 75%)`
                  : undefined
            }}
          />

          {links.map((link) => {
            const isActive =
              pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative z-10 px-4 py-1.5 text-xs font-semibold rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7263D] ${
                  isActive
                    ? 'text-white dark:text-[#0B0B0C]'
                    : 'text-[#14213D]/80 dark:text-[#F4EEE1]/75 hover:text-[#14213D] dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="spotlight-nav-active"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 380, damping: 30 }
                    }
                    className="absolute inset-0 -z-10 rounded-full bg-[#14213D] dark:bg-[#F4EEE1]"
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Utilities: Theme Toggle & Animated Assistant Action */}
        <div className="hidden md:flex items-center gap-3">
          <NeuThemeToggle />

          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            onClick={handleOpenChat}
            className="group relative inline-flex min-h-[40px] items-center gap-2 overflow-hidden rounded-full bg-[#D7263D] hover:bg-[#b81d32] text-white px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7263D] focus-visible:ring-offset-2"
            aria-label="Talk to White Rabbit AI Assistant"
          >
            <RabbitMark size={16} />
            <span className="hidden xl:inline">Talk to White Rabbit</span>
            <span className="xl:hidden">White Rabbit</span>
          </motion.button>
        </div>

        {/* Mobile Header Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <NeuThemeToggle />

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#14213D]/20 dark:border-white/20 bg-white/80 dark:bg-white/5 text-[#14213D] dark:text-[#F4EEE1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7263D]"
          >
            <div className="relative h-4 w-4">
              <span
                className={`absolute left-0 top-0.5 h-0.5 w-4 rounded-full bg-current transition-transform duration-200 ${
                  open ? 'top-1.5 rotate-45' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-4 rounded-full bg-current transition-opacity duration-200 ${
                  open ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 top-2.5 h-0.5 w-4 rounded-full bg-current transition-transform duration-200 ${
                  open ? 'top-1.5 -rotate-45' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-[#0B0B0C]/60 backdrop-blur-xs md:hidden"
              aria-hidden="true"
            />

            <motion.div
              ref={menuRef}
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative z-50 border-t border-[#14213D]/15 dark:border-white/15 bg-[#F4EEE1] dark:bg-[#0B0B0C] px-5 py-6 shadow-xl md:hidden"
            >
              <div className="flex flex-col divide-y divide-[#14213D]/10 dark:divide-white/10">
                {links.map((link) => {
                  const isActive =
                    pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`flex min-h-[48px] items-center justify-between py-3 text-base font-bold transition-colors ${
                        isActive
                          ? 'text-[#D7263D]'
                          : 'text-[#14213D] dark:text-[#F4EEE1]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span className="h-2 w-2 rounded-full bg-[#D7263D]" />}
                    </Link>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    handleOpenChat();
                  }}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#D7263D] hover:bg-[#b81d32] text-white text-sm font-semibold transition-colors"
                >
                  <RabbitMark size={18} />
                  <span>Talk to White Rabbit AI</span>
                </button>

                <a
                  href="https://wa.me/918949728810?text=Hi%20BITnWit!%20I%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#14213D]/25 dark:border-white/25 text-[#14213D] dark:text-[#F4EEE1] text-sm font-semibold transition-colors hover:border-[#D7263D]"
                >
                  <AiOutlineWhatsApp size={18} />
                  <span>Direct WhatsApp Chat</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
