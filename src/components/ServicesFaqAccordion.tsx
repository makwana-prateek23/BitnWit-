'use client';

import { FaqAccordion, type FaqEntry } from './vengeance/FaqAccordion';

const faqs: FaqEntry[] = [
  {
    id: 'faq-timeline',
    question: 'How long does it usually take to build a website or app?',
    answer:
      'Timelines depend on what you need. A straightforward business website takes less time than a custom web portal or mobile app. Once we understand your requirements, we give you a clear week-by-week plan before starting.'
  },
  {
    id: 'faq-ownership',
    question: 'Do we own our website, domain, and source code?',
    answer:
      'Yes. Everything we build for your business—code, design files, accounts, and domains—belongs to you. At handover, we transfer repository and account access cleanly with no lock-in.'
  },
  {
    id: 'faq-pricing',
    question: 'How do you price projects?',
    answer:
      'After discussing your goals, we share a clear scope and fixed project quote split into logical milestones—or a simple monthly plan if you need ongoing marketing, SEO, or maintenance support.'
  },
  {
    id: 'faq-remote',
    question: 'Where is BITnWit based, and do you work outside your city?',
    answer:
      'BITnWit Technologies Pvt. Ltd. is based in India and works remotely with startups, SMEs, and manufacturing companies across India as well as international clients. We share progress links regularly and coordinate via WhatsApp, calls, or email.'
  },
  {
    id: 'faq-existing',
    question: 'Can you fix or redesign an existing website instead of starting over?',
    answer:
      'Yes. We regularly review existing websites and software to improve speed, mobile layout, search visibility, or design clarity without throwing away what already works.'
  }
];

export default function ServicesFaqAccordion() {
  return <FaqAccordion items={faqs} />;
}
