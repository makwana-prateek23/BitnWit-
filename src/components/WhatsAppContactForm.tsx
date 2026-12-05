'use client';

import { FormEvent, useState } from 'react';
import { AiOutlineWhatsApp } from 'react-icons/ai';

export default function WhatsAppContactForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not send your message. Please try WhatsApp directly.');

      if (result.whatsappUrl) {
        window.location.href = result.whatsappUrl;
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Something went wrong. Please contact us directly on WhatsApp or phone.');
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-name" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#F4EEE1]/70">
          Your Name *
        </label>
        <input
          id="contact-name"
          name="name"
          required
          maxLength={80}
          placeholder="Enter your full name"
          className="w-full min-h-[44px] rounded-xl border border-[#14213D]/20 dark:border-white/15 bg-white dark:bg-[#0B0B0C] px-4 py-3 text-sm text-[#14213D] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D7263D] transition-colors"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-info" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#F4EEE1]/70">
          Phone Number or Email *
        </label>
        <input
          id="contact-info"
          name="contact"
          required
          maxLength={120}
          placeholder="you@company.com or +91 98..."
          className="w-full min-h-[44px] rounded-xl border border-[#14213D]/20 dark:border-white/15 bg-white dark:bg-[#0B0B0C] px-4 py-3 text-sm text-[#14213D] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D7263D] transition-colors"
        />
      </div>

      {/* Honeypot field */}
      <label className="hidden" aria-hidden="true">
        Website <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor="contact-service" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#F4EEE1]/70">
          What would you like help with? *
        </label>
        <select
          id="contact-service"
          name="service"
          required
          defaultValue=""
          className="w-full min-h-[44px] rounded-xl border border-[#14213D]/20 dark:border-white/15 bg-white dark:bg-[#0B0B0C] px-4 py-3 text-sm text-[#14213D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D7263D] transition-colors"
        >
          <option value="" disabled>Choose a service</option>
          <option value="Web Development">Website Development (Business, Store, or Web App)</option>
          <option value="Mobile App Development">Mobile App Development (Android &amp; iOS)</option>
          <option value="Digital Marketing">Digital Marketing (Social Media, Meta &amp; Google Ads)</option>
          <option value="UI/UX Design">UI/UX Design &amp; Website Redesign</option>
          <option value="SEO & Analytics">SEO &amp; Analytics Setup</option>
          <option value="AI & Automation">AI Chatbot &amp; Workflow Automation</option>
          <option value="Custom Software">Custom Software, Admin Panel, or CRM</option>
          <option value="Branding & Strategy">Branding, Logo &amp; Visual Identity</option>
          <option value="General Consultation">Not sure yet / Want to discuss</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-budget" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#F4EEE1]/70">
          Estimated Budget
        </label>
        <select
          id="contact-budget"
          name="budget"
          defaultValue="Let's discuss"
          className="w-full min-h-[44px] rounded-xl border border-[#14213D]/20 dark:border-white/15 bg-white dark:bg-[#0B0B0C] px-4 py-3 text-sm text-[#14213D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D7263D] transition-colors"
        >
          <option value="Let's discuss">Not sure yet / Let&apos;s discuss</option>
          <option value="Under ₹1,00,000">Under ₹1,00,000</option>
          <option value="₹1,00,000 - ₹3,00,000">₹1,00,000 - ₹3,00,000</option>
          <option value="₹3,00,000+">₹3,00,000+</option>
          <option value="Monthly Retainer">Monthly support plan</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-timeline" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#F4EEE1]/70">
          When do you want to start?
        </label>
        <select
          id="contact-timeline"
          name="timeline"
          defaultValue="As soon as possible"
          className="w-full min-h-[44px] rounded-xl border border-[#14213D]/20 dark:border-white/15 bg-white dark:bg-[#0B0B0C] px-4 py-3 text-sm text-[#14213D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D7263D] transition-colors"
        >
          <option value="As soon as possible">Right away</option>
          <option value="Within 1 month">Within a month</option>
          <option value="2–3 months">In 2–3 months</option>
          <option value="Just exploring">Just planning ahead</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor="contact-message" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#F4EEE1]/70">
          Tell us about your project *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          minLength={10}
          maxLength={1500}
          placeholder="Tell us a little about your business, what you want to build, or any link to your current website..."
          className="w-full rounded-xl border border-[#14213D]/20 dark:border-white/15 bg-white dark:bg-[#0B0B0C] px-4 py-3 text-sm text-[#14213D] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D7263D] transition-colors resize-y"
        />
      </div>

      {error && (
        <div role="alert" className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-[#D7263D] text-xs font-bold sm:col-span-2">
          {error}
        </div>
      )}

      <div className="sm:col-span-2 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#D7263D] hover:bg-[#b81d32] text-white px-8 py-3.5 text-sm sm:text-base font-semibold transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7263D] focus-visible:ring-offset-2"
        >
          <AiOutlineWhatsApp size={18} />
          <span>{loading ? 'Sending your enquiry...' : 'Send Project Brief'}</span>
        </button>
      </div>
    </form>
  );
}
