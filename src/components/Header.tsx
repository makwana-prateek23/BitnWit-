'use client';

import { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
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
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Track window scroll state for backdrop styling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile navigation on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Keyboard navigation & body scroll lock when mobile menu is open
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

  // Prevent Header from rendering inside administrative console
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const handleOpenChat = () => {
    window.dispatchEvent(new CustomEvent('open-white-rabbit-chat'));
  };

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 lg:px-8 transition-colors duration-200">
      <div
        className={`mx-auto flex w-full max-w-[1520px] items-center justify-between rounded-2xl px-5 py-3 transition-all duration-200 border ${
          scrolled
            ? 'bg-white/90 dark:bg-[#070b19]/90 backdrop-blur-md border-navy/15 dark:border-cream/15 shadow-sm'
            : 'bg-white dark:bg-[#070b19] border-navy/10 dark:border-cream/10 shadow-xs'
        }`}
      >
        {/* Brand Logo */}
        <Logo />

        {/* Desktop Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-1 lg:gap-1.5"
          aria-label="Main Navigation"
        >
          {links.map((link) => {
            const isActive =
              pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-navy dark:focus-visible:outline-red ${
                  isActive
                    ? 'text-navy dark:text-white font-bold bg-navy/5 dark:bg-cream/10'
                    : 'text-slate-600 dark:text-cream/70 hover:text-navy dark:hover:text-white hover:bg-navy/5 dark:hover:bg-cream/5'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute bottom-1 left-3.5 right-3.5 h-0.5 rounded-full bg-red"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Utilities: Theme Toggle & Primary Action */}
        <div className="hidden md:flex items-center gap-3">
          <NeuThemeToggle />

          <button
            type="button"
            onClick={handleOpenChat}
            className="inline-flex items-center gap-2 rounded-lg bg-[#E5001C] hover:bg-[#c70018] active:bg-[#b30016] text-white px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            aria-label="Talk to White Rabbit AI Assistant"
          >
            <RabbitMark size={16} />
            <span className="hidden xl:inline">Talk to White Rabbit</span>
            <span className="xl:hidden">White Rabbit</span>
          </button>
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
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-navy/15 dark:border-cream/15 bg-white dark:bg-[#070b19] text-navy dark:text-cream transition-colors active:bg-navy/5 focus-visible:outline-2 focus-visible:outline-navy"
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
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-ink/50 backdrop-blur-xs md:hidden"
              aria-hidden="true"
            />

            {/* Sliding Mobile Sheet */}
            <motion.div
              ref={menuRef}
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative z-50 mt-2 overflow-hidden rounded-2xl border border-navy/15 dark:border-cream/15 bg-white dark:bg-[#070b19] p-5 shadow-xl md:hidden"
            >
              <div className="flex flex-col gap-1.5">
                {links.map((link) => {
                  const isActive =
                    pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`flex min-h-[48px] items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-navy/10 text-navy dark:bg-cream/10 dark:text-white font-bold'
                          : 'text-slate-700 dark:text-cream/80 hover:bg-navy/5 dark:hover:bg-cream/5'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span className="h-2 w-2 rounded-full bg-red" />}
                    </Link>
                  );
                })}

                {/* Mobile Drawer Actions */}
                <div className="mt-4 pt-4 border-t border-navy/10 dark:border-cream/10 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      handleOpenChat();
                    }}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#E5001C] hover:bg-[#c70018] text-white text-sm font-semibold transition-colors shadow-sm"
                  >
                    <RabbitMark size={18} />
                    <span>Talk to White Rabbit AI</span>
                  </button>

                  <a
                    href="https://wa.me/918949728810?text=Hi%20BITnWit!%20I%20would%20like%20to%20discuss%20a%20project."
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-navy/20 dark:border-cream/20 bg-white dark:bg-[#010313] text-navy dark:text-cream text-sm font-semibold transition-colors hover:bg-navy/5"
                  >
                    <AiOutlineWhatsApp size={18} />
                    <span>Direct WhatsApp Chat</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
