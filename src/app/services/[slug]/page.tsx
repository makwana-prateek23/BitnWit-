import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findService, services } from '../../../data/content';
import TalkToRabbitButton from '../../../components/TalkToRabbitButton';
import RabbitMark from '../../../components/RabbitMark';
import {
  LuCheck,
  LuSparkles,
  LuArrowRight,
  LuLightbulb,
  LuClock,
  LuX
} from 'react-icons/lu';
import { FiAlertCircle } from 'react-icons/fi';
import { AiOutlineWhatsApp, AiOutlineArrowRight, AiOutlineCheckCircle } from 'react-icons/ai';

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = findService(params.slug);
  return service
    ? {
        title: `${service.title} | BITnWIT Services`,
        description: service.description,
        alternates: { canonical: `/services/${service.slug}` },
        openGraph: {
          title: service.title,
          description: service.description,
          images: [{ url: service.image, alt: service.imageAlt }]
        }
      }
    : {};
}

interface ServiceDetailExtras {
  problems: string[];
  solutions: string[];
  techStack: string[];
  faqs: Array<{ question: string; answer: string }>;
  turnaround: string;
}

const serviceExtras: Record<string, ServiceDetailExtras> = {
  'web-development': {
    problems: [
      'Slow, bloated legacy websites causing high bounce rates and lost conversions.',
      'Complex monolithic systems that are brittle, difficult to update, and prone to breaking.',
      'Poor mobile responsiveness and sub-par Core Web Vitals hurting Google search rank.'
    ],
    solutions: [
      'Modern Next.js 14 App Router architecture delivering sub-second page loads.',
      'Component-driven design systems with Tailwind CSS for effortless team updates.',
      'Rigorous performance auditing guaranteeing 95+ Lighthouse and Core Web Vitals scores.'
    ],
    techStack: ['Next.js 14', 'React 18', 'TypeScript', 'Tailwind CSS', 'Vercel', 'PostgreSQL', 'MongoDB'],
    turnaround: '3–6 weeks',
    faqs: [
      {
        question: 'Do you build custom designs or use generic templates?',
        answer: 'Every website is custom engineered and designed in Figma based on your unique positioning, brand assets, and customer conversion funnels.'
      },
      {
        question: 'Will we be able to edit blog posts and page content easily?',
        answer: 'Yes! We configure our intuitive BITnWIT Admin Console or headless CMS so your non-technical team members can publish new content in minutes.'
      },
      {
        question: 'Who handles domain connection, SSL, and cloud hosting?',
        answer: 'We configure DNS records, global CDN caching, automated SSL encryption, and high-availability Vercel/AWS cloud deployment as part of the sprint.'
      }
    ]
  },
  'app-development': {
    problems: [
      'High cost and fragmented timelines when trying to build separate iOS and Android native apps.',
      'Unresponsive hybrid prototypes that feel sluggish and fail user retention tests.',
      'Unscalable backend architectures unable to handle push notifications or real-time data sync.'
    ],
    solutions: [
      'Single-codebase React Native & Flutter architecture cutting engineering costs by 40%.',
      'Native-feel 60fps animations, intuitive gesture navigation, and offline-first capabilities.',
      'Secure API backends with automated authentication, push notifications, and analytics.'
    ],
    techStack: ['React Native', 'Flutter', 'TypeScript', 'Firebase', 'Node.js', 'PostgreSQL', 'App Store / Play Store'],
    turnaround: '4–8 weeks',
    faqs: [
      {
        question: 'Will the app work smoothly on both iPhone and Android?',
        answer: 'Yes! We use battle-tested cross-platform frameworks compiled into native binaries, ensuring identical high performance across both ecosystems.'
      },
      {
        question: 'Do you manage Apple App Store and Google Play Store submissions?',
        answer: 'Yes. We guide you through developer account setup, test builds via TestFlight/Play Internal, and complete store submission compliance.'
      },
      {
        question: 'How do we handle app updates post-launch?',
        answer: 'We implement Over-The-Air (OTA) update pipelines where possible, allowing critical bug fixes and content updates without waiting for app store reviews.'
      }
    ]
  },
  'ai-integration': {
    problems: [
      'Customer support teams drowning in repetitive tier-1 tickets and after-hours queries.',
      'Important internal company data locked inside scattered PDFs, spreadsheets, and databases.',
      'Fear of unpredictable AI hallucinations and confidential customer data leaks.'
    ],
    solutions: [
      'Intelligent 24/7 AI agents (like Bitty) trained exclusively on your verified business data.',
      'Retrieval-Augmented Generation (RAG) search pipelines connecting your private docs to LLMs.',
      'Strict guardrails, fallback escalation rules, and data privacy firewalls.'
    ],
    techStack: ['OpenAI API', 'Anthropic Claude', 'LangChain', 'Pinecone / Vector DB', 'Python', 'Node.js'],
    turnaround: '2–5 weeks',
    faqs: [
      {
        question: 'Is our proprietary business data used to train public AI models?',
        answer: 'Never. We use enterprise API endpoints with zero data-retention agreements, ensuring your confidential data remains 100% private.'
      },
      {
        question: 'What happens if the AI assistant does not know the answer?',
        answer: 'We build structured fallback logic that gracefully collects lead details and routes the visitor directly to your human support team via WhatsApp or email.'
      },
      {
        question: 'Can the AI assistant trigger real actions like booking meetings or updating CRM?',
        answer: 'Yes. Using Function Calling and webhooks, assistants can schedule consultations, check order status, or write leads into your database.'
      }
    ]
  },
  'digital-marketing': {
    problems: [
      'Marketing ad spend burning without clear visibility into customer acquisition cost (CPA).',
      'Disconnected ad creative and poor landing page message match resulting in low conversion.',
      'Generic agency reporting focused on vanity impressions rather than paying customers.'
    ],
    solutions: [
      'Conversion-rate optimized landing pages aligned with targeted paid ad campaigns.',
      'Full-funnel Meta, Google, and LinkedIn ad structure with automated Conversion API tracking.',
      'Transparent weekly reporting tied directly to qualified inquiries and pipeline revenue.'
    ],
    techStack: ['Meta Ads Manager', 'Google Ads', 'Conversion API', 'Google Tag Manager', 'Klaviyo', 'Looker Studio'],
    turnaround: '2–4 weeks',
    faqs: [
      {
        question: 'Do you handle ad copy, visual design, and audience targeting?',
        answer: 'Yes. We deliver end-to-end campaign packages including headline copywriting, creative assets, audience segmentation, and A/B split testing.'
      },
      {
        question: 'What monthly ad budget do you recommend starting with?',
        answer: 'We work with growing companies starting from ₹30,000 to ₹3,00,000+ monthly ad spend, focusing on quick validation before aggressive scaling.'
      },
      {
        question: 'How do you measure marketing attribution accurately?',
        answer: 'We implement server-side Conversion APIs (CAPI) and GA4 custom events to track sales accurately despite iOS privacy restrictions.'
      }
    ]
  },
  'ui-ux-design': {
    problems: [
      'Confusing user flows causing prospect drop-offs before sign-up or checkout.',
      'Cluttered, non-standard visual layouts that look dated and fail to inspire customer trust.',
      'Handoff friction where developers build something different from the design mockup.'
    ],
    solutions: [
      'User journey mapping and low-fidelity wireframing tested with real scenarios.',
      'Pixel-perfect Figma prototypes with complete design tokens, components, and auto-layout.',
      'Comprehensive developer specifications ensuring 1:1 fidelity in the coded release.'
    ],
    techStack: ['Figma', 'Interactive Prototypes', 'Design Systems', 'WCAG 2.2 AA', 'User Testing'],
    turnaround: '2–4 weeks',
    faqs: [
      {
        question: 'What design files do we receive at the end of the sprint?',
        answer: 'You receive complete edit access to organized Figma files with components, typography scales, color variables, icons, and interactive click-through prototypes.'
      },
      {
        question: 'Do you follow accessibility standards like WCAG AA?',
        answer: 'Always. We verify 4.5:1 minimum contrast ratios, touch target sizes (≥44px), readable typography hierarchy, and semantic keyboard navigation.'
      },
      {
        question: 'Can you design design systems for our in-house developers?',
        answer: 'Yes. We build reusable, tokenized component libraries that map directly to Tailwind CSS or React components for frictionless development.'
      }
    ]
  },
  'seo-analytics': {
    problems: [
      'Invisible Google search presence for high-intent customer search queries.',
      'Broken technical crawl paths, missing schema markup, and slow mobile loading speeds.',
      'No reliable conversion tracking, making it impossible to know which marketing channels drive sales.'
    ],
    solutions: [
      'Comprehensive technical SEO architecture and Schema.org rich snippet integration.',
      'High-intent keyword strategy targeting buyers ready to make purchasing decisions.',
      'Clean Google Analytics 4 (GA4) event tracking setup with custom conversion goals.'
    ],
    techStack: ['Google Search Console', 'GA4', 'Schema.org', 'GTM', 'Semrush', 'Screaming Frog'],
    turnaround: '2–3 weeks',
    faqs: [
      {
        question: 'How soon can we expect organic search ranking improvements?',
        answer: 'Technical crawl fixes and indexation usually show results within 3 to 6 weeks, with compounding organic growth across 3 to 6 months.'
      },
      {
        question: 'Do you guarantee #1 ranking on Google?',
        answer: 'No ethical engineering agency guarantees specific Google rankings. We guarantee rigorous technical SEO best practices that give you the highest algorithmic advantage.'
      },
      {
        question: 'Will our existing rankings drop during a website redesign?',
        answer: 'We execute strict 301 URL redirect maps and metadata preservation checklists to protect your hard-earned SEO authority during transitions.'
      }
    ]
  },
  'custom-code': {
    problems: [
      'Off-the-shelf software tools do not fit your company’s unique business processes.',
      'Manual data copy-pasting between spreadsheets, CRMs, and inventory systems wasting hundreds of hours.',
      'Slow, unmaintained databases struggling under concurrent user loads.'
    ],
    solutions: [
      'Bespoke web applications and role-based internal dashboards tailored to your workflows.',
      'Secure REST and GraphQL APIs connecting disparate cloud systems into automated pipelines.',
      'Optimized database schemas (PostgreSQL / MongoDB) engineered for high concurrency.'
    ],
    techStack: ['Node.js', 'Python', 'TypeScript', 'Docker', 'GraphQL', 'Redis', 'PostgreSQL', 'MongoDB'],
    turnaround: '4–10 weeks',
    faqs: [
      {
        question: 'Can you integrate with our existing ERP, CRM, or accounting software?',
        answer: 'Yes. We build custom API connectors, webhooks, and background workers that synchronize data bi-directionally with your existing tools.'
      },
      {
        question: 'Is the custom software secure against cyber threats?',
        answer: 'We implement industry best practices: salted password hashing, JWT session governance, CSRF tokens, SQL/NoSQL injection protection, and rate limiting.'
      },
      {
        question: 'What documentation do you provide for our internal developers?',
        answer: 'Every custom code sprint includes interactive OpenAPI / Swagger documentation, environment configuration guides, and architecture diagrams.'
      }
    ]
  },
  'branding-strategy': {
    problems: [
      'Inconsistent visual presence across website, social media, and pitch decks confusing prospects.',
      'Generic identity that looks like every other competitor in your industry niche.',
      'Lack of clear brand messaging that articulates why a customer should choose you over alternatives.'
    ],
    solutions: [
      'Strategic market positioning, unique value propositions, and core messaging pillars.',
      'Memorable visual identity including logos, color tokens, typography, and mascot styling.',
      'Comprehensive Brand Guidelines deck ensuring consistency across digital and print touchpoints.'
    ],
    techStack: ['Brand Guidelines Deck', 'Vector Logo Assets', 'Typography Systems', 'Tone of Voice Guide', 'Social Kits'],
    turnaround: '2–3 weeks',
    faqs: [
      {
        question: 'What deliverables are included in a brand identity sprint?',
        answer: 'Primary and secondary logo marks, favicon packages, color palettes with HEX/RGB tokens, typography pairings, social media banners, and brand manual.'
      },
      {
        question: 'Can you help refine our mascot or character illustration?',
        answer: 'Yes! We specialize in character-led branding (like our own mascot Bitty) that adds memorable personality and warmth to technology brands.'
      },
      {
        question: 'Do you provide print-ready vector files?',
        answer: 'Yes. All logo assets are delivered in scalable SVG, EPS, high-res transparent PNG, and print-ready PDF formats.'
      }
    ]
  }
};

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = findService(params.slug);
  if (!service) notFound();

  const extras = serviceExtras[service.slug] || {
    problems: [
      'Inefficient manual processes and fragmented digital customer touchpoints.',
      'Legacy software limitations that hinder scalability and user retention.',
      'Lack of technical clarity and unaccountable agency billing.'
    ],
    solutions: [
      'Targeted, milestone-driven digital engineering and design execution.',
      'Modern tech stack engineered for sub-second performance and reliability.',
      'Direct communication with senior practitioners and fixed sprint timelines.'
    ],
    techStack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'Node.js'],
    turnaround: '3–6 weeks',
    faqs: [
      {
        question: 'How do we get started with this service?',
        answer: 'Reach out through our inquiry form or WhatsApp. We will schedule a free 20-minute technical discovery call to review your scope and provide a fixed milestone estimate.'
      },
      {
        question: 'What is the payment structure?',
        answer: 'We split sprint payments into clear milestone phases: deposit on kickoff, progress checkpoint on staging review, and final balance on production handoff.'
      },
      {
        question: 'Do you offer post-launch maintenance and support?',
        answer: 'Yes. We offer monthly engineering and growth retainers for continuous feature iterations, performance tuning, and technical updates.'
      }
    ]
  };

  const whatsappHref = `https://wa.me/918949728810?text=${encodeURIComponent(
    `Hi BITnWIT! I am interested in discussing your ${service.title} sprint.`
  )}`;

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8 2xl:px-12 lg:py-12 pb-28 sm:pb-20 transition-colors duration-200">
      <div className="mx-auto w-full max-w-7xl space-y-16 lg:space-y-24">

        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-10 lg:p-14 shadow-sm transition-colors duration-200 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
                <span className="w-1.5 h-1.5 rounded-full bg-red" />
                <span className="font-mono text-[11px] uppercase tracking-wider">{service.eyebrow}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 dark:border-white/10 bg-navy/5 dark:bg-white/10 px-3 py-1 text-xs font-semibold text-navy dark:text-cream">
                <LuClock size={12} />
                <span>{extras.turnaround} Sprint</span>
              </span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-navy dark:text-white leading-[1.08]">
              {service.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-700 dark:text-cream/80 leading-relaxed">
              {service.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red hover:bg-[#c80018] text-white px-6 py-3.5 text-sm sm:text-base font-semibold shadow-sm hover:shadow transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red"
              >
                <span>Start This Sprint</span>
                <AiOutlineArrowRight size={14} />
              </Link>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy/20 dark:border-white/20 bg-white dark:bg-white/[0.04] hover:bg-navy/5 dark:hover:bg-white/10 hover:border-navy dark:hover:border-cream text-navy dark:text-cream px-6 py-3.5 text-sm sm:text-base font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
              >
                <AiOutlineWhatsApp size={18} className="text-emerald-500" />
                <span>Discuss on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-navy/15 dark:border-white/10 aspect-[4/3] bg-navy/5 dark:bg-white/5 shadow-sm">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
        </section>

        {/* 2. PROBLEMS WE SOLVE & OUR ARCHITECTURAL SOLUTIONS */}
        <section className="grid gap-8 lg:grid-cols-2">
          {/* Problems */}
          <div className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-8 space-y-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-red/10 text-red flex items-center justify-center">
                <FiAlertCircle size={20} />
              </div>
              <div>
                <span className="text-xs uppercase font-mono font-bold text-red tracking-wider">The Bottlenecks</span>
                <h2 className="text-2xl font-bold text-navy dark:text-white">Problems We Solve</h2>
              </div>
            </div>

            <ul className="space-y-3 pt-2">
              {extras.problems.map((prob, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl border border-red-500/15 bg-red-500/5 text-xs sm:text-sm text-slate-700 dark:text-cream/90 leading-relaxed"
                >
                  <LuX size={15} className="text-red shrink-0 mt-0.5" />
                  <span>{prob}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 sm:p-8 space-y-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <LuLightbulb size={20} />
              </div>
              <div>
                <span className="text-xs uppercase font-mono font-bold text-emerald-600 dark:text-emerald-400 tracking-wider">
                  Our Architectural Approach
                </span>
                <h2 className="text-2xl font-bold text-navy dark:text-white">The Solution We Build</h2>
              </div>
            </div>

            <ul className="space-y-3 pt-2">
              {extras.solutions.map((sol, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl border border-emerald-500/15 bg-emerald-500/5 text-xs sm:text-sm text-slate-700 dark:text-cream/90 leading-relaxed"
                >
                  <LuCheck size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{sol}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. KEY DELIVERABLES & WHAT YOU RECEIVE */}
        <section className="space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
              <span className="w-1.5 h-1.5 rounded-full bg-red" />
              <span className="font-mono text-xs uppercase tracking-wider">Scope &amp; Artifacts</span>
            </div>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl text-navy dark:text-white tracking-tight">
              Sprint Deliverables &amp; What You Receive
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.deliverables.map((item, idx) => (
              <div
                key={item}
                className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 space-y-3 shadow-sm hover:border-navy dark:hover:border-cream/40 transition-colors"
              >
                <span className="font-mono text-xs font-bold text-red bg-red/10 dark:bg-red/20 px-2 py-0.5 rounded inline-block">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-bold text-navy dark:text-white">{item}</h3>
                <p className="text-xs text-slate-700 dark:text-cream/70 leading-relaxed">
                  Fully verified and tested to production standards with documentation and complete handover.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. TECHNOLOGY STACK */}
        <section className="space-y-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
              <span className="w-1.5 h-1.5 rounded-full bg-red" />
              <span className="font-mono text-xs uppercase tracking-wider">Tech Stack</span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-navy dark:text-white">
              Technologies &amp; Libraries Used
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {extras.techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] text-xs font-bold text-navy dark:text-cream inline-flex items-center gap-2 shadow-2xs"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-red" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </section>

        {/* 5. DEVELOPMENT PROCESS / SPRINT FLOW */}
        <section className="space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
              <span className="w-1.5 h-1.5 rounded-full bg-red" />
              <span className="font-mono text-xs uppercase tracking-wider">Sprint Flow</span>
            </div>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl text-navy dark:text-white tracking-tight">
              How This Sprint Progresses
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {service.process.map((step, i) => (
              <div
                key={step.title}
                className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 space-y-3 shadow-sm"
              >
                <div className="h-9 w-9 rounded-xl bg-red/10 text-red flex items-center justify-center font-mono font-bold text-xs">
                  0{i + 1}
                </div>
                <h3 className="text-lg font-bold text-navy dark:text-white">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-cream/70 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. DEDICATED SERVICE FAQS */}
        <section className="space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 dark:border-white/10 bg-[#FCEBE5]/60 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-navy dark:text-cream">
              <span className="w-1.5 h-1.5 rounded-full bg-red" />
              <span className="font-mono text-xs uppercase tracking-wider">Got Questions?</span>
            </div>
            <h2 className="mt-2 text-3xl font-extrabold text-navy dark:text-white tracking-tight">
              Frequently Asked Questions About {service.title}
            </h2>
          </div>

          <div className="space-y-3.5 max-w-4xl">
            {extras.faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#070b19] p-6 space-y-2 shadow-xs"
              >
                <h3 className="text-base sm:text-lg font-bold text-navy dark:text-white flex items-center gap-2.5">
                  <span className="text-red font-mono text-xs">Q{i + 1}.</span>
                  <span>{faq.question}</span>
                </h3>
                <p className="text-sm text-slate-700 dark:text-cream/80 leading-relaxed pl-6 pt-2 border-t border-navy/10 dark:border-white/10">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. SPRINT ENQUIRY CTA DECK */}
        <section className="rounded-3xl border border-navy/20 dark:border-white/10 bg-navy dark:bg-[#070b19] text-white p-8 sm:p-14 text-center max-w-4xl mx-auto space-y-6 shadow-sm relative overflow-hidden">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-cream">
            <div className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-navy">
              <RabbitMark size={10} badge={false} className="text-navy" />
            </div>
            <span className="font-mono uppercase tracking-wider">Sprint Kickoff</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Ready to start your {service.title} project?
          </h2>

          <p className="text-base text-cream/80 max-w-2xl mx-auto leading-relaxed">
            Reach out with your goals and timeline. We will review your requirements and provide an initial architectural proposal within 24 hours.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-red hover:bg-[#c80018] text-white px-7 py-3.5 text-sm sm:text-base font-semibold shadow-sm hover:shadow transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red"
            >
              <span>Submit Project Brief</span>
              <AiOutlineArrowRight size={14} />
            </Link>

            <TalkToRabbitButton className="w-full sm:w-auto">
              <span className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 text-white px-7 py-3.5 text-sm sm:text-base font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <LuSparkles size={16} className="text-cream" />
                <span>Ask Bitty For Pricing</span>
              </span>
            </TalkToRabbitButton>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-medium text-cream/70">
            <span>✓ Fixed Sprint Pricing</span>
            <span>✓ 100% Code &amp; IP Transfer</span>
            <span>✓ Senior Engineer Handover</span>
          </div>
        </section>

      </div>
    </main>
  );
}
