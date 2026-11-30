'use client';

import { useState, useEffect } from 'react';
import {
  FiBarChart2,
  FiTrendingUp,
  FiUsers,
  FiPieChart,
  FiCode,
  FiCheckCircle,
  FiInfo,
  FiExternalLink,
} from 'react-icons/fi';
import AdminLoadingScreen from '@/components/admin/AdminLoadingScreen';

interface AnalyticsData {
  metrics: {
    totalLeads: number;
    thisMonthCount: number;
    convertedCount: number;
    conversionRate: string;
  };
  topServices: Array<{ service: string; count: number }>;
  channelPreferences: Array<{ channel: string; count: number; percent: number }>;
}

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAnalytics() {
      try {
        const res = await fetch('/api/admin/analytics');
        if (res.ok) {
          const json = await res.json();
          setData(json);
        }
      } catch (err) {
        console.error('Failed to load analytics:', err);
      } finally {
        setLoading(false);
      }
    }
    loadAnalytics();
  }, []);

  if (loading) {
    return <AdminLoadingScreen message="Aggregating performance metrics..." />;
  }

  const metrics = data?.metrics || {
    totalLeads: 0,
    thisMonthCount: 0,
    convertedCount: 0,
    conversionRate: '0.0',
  };

  const maxServiceCount = Math.max(
    1,
    ...(data?.topServices.map((s) => s.count) || [1])
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Overview Header */}
      <div className="bg-white p-5 rounded-3xl border border-navy/10 dark:border-cream/10 shadow-sm">
        <h2 className="text-base font-bold text-[#1E3C65] font-display">
          Inquiry Telemetry & Conversion Analytics
        </h2>
        <p className="text-xs text-[#4A586E]">
          Verified engagement performance derived from CRM records and inbound communications
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-navy/10 dark:border-cream/10 shadow-sm">
          <span className="text-xs font-semibold text-[#4A586E]">Total Leads Received</span>
          <div className="text-2xl sm:text-3xl font-bold text-[#1E3C65] mt-2 font-display">
            {metrics.totalLeads}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Direct inquiries logged</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-navy/10 dark:border-cream/10 shadow-sm">
          <span className="text-xs font-semibold text-[#4A586E]">This Month Inflow</span>
          <div className="text-2xl sm:text-3xl font-bold text-[#E5001C] mt-2 font-display">
            {metrics.thisMonthCount}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Calendar month submissions</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-navy/10 dark:border-cream/10 shadow-sm">
          <span className="text-xs font-semibold text-[#4A586E]">Deals Converted</span>
          <div className="text-2xl sm:text-3xl font-bold text-emerald-600 mt-2 font-display">
            {metrics.convertedCount}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Signed client projects</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-navy/10 dark:border-cream/10 shadow-sm">
          <span className="text-xs font-semibold text-[#4A586E]">Inquiry Conversion Rate</span>
          <div className="text-2xl sm:text-3xl font-bold text-[#1E3C65] mt-2 font-display">
            {metrics.conversionRate}%
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Lead-to-client conversion</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Most Requested Services */}
        <div className="bg-white p-6 rounded-3xl border border-navy/10 dark:border-cream/10 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-[#1E3C65] font-display">
                Most Requested Service Offerings
              </h3>
              <p className="text-xs text-[#4A586E]">Client demand breakdown across core capabilities</p>
            </div>
            <FiBarChart2 className="w-4 h-4 text-[#1E3C65]" />
          </div>

          <div className="space-y-3 pt-2">
            {data?.topServices && data.topServices.length > 0 ? (
              data.topServices.map((item) => {
                const percent = Math.round((item.count / maxServiceCount) * 100);
                return (
                  <div key={item.service} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800">{item.service}</span>
                      <span className="font-mono text-slate-500 font-semibold">{item.count} inquiries</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        style={{ width: `${percent}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-[#1E3C65] to-[#E5001C]"
                      />
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-xs text-slate-400 py-4">No inquiry distribution available yet.</p>
            )}
          </div>
        </div>

        {/* Contact Channel Preferences */}
        <div className="bg-white p-6 rounded-3xl border border-navy/10 dark:border-cream/10 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-[#1E3C65] font-display">
                Inbound Lead Channel Preferences
              </h3>
              <p className="text-xs text-[#4A586E]">How potential clients initiate contact with BITnWit</p>
            </div>
            <FiPieChart className="w-4 h-4 text-[#E5001C]" />
          </div>

          <div className="space-y-4 pt-2">
            {data?.channelPreferences && data.channelPreferences.length > 0 ? (
              data.channelPreferences.map((ch) => (
                <div key={ch.channel} className="p-3.5 rounded-2xl bg-[#FCEBE5] border border-slate-200/60 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-900 capitalize">
                      {ch.channel.toLowerCase()} Channel
                    </div>
                    <div className="text-[11px] text-slate-500">{ch.count} direct submissions</div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-[#1E3C65] font-mono">{ch.percent}%</span>
                    <div className="text-[10px] text-slate-400">of total volume</div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 py-4">No channel records available yet.</p>
            )}
          </div>
        </div>
      </div>

      {/* Google Analytics 4 & Tag Manager Integration Guide */}
      <div className="bg-white p-6 rounded-3xl border border-navy/10 dark:border-cream/10 shadow-sm space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <FiCode className="w-4 h-4 text-[#1E3C65]" />
          <h3 className="text-sm font-bold text-[#1E3C65] font-display">
            External Telemetry: Google Analytics 4 (GA4) Integration Guide
          </h3>
        </div>

        <p className="text-xs text-[#4A586E] leading-relaxed">
          To track real-time website visitors, page bounce rates, geographical traffic, and device breakdowns, integrate Google Analytics 4:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-purple-50/60 border border-navy/10 dark:border-cream/10 space-y-2">
            <h4 className="font-bold text-[#1E3C65] flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-[#1E3C65] text-white flex items-center justify-center text-[10px]">1</span>
              Add Environment Variable in Vercel
            </h4>
            <p className="text-slate-600 leading-relaxed">
              Create a Measurement ID in Google Analytics (e.g., <code className="font-mono bg-white px-1.5 py-0.5 rounded text-purple-900">G-XXXXXXXXXX</code>) and add it to your environment variables:
            </p>
            <pre className="p-2.5 rounded-xl bg-slate-900 text-slate-200 font-mono text-[11px] overflow-x-auto">
              NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
            </pre>
          </div>

          <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-100 space-y-2">
            <h4 className="font-bold text-[#1E3C65] flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-[#E5001C] text-white flex items-center justify-center text-[10px]">2</span>
              Public Sitemap & Google Search Console
            </h4>
            <p className="text-slate-600 leading-relaxed">
              Your website automatically compiles and serves dynamic XML sitemaps and robots configuration at:
            </p>
            <div className="space-y-1">
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noreferrer"
                className="text-[#1E3C65] hover:underline font-mono text-[11px] flex items-center gap-1"
              >
                <span>https://www.bitnwit.com/sitemap.xml</span>
                <FiExternalLink className="w-3 h-3" />
              </a>
              <a
                href="/robots.txt"
                target="_blank"
                rel="noreferrer"
                className="text-[#1E3C65] hover:underline font-mono text-[11px] flex items-center gap-1"
              >
                <span>https://www.bitnwit.com/robots.txt</span>
                <FiExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
