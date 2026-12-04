'use client';

import { FaqAccordion, type FaqEntry } from './vengeance/FaqAccordion';

const faqs: FaqEntry[] = [
  {
    id: 'faq-timeline',
    question: 'How quickly can we kick off and what is the typical sprint timeline?',
    answer:
      'We can kick off a new sprint within 5 to 7 business days of agreement. A focused MVP or marketing platform typically takes 3 to 6 weeks, while more complex web, app, or AI workflow systems run across 6 to 10 weeks delivered in bi-weekly deployable milestones.'
  },
  {
    id: 'faq-ownership',
    question: 'Who owns the code, intellectual property, and design files?',
    answer:
      'You retain 100% full ownership of all code, Figma design files, database schemas, and documentation from day one. Upon completion of each sprint, all assets are pushed directly to your organization’s private GitHub repository and cloud accounts.'
  },
  {
    id: 'faq-models',
    question: 'What engagement and pricing models do you offer?',
    answer:
      'We work primarily on milestone-based fixed sprint pricing (so you have guaranteed budget clarity without runaway hourly billing) and ongoing monthly engineering & growth retainers for teams who need dedicated engineering velocity post-launch.'
  },
  {
    id: 'faq-remote',
    question: 'How do you collaborate with remote teams across India and worldwide?',
    answer:
      'We are remote-first by design. We maintain documented async updates, private preview environments, and scheduled weekly milestone reviews. We plan overlapping working hours across Indian Standard Time (IST), GMT, and US time zones to keep collaboration smooth and transparent.'
  },
  {
    id: 'faq-takeover',
    question: 'Can you audit or modernize our existing codebase and design system?',
    answer:
      'Yes. Many clients come to us with an existing Next.js, React, Flutter, or legacy application that needs better performance, UI overhaul, or AI integration. We start with a comprehensive code and UX audit, identify technical debt, and plan an incremental refactoring roadmap.'
  }
];

export default function ServicesFaqAccordion() {
  return <FaqAccordion items={faqs} />;
}
