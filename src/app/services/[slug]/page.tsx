import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findService, services } from '../../../data/content';
import TalkToRabbitButton from '../../../components/TalkToRabbitButton';
import { LuCheck, LuClock, LuX, LuArrowLeft, LuSparkles } from 'react-icons/lu';
import { AiOutlineWhatsApp, AiOutlineArrowRight } from 'react-icons/ai';
import {
  AnimatedRays,
  PerspectiveGrid,
  AnimatedButton,
  LiquidButton,
  CornerButton,
  StaggerText,
  FlipText,
  HighlightGrid,
  FaqAccordion,
  type HighlightCell
} from '../../../components/vengeance';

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
    problems: ['Fragmented workflows and manual overhead.', 'Slow legacy UX.', 'Missing analytics.'],
    solutions: ['Milestone-driven engineering.', 'Sub-second modern stack.', 'Full IP transfer.'],
    techStack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Node.js'],
    turnaround: '3–6 weeks',
    faqs: [
      {
        question: 'How do we get started?',
        answer: 'Message us on WhatsApp or via our project form for a free 20-minute scoping call and written sprint estimate.'
      }
    ]
  };

  const deliverableCells: HighlightCell[] = service.deliverables.map((item, idx) => ({
    id: `del-${idx}`,
    index: `0${idx + 1}`,
    eyebrow: 'Verified Output',
    title: item,
    description: 'Tested to production standards with documentation and clean repository handover.'
  }));

  const processCells: HighlightCell[] = service.process.map((step, i) => ({
    id: `proc-${i}`,
    index: `0${i + 1}`,
    eyebrow: 'Sprint Phase',
    title: step.title,
    description: step.description
  }));

  const whatsappHref = `https://wa.me/918949728810?text=${encodeURIComponent(
    `Hi BITnWIT! I am interested in discussing your ${service.title} sprint.`
  )}`;

  return (
    <main className="min-h-screen overflow-x-clip transition-colors duration-200">
      {/* BORDERLESS HERO */}
      <AnimatedRays className="border-b border-[#14213D]/14 dark:border-white/12">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-16 lg:pb-24">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#14213D]/12 dark:border-white/12 pb-5">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-[#F4EEE1]/70 hover:text-[#D7263D] transition-colors"
            >
              <LuArrowLeft size={14} />
              <span>All Services</span>
            </Link>

            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#14213D] dark:text-[#F4EEE1]">
              <LuClock size={13} className="text-[#D7263D]" />
              <span>{extras.turnaround} Sprint</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
                <span className="h-[2px] w-6 bg-[#D7263D]" />
                <span>{service.eyebrow}</span>
              </div>

              <h1 className="font-display hero-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[#14213D] dark:text-white leading-[1.06]">
                <StaggerText text={service.title} />
              </h1>

              <p className="text-base sm:text-xl text-slate-700 dark:text-[#F4EEE1]/80 leading-relaxed max-w-xl">
                {service.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <AnimatedButton href="/contact">
                  <span>Start This Sprint</span>
                  <AiOutlineArrowRight size={15} />
                </AnimatedButton>

                <LiquidButton href={whatsappHref} external>
                  <AiOutlineWhatsApp size={17} />
                  <span>Discuss on WhatsApp</span>
                </LiquidButton>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-[#14213D]/5 dark:bg-white/5">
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
        </div>
      </AnimatedRays>

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 space-y-24 lg:space-y-28 py-20 lg:py-24">
        {/* PROBLEMS VS SOLUTIONS — OPEN HAIRLINE LEDGER (NO CARD BOXES) */}
        <section className="grid lg:grid-cols-2 gap-12 lg:divide-x lg:divide-[#14213D]/15 dark:lg:divide-white/15 border-y border-[#14213D]/15 dark:border-white/15 py-12">
          <div className="lg:pr-10 space-y-6">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
                The Bottlenecks
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#14213D] dark:text-white">
                Problems we eliminate
              </h2>
            </div>

            <ul className="divide-y divide-[#14213D]/10 dark:divide-white/10">
              {extras.problems.map((prob, i) => (
                <li key={i} className="flex items-start gap-3 py-4 text-sm sm:text-base text-slate-700 dark:text-[#F4EEE1]/85 leading-relaxed">
                  <LuX size={16} className="mt-1 shrink-0 text-[#D7263D]" />
                  <span>{prob}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:pl-10 space-y-6">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#14213D] dark:text-[#F4EEE1]/70">
                Architectural Approach
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#14213D] dark:text-white">
                The solution we ship
              </h2>
            </div>

            <ul className="divide-y divide-[#14213D]/10 dark:divide-white/10">
              {extras.solutions.map((sol, i) => (
                <li key={i} className="flex items-start gap-3 py-4 text-sm sm:text-base text-slate-700 dark:text-[#F4EEE1]/85 leading-relaxed">
                  <LuCheck size={16} className="mt-1 shrink-0 text-[#D7263D]" />
                  <span>{sol}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* DELIVERABLES — HIGHLIGHT GRID */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
              Scope &amp; Artifacts
            </span>
            <h2 className="text-3xl font-extrabold sm:text-4xl text-[#14213D] dark:text-white">
              What you receive at handover
            </h2>
          </div>

          <HighlightGrid cells={deliverableCells} columns={4} />
        </section>

        {/* TECH STACK STRIP */}
        <section className="border-y border-[#14213D]/15 dark:border-white/15 py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
              Core Stack
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#14213D] dark:text-white">
              Technologies used
            </h2>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {extras.techStack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm font-bold text-[#14213D] dark:text-[#F4EEE1]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#D7263D]" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </section>

        {/* PROCESS — HIGHLIGHT GRID */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
              Sprint Flow
            </span>
            <h2 className="text-3xl font-extrabold sm:text-4xl text-[#14213D] dark:text-white">
              How this sprint progresses
            </h2>
          </div>

          <HighlightGrid cells={processCells} columns={3} />
        </section>

        {/* SERVICE FAQS */}
        <section className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
              FAQ
            </span>
            <h2 className="text-3xl font-extrabold text-[#14213D] dark:text-white">
              Questions about {service.title}
            </h2>
          </div>

          <FaqAccordion
            items={extras.faqs.map((f, i) => ({
              id: `svc-faq-${i}`,
              question: f.question,
              answer: f.answer
            }))}
          />
        </section>
      </div>

      {/* DARK CONVERSION BAND */}
      <PerspectiveGrid className="bg-[#0B0B0C] dark:bg-[#14213D]/35 text-white border-y border-white/12 py-20 text-center">
        <div className="mx-auto max-w-3xl px-4 space-y-6">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
            Sprint Kickoff
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
            <FlipText>{`Start your ${service.title} sprint.`}</FlipText>
          </h2>
          <p className="text-base text-[#F4EEE1]/80 max-w-xl mx-auto">
            Share your brief and receive a written architectural scope within 24 hours.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <AnimatedButton href="/contact">
              <span>Submit Project Brief</span>
              <AiOutlineArrowRight size={15} />
            </AnimatedButton>
            <TalkToRabbitButton>
              <CornerButton className="border-white/25 text-white">
                <LuSparkles size={14} className="text-[#D7263D]" />
                <span>Ask Bitty for Estimate</span>
              </CornerButton>
            </TalkToRabbitButton>
          </div>
        </div>
      </PerspectiveGrid>
    </main>
  );
}
