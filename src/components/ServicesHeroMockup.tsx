'use client';

import { useState } from 'react';
import { LuCode, LuActivity, LuLayers, LuCheck, LuArrowUpRight } from 'react-icons/lu';

type Tab = 'scope' | 'quality' | 'deliverables';

export default function ServicesHeroMockup() {
  const [activeTab, setActiveTab] = useState<Tab>('scope');

  return (
    <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
      <div className="relative overflow-hidden rounded-2xl border border-[#14213D]/15 dark:border-white/15 bg-white dark:bg-[#0B0B0C] shadow-sm">
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-[#14213D]/12 dark:border-white/12 bg-[#F4EEE1]/60 dark:bg-white/[0.03] px-5 py-3.5">
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-2.5 w-2.5 rounded-full bg-[#D7263D] shrink-0" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#14213D]/30 dark:bg-white/25 shrink-0" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#14213D]/60 dark:bg-white/45 shrink-0" />
            <span className="ml-2 font-mono text-xs text-slate-600 dark:text-[#F4EEE1]/65 truncate">
              bitnwit.com / project-plan
            </span>
          </div>

          <span className="font-mono text-[11px] font-semibold text-[#D7263D] shrink-0 ml-2">
            Clear Scope
          </span>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#14213D]/12 dark:border-white/12 bg-white dark:bg-[#0B0B0C] px-2 sm:px-3 text-xs font-semibold overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveTab('scope')}
            className={`flex items-center gap-1.5 border-b-2 px-3 sm:px-4 py-3 transition-colors shrink-0 ${
              activeTab === 'scope'
                ? 'border-[#D7263D] text-[#14213D] dark:text-white'
                : 'border-transparent text-slate-600 dark:text-[#F4EEE1]/60 hover:text-[#14213D] dark:hover:text-white'
            }`}
          >
            <LuCode size={14} className={activeTab === 'scope' ? 'text-[#D7263D]' : 'opacity-60'} />
            <span>How Projects Start</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('quality')}
            className={`flex items-center gap-1.5 border-b-2 px-3 sm:px-4 py-3 transition-colors shrink-0 ${
              activeTab === 'quality'
                ? 'border-[#D7263D] text-[#14213D] dark:text-white'
                : 'border-transparent text-slate-600 dark:text-[#F4EEE1]/60 hover:text-[#14213D] dark:hover:text-white'
            }`}
          >
            <LuActivity size={14} className={activeTab === 'quality' ? 'text-[#D7263D]' : 'opacity-60'} />
            <span>Quality Checklist</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('deliverables')}
            className={`flex items-center gap-1.5 border-b-2 px-3 sm:px-4 py-3 transition-colors shrink-0 ${
              activeTab === 'deliverables'
                ? 'border-[#D7263D] text-[#14213D] dark:text-white'
                : 'border-transparent text-slate-600 dark:text-[#F4EEE1]/60 hover:text-[#14213D] dark:hover:text-white'
            }`}
          >
            <LuLayers size={14} className={activeTab === 'deliverables' ? 'text-[#D7263D]' : 'opacity-60'} />
            <span>What We Cover</span>
          </button>
        </div>

        {/* Dynamic Content */}
        <div className="p-5 sm:p-7 min-h-[290px] flex flex-col justify-between">
          {activeTab === 'scope' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#F4EEE1]/60">
                  Simple 4-Step Delivery
                </span>
                <span className="text-xs font-semibold text-[#14213D] dark:text-[#F4EEE1]">
                  Plain English
                </span>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0B0B0C] p-4 text-xs font-mono text-[#F4EEE1] space-y-1.5 overflow-x-auto">
                <p className="text-white/50">{'// Typical BITnWit Project Plan'}</p>
                <p><span className="text-[#D7263D]">01.</span> Understand your business &amp; goals</p>
                <p><span className="text-[#D7263D]">02.</span> Share clear scope, cost &amp; timeline</p>
                <p><span className="text-[#D7263D]">03.</span> Build &amp; share preview links regularly</p>
                <p><span className="text-[#D7263D]">04.</span> Launch &amp; hand over full ownership</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-slate-700 dark:text-[#F4EEE1]/75">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <LuCheck size={13} className="text-[#D7263D]" />
                  Direct access to builders
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <LuCheck size={13} className="text-[#D7263D]" />
                  Full code &amp; file handover
                </span>
              </div>
            </div>
          )}

          {activeTab === 'quality' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#F4EEE1]/60">
                  Pre-Launch Standards
                </span>
                <span className="text-xs font-semibold text-[#D7263D]">Checked before launch</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Mobile Friendly', note: 'Tested on phone & tablet' },
                  { label: 'Clean SEO Setup', note: 'Titles, tags & sitemap' },
                  { label: 'Accessible UI', note: 'Readable contrast & keyboard' },
                  { label: 'Fast Loading', note: 'Clean code & images' }
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[#14213D]/12 dark:border-white/12 p-3.5 bg-[#F4EEE1]/35 dark:bg-white/[0.03]"
                  >
                    <p className="text-sm font-bold text-[#14213D] dark:text-white">{item.label}</p>
                    <p className="mt-1 text-[11px] text-slate-600 dark:text-[#F4EEE1]/65">{item.note}</p>
                  </div>
                ))}
              </div>

              <div className="pt-1 text-xs text-[#14213D] dark:text-[#F4EEE1]/80 flex items-center justify-between">
                <span>Every project is checked on real devices before launch.</span>
                <LuArrowUpRight size={14} className="text-[#D7263D]" />
              </div>
            </div>
          )}

          {activeTab === 'deliverables' && (
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#F4EEE1]/60">
                  Core Service Areas
                </span>
                <span className="text-xs font-semibold text-[#14213D] dark:text-[#F4EEE1]">8 Services</span>
              </div>

              <div className="divide-y divide-[#14213D]/10 dark:divide-white/10 text-xs">
                {[
                  { name: 'Websites & Online Stores', status: 'Web Development' },
                  { name: 'Android & iOS Apps', status: 'Mobile Development' },
                  { name: 'Ads, SEO & Social Growth', status: 'Marketing & Analytics' },
                  { name: 'Custom Dashboards & AI', status: 'Software & Automation' }
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between py-2.5">
                    <span className="font-semibold text-[#14213D] dark:text-white">{item.name}</span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-[#F4EEE1]/60">{item.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-4 pt-3 border-t border-[#14213D]/12 dark:border-white/12 flex items-center justify-between text-[11px] text-slate-500 dark:text-[#F4EEE1]/60">
            <span>BITnWit Technologies Pvt. Ltd.</span>
            <span className="font-mono">India · Remote Worldwide</span>
          </div>
        </div>
      </div>
    </div>
  );
}
