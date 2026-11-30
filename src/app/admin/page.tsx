'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FiUsers,
  FiInbox,
  FiBriefcase,
  FiCheckCircle,
  FiFileText,
  FiLayers,
  FiPlus,
  FiArrowRight,
  FiClock,
  FiTrendingUp,
  FiCalendar,
  FiActivity,
} from 'react-icons/fi';
import AdminLoadingScreen from '@/components/admin/AdminLoadingScreen';

interface OverviewData {
  stats: {
    totalLeads: number;
    newLeads: number;
    activeProjects: number;
    completedProjects: number;
    publishedBlogs: number;
    totalServices: number;
  };
  statusDistribution: Record<string, number>;
  monthlyLeads: Array<{ month: string; count: number }>;
  recentLeads: Array<{
    id: string;
    fullName: string;
    email: string;
    phone: string;
    interestedService: string;
    dateReceived: string;
    status: string;
  }>;
  recentProjects: Array<{
    id: string;
    title: string;
    category: string;
    coverImageUrl: string;
    publicationStatus: string;
  }>;
  recentActivity: Array<{
    id: string;
    userName: string;
    action: string;
    details: string;
    createdAt: string;
  }>;
}

export default function AdminOverviewPage() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOverview() {
      try {
        const res = await fetch('/api/admin/overview');
        if (res.ok) {
          const json = await res.json();
          setData(json);
        }
      } catch (err) {
        console.error('Failed to load overview:', err);
      } finally {
        setLoading(false);
      }
    }
    loadOverview();
  }, []);

  if (loading) {
    return <AdminLoadingScreen message="Loading live business metrics..." />;
  }

  const stats = data?.stats || {
    totalLeads: 0,
    newLeads: 0,
    activeProjects: 0,
    completedProjects: 0,
    publishedBlogs: 0,
    totalServices: 0,
  };

  const statItems = [
    {
      label: 'Total Leads',
      value: stats.totalLeads,
      icon: FiUsers,
      sub: 'Direct client inquiries',
      color: 'text-navy dark:text-cream',
    },
    {
      label: 'New Inquiries',
      value: stats.newLeads,
      icon: FiInbox,
      sub: 'Pending initial outreach',
      color: 'text-red',
    },
    {
      label: 'Active Projects',
      value: stats.activeProjects,
      icon: FiActivity,
      sub: 'In development sprint',
      color: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      label: 'Delivered',
      value: stats.completedProjects,
      icon: FiCheckCircle,
      sub: 'Completed milestones',
      color: 'text-navy dark:text-cream',
    },
    {
      label: 'Articles',
      value: stats.publishedBlogs,
      icon: FiFileText,
      sub: 'Published insights',
      color: 'text-navy dark:text-cream',
    },
    {
      label: 'Services',
      value: stats.totalServices,
      icon: FiLayers,
      sub: 'Active disciplines',
      color: 'text-navy dark:text-cream',
    },
  ];

  const maxMonthCount = Math.max(
    1,
    ...(data?.monthlyLeads.map((m) => m.count) || [1])
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* 1. Top Section / Welcome Banner */}
      <div className="p-6 sm:p-8 rounded-3xl relative overflow-hidden bg-white dark:bg-navy/20 border border-navy/10 dark:border-cream/10 shadow-sm">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream/70 dark:bg-navy/40 border border-navy/10 dark:border-cream/10 text-[10px] font-mono uppercase tracking-widest text-red font-bold">
              OPERATIONS CENTER
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy dark:text-cream tracking-tight font-display">
              BITnWIT Command Center
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
              Monitor incoming client inquiries, update project portfolios, and keep services aligned with company delivery standards.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/admin/leads?action=new"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase text-white bg-red hover:bg-[#c70018] shadow-md shadow-red/20 transition-all"
            >
              <FiPlus size={15} />
              <span>Add Lead</span>
            </Link>
            <Link
              href="/admin/projects?action=new"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase text-navy dark:text-cream bg-cream/50 dark:bg-navy/40 hover:bg-cream dark:hover:bg-navy/60 transition-all border border-navy/10 dark:border-cream/10"
            >
              <FiPlus size={15} />
              <span>Add Project</span>
            </Link>
            <Link
              href="/admin/blogs?action=new"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase text-navy dark:text-cream bg-cream/50 dark:bg-navy/40 hover:bg-cream dark:hover:bg-navy/60 transition-all border border-navy/10 dark:border-cream/10"
            >
              <FiPlus size={15} />
              <span>New Article</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Core Statistics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5">
        {statItems.map((item) => (
          <div
            key={item.label}
            className="rounded-3xl bg-white dark:bg-navy/20 border border-navy/10 dark:border-cream/10 p-5 flex flex-col justify-between shadow-sm hover:border-red/40 hover:shadow-md transition-all duration-200 group"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{item.label}</span>
              <div className="p-2 rounded-xl bg-cream/60 dark:bg-navy/40 text-navy dark:text-cream border border-navy/10 dark:border-cream/10 group-hover:scale-105 group-hover:text-red transition-all">
                <item.icon className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-mono font-extrabold text-navy dark:text-cream tracking-tight group-hover:text-red transition-colors">
              {item.value}
            </div>
            <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{item.sub}</div>
          </div>
        ))}
      </div>

      {/* 3. Visual Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Leads Bar Chart */}
        <div className="lg:col-span-2 rounded-3xl bg-white dark:bg-navy/20 border border-navy/10 dark:border-cream/10 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-navy dark:text-cream font-display">
                Inquiry Inflow (Past 6 Months)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Verified inbound leads received through website and CRM
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-cream/70 dark:bg-navy/40 border border-navy/10 dark:border-cream/10 text-red">
              <FiTrendingUp className="w-4 h-4" />
            </div>
          </div>

          <div className="h-56 flex items-end justify-between gap-4 pt-4 border-b border-navy/10 dark:border-cream/10 px-2">
            {data?.monthlyLeads.map((item, idx) => {
              const heightPercent = Math.max(12, Math.round((item.count / maxMonthCount) * 100));
              const isLast = idx === (data.monthlyLeads.length - 1);
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end cursor-pointer">
                  <span className="text-xs font-mono font-bold text-red opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.count}
                  </span>
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className={`w-full max-w-[44px] rounded-t-xl transition-all duration-300 ${
                      isLast
                        ? 'bg-red'
                        : 'bg-navy/80 dark:bg-cream/40 group-hover:bg-red'
                    }`}
                  />
                  <span className="text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400 mt-2 truncate w-full text-center">
                    {item.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Lead Status Distribution Pipeline */}
        <div className="rounded-3xl bg-white dark:bg-navy/20 border border-navy/10 dark:border-cream/10 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base sm:text-lg font-bold text-navy dark:text-cream font-display">
                Pipeline Stages
              </h3>
              <span className="text-xs font-mono font-bold text-red px-2 py-0.5 rounded bg-cream/70 dark:bg-navy/40 border border-navy/10 dark:border-cream/10">
                {stats.totalLeads} Total
              </span>
            </div>

            <div className="space-y-3.5">
              {Object.entries(data?.statusDistribution || {}).map(([status, count]) => {
                const total = stats.totalLeads || 1;
                const percent = Math.round((count / total) * 100);

                return (
                  <div key={status} className="space-y-1.5 group">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-navy dark:text-cream capitalize">
                        {status.replace('_', ' ').toLowerCase()}
                      </span>
                      <span className="font-mono text-slate-500 dark:text-slate-400">
                        {count} ({percent}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-cream/70 dark:bg-navy/50 overflow-hidden">
                      <div
                        style={{ width: `${percent}%` }}
                        className={`h-full rounded-full transition-all duration-500 ${
                          status === 'CONVERTED'
                            ? 'bg-emerald-500'
                            : status === 'NEW'
                            ? 'bg-red'
                            : 'bg-navy dark:bg-cream/70'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <Link
            href="/admin/leads"
            className="mt-6 pt-4 border-t border-navy/10 dark:border-cream/10 flex items-center justify-between text-xs font-mono font-bold text-red hover:underline"
          >
            <span>Open Leads CRM</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* 4. Recent Inquiries & Audit Trail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Latest Leads Table */}
        <div className="lg:col-span-2 rounded-3xl bg-white dark:bg-navy/20 border border-navy/10 dark:border-cream/10 p-6 sm:p-8 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-navy dark:text-cream font-display">
                Latest Client Inquiries
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Newest form submissions awaiting communication
              </p>
            </div>
            <Link
              href="/admin/leads"
              className="text-xs font-mono font-bold text-red hover:underline inline-flex items-center gap-1"
            >
              <span>View All</span>
              <FiArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {data?.recentLeads && data.recentLeads.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-navy/10 dark:border-cream/10 text-slate-500 dark:text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                    <th className="py-2.5 px-3">Client</th>
                    <th className="py-2.5 px-3">Service</th>
                    <th className="py-2.5 px-3">Date</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy/5 dark:divide-cream/5">
                  {data.recentLeads.map((lead) => {
                    const dateFormatted = new Date(lead.dateReceived).toLocaleDateString(
                      'en-IN',
                      { day: 'numeric', month: 'short' }
                    );

                    let statusClass = 'bg-navy/10 text-navy dark:bg-cream/10 dark:text-cream border-navy/20 dark:border-cream/20';
                    if (lead.status === 'NEW') {
                      statusClass = 'bg-red/10 text-red border-red/20';
                    } else if (lead.status === 'CONVERTED') {
                      statusClass = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800';
                    } else if (lead.status === 'LOST') {
                      statusClass = 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700';
                    }

                    return (
                      <tr key={lead.id} className="hover:bg-cream/30 dark:hover:bg-navy/30 transition-colors">
                        <td className="py-3 px-3">
                          <div className="font-bold text-navy dark:text-cream">{lead.fullName}</div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">{lead.email}</div>
                        </td>
                        <td className="py-3 px-3 font-medium text-navy dark:text-cream">
                          {lead.interestedService}
                        </td>
                        <td className="py-3 px-3 text-slate-500 dark:text-slate-400 whitespace-nowrap font-mono text-[11px]">
                          {dateFormatted}
                        </td>
                        <td className="py-3 px-3">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase border ${statusClass}`}>
                            {lead.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <Link
                            href={`/admin/leads?id=${lead.id}`}
                            className="font-mono text-xs font-bold text-red hover:underline"
                          >
                            Manage
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
              No recent inquiries recorded yet.
            </div>
          )}
        </div>

        {/* Recent Audit & System Activity */}
        <div className="rounded-3xl bg-white dark:bg-navy/20 border border-navy/10 dark:border-cream/10 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base sm:text-lg font-bold text-navy dark:text-cream font-display">
                Audit Trail
              </h3>
              <div className="p-2 rounded-xl bg-cream/70 dark:bg-navy/40 border border-navy/10 dark:border-cream/10 text-red">
                <FiClock className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-3">
              {data?.recentActivity && data.recentActivity.length > 0 ? (
                data.recentActivity.map((log) => {
                  const time = new Date(log.createdAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  return (
                    <div key={log.id} className="flex items-start gap-2.5 text-xs p-2.5 rounded-xl bg-cream/40 dark:bg-navy/30 border border-navy/10 dark:border-cream/10">
                      <div className="w-2 h-2 rounded-full bg-red mt-1.5 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-navy dark:text-cream truncate">
                          {log.userName} •{' '}
                          <span className="font-mono text-[10px] text-red uppercase">
                            {log.action}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {log.details}
                        </div>
                      </div>
                      <div className="text-[10px] font-mono text-slate-400 dark:text-slate-500 shrink-0">
                        {time}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
                  No activity recorded yet.
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-navy/10 dark:border-cream/10 text-[11px] font-mono text-slate-500 dark:text-slate-400 text-center">
            All administrative actions are cryptographically logged.
          </div>
        </div>
      </div>
    </div>
  );
}
