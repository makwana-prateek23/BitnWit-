'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import {
  FiGrid,
  FiInbox,
  FiLayers,
  FiBriefcase,
  FiFileText,
  FiMessageSquare,
  FiImage,
  FiUsers,
  FiSettings,
  FiSearch,
  FiBarChart2,
  FiUser,
  FiLogOut,
  FiExternalLink,
  FiX,
} from 'react-icons/fi';

interface SidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
  newLeadsCount?: number;
  userRole?: string;
}

export const navItems = [
  { label: 'Overview', href: '/admin', icon: FiGrid },
  { label: 'Leads & CRM', href: '/admin/leads', icon: FiInbox, badgeKey: 'leads' },
  { label: 'Services', href: '/admin/services', icon: FiLayers },
  { label: 'Portfolio', href: '/admin/projects', icon: FiBriefcase },
  { label: 'Blog Posts', href: '/admin/blogs', icon: FiFileText },
  { label: 'Testimonials', href: '/admin/testimonials', icon: FiMessageSquare },
  { label: 'Media Library', href: '/admin/media', icon: FiImage },
  { label: 'Team Members', href: '/admin/team', icon: FiUsers },
  { label: 'Website Settings', href: '/admin/settings', icon: FiSettings },
  { label: 'SEO Management', href: '/admin/seo', icon: FiSearch },
  { label: 'Analytics', href: '/admin/analytics', icon: FiBarChart2 },
  { label: 'My Profile', href: '/admin/profile', icon: FiUser },
];

export default function AdminSidebar({
  mobileOpen = false,
  onCloseMobile,
  newLeadsCount = 0,
}: SidebarProps) {
  const pathname = usePathname();

  const handleLogout = async () => {
    if (confirm('Are you sure you want to sign out of the admin panel?')) {
      try {
        await fetch('/api/admin/auth/logout', { method: 'POST' });
        window.location.href = '/admin/login';
      } catch {
        window.location.href = '/admin/login';
      }
    }
  };

  const content = (
    <div className="flex flex-col h-full bg-white dark:bg-ink border-r border-navy/10 dark:border-cream/10 text-navy dark:text-cream transition-colors duration-300">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-navy/10 dark:border-cream/10">
        <Link href="/admin" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-cream/70 dark:bg-navy/50 border border-navy/10 dark:border-cream/10 p-1 flex items-center justify-center shrink-0 shadow-sm">
            <Image
              src="/bitty-mascot.png"
              alt="Bitty — Mascot"
              width={34}
              height={34}
              className="object-contain"
            />
          </div>
          <div>
            <span className="font-extrabold text-base tracking-tight text-navy dark:text-cream group-hover:text-red transition-colors">
              BITnWIT
            </span>
            <span className="block text-[10px] uppercase font-mono font-bold tracking-widest text-red">
              Admin Console
            </span>
          </div>
        </Link>

        {mobileOpen && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="md:hidden p-2 rounded-lg bg-navy/5 dark:bg-cream/10 text-slate-600 dark:text-slate-300 hover:text-navy dark:hover:text-cream transition-colors"
            aria-label="Close menu"
          >
            <FiX size={18} />
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3.5 py-4 space-y-1" aria-label="Admin Sections">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          const showBadge = item.badgeKey === 'leads' && newLeadsCount > 0;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onCloseMobile}
              className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-150 select-none ${
                isActive
                  ? 'bg-navy/5 dark:bg-cream/10 text-red dark:text-red font-bold border-l-2 border-red pl-2.5 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-navy dark:hover:text-cream hover:bg-navy/[0.03] dark:hover:bg-cream/[0.05] border-l-2 border-transparent pl-2.5'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon size={16} className={isActive ? 'text-red' : 'text-slate-400 dark:text-slate-500'} />
                <span>{item.label}</span>
              </div>

              {showBadge && (
                <span className="flex h-5 min-w-[20px] px-1.5 items-center justify-center rounded-full bg-red text-[10px] font-mono font-extrabold text-white shadow-sm">
                  {newLeadsCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-3.5 border-t border-navy/10 dark:border-cream/10 space-y-1.5">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-navy dark:hover:text-cream hover:bg-navy/[0.03] dark:hover:bg-cream/[0.05] transition-all"
        >
          <span className="flex items-center gap-2">
            <FiExternalLink size={14} />
            <span>View Live Website</span>
          </span>
          <span className="text-[10px] uppercase font-mono font-bold text-red">PROD</span>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-red hover:bg-red/10 transition-colors"
        >
          <FiLogOut size={14} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden md:flex flex-col w-64 shrink-0 h-screen sticky top-0 z-30">
        {content}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative flex flex-col w-72 max-w-[85vw] h-full shadow-2xl">
            {content}
          </div>
        </div>
      )}
    </>
  );
}
