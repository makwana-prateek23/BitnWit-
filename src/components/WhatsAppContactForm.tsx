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
      if (!response.ok) throw new Error(result.error || 'Unable to prepare your message.');

      if (result.whatsappUrl) {
        window.location.href = result.whatsappUrl;
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Something went wrong. Please connect with us directly.');
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      {/* Full Name */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-name" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-cream/70">
          Your Full Name *
        </label>
        <input
          id="contact-name"
          name="name"
          required
          maxLength={80}
          placeholder="e.g. Vikramaditya Singhania"
          className="w-full rounded-xl border border-navy/20 dark:border-white/15 bg-white dark:bg-[#070b19] px-4 py-3 text-sm text-navy dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-navy dark:focus:ring-cream focus:border-navy dark:focus:border-cream transition-colors"
        />
      </div>

      {/* Email or Phone */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-info" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-cream/70">
          Email or Phone Number *
        </label>
        <input
          id="contact-info"
          name="contact"
          required
          maxLength={120}
          placeholder="e.g. vikram@company.com or +91 98..."
          className="w-full rounded-xl border border-navy/20 dark:border-white/15 bg-white dark:bg-[#070b19] px-4 py-3 text-sm text-navy dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-navy dark:focus:ring-cream focus:border-navy dark:focus:border-cream transition-colors"
        />
      </div>

      {/* Honey pot */}
      <label className="hidden" aria-hidden="true">
        Website <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      {/* Service Discipline */}
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor="contact-service" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-cream/70">
          Service Discipline *
        </label>
        <select
          id="contact-service"
          name="service"
          required
          defaultValue=""
          className="w-full rounded-xl border border-navy/20 dark:border-white/15 bg-white dark:bg-[#070b19] px-4 py-3 text-sm text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-navy dark:focus:ring-cream focus:border-navy dark:focus:border-cream transition-colors"
        >
          <option value="" disabled>Select a discipline</option>
          <option value="Web Development">Web Development (Next.js / Full-Stack)</option>
          <option value="Mobile App Development">Mobile App Development (iOS &amp; Android)</option>
          <option value="AI Integration">AI Integration &amp; Workflow Automation</option>
          <option value="Custom Engineering">Custom Engineering, APIs &amp; Dashboards</option>
          <option value="UI/UX Design">UI/UX Design &amp; Figma Design Systems</option>
          <option value="Digital Marketing">Digital Marketing &amp; Performance Acquisition</option>
          <option value="SEO & Analytics">SEO &amp; Growth Analytics</option>
          <option value="Branding & Strategy">Branding &amp; Market Positioning</option>
          <option value="General Consultation">Not sure yet / Strategic Discovery</option>
        </select>
      </div>

      {/* Project Budget */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-budget" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-cream/70">
          Project Budget
        </label>
        <select
          id="contact-budget"
          name="budget"
          defaultValue="Flexible / Discussion"
          className="w-full rounded-xl border border-navy/20 dark:border-white/15 bg-white dark:bg-[#070b19] px-4 py-3 text-sm text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-navy dark:focus:ring-cream focus:border-navy dark:focus:border-cream transition-colors"
        >
          <option value="Flexible / Discussion">Flexible / To be estimated</option>
          <option value="₹50,000 - ₹1,50,000">₹50,000 - ₹1,50,000 (Sprint Starter)</option>
          <option value="₹1,50,000 - ₹3,00,000">₹1,50,000 - ₹3,00,000 (MVP Launch)</option>
          <option value="₹3,00,000 - ₹6,00,000">₹3,00,000 - ₹6,00,000 (Full Production)</option>
          <option value="₹6,00,000+ / Retainer">₹6,00,000+ or Monthly Retainer</option>
        </select>
      </div>

      {/* Target Timeline */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-timeline" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-cream/70">
          Target Timeline
        </label>
        <select
          id="contact-timeline"
          name="timeline"
          defaultValue="As soon as possible"
          className="w-full rounded-xl border border-navy/20 dark:border-white/15 bg-white dark:bg-[#070b19] px-4 py-3 text-sm text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-navy dark:focus:ring-cream focus:border-navy dark:focus:border-cream transition-colors"
        >
          <option value="As soon as possible">Immediate sprint (ASAP)</option>
          <option value="1–2 months">Within 1–2 months</option>
          <option value="3–6 months">Within 3–6 months</option>
          <option value="Exploring for later">Exploring / Budget planning</option>
        </select>
      </div>

      {/* Project Message */}
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor="contact-message" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-cream/70">
          Tell Us About The Project *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          minLength={10}
          maxLength={1500}
          placeholder="Briefly describe what you are building, the problem you are solving, and any relevant links..."
          className="w-full rounded-xl border border-navy/20 dark:border-white/15 bg-white dark:bg-[#070b19] px-4 py-3 text-sm text-navy dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-navy dark:focus:ring-cream focus:border-navy dark:focus:border-cream transition-colors resize-y"
        />
      </div>

      {error && (
        <div role="alert" className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red dark:text-red-400 text-xs font-bold sm:col-span-2">
          {error}
        </div>
      )}

      <div className="sm:col-span-2 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-red hover:bg-[#c80018] disabled:opacity-60 text-white px-7 py-3.5 text-base font-semibold shadow-sm hover:shadow transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red cursor-pointer"
        >
          <AiOutlineWhatsApp size={18} />
          <span>{loading ? 'Preparing WhatsApp...' : 'Continue on WhatsApp →'}</span>
        </button>

        <p className="text-center text-xs text-slate-500 dark:text-cream/60 mt-3 max-w-[280px] xs:max-w-xs sm:max-w-none mx-auto pb-4 sm:pb-0 leading-relaxed">
          Your inquiry is securely recorded in our CRM and opened as a prefilled chat with our technical leadership.
        </p>
      </div>
    </form>
  );
}
