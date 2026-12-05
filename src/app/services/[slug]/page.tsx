import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findService, services } from '../../../data/content';
import TalkToRabbitButton from '../../../components/TalkToRabbitButton';
import JsonLd from '../../../components/JsonLd';
import { LuCheck, LuX, LuArrowLeft, LuSparkles } from 'react-icons/lu';
import { AiOutlineWhatsApp, AiOutlineArrowRight } from 'react-icons/ai';
import {
  AnimatedRays,
  PerspectiveGrid,
  AnimatedButton,
  LiquidButton,
  CornerButton,
  LineHoverLink,
  StaggerText,
  FlipText,
  HighlightGrid,
  FaqAccordion,
  type HighlightCell
} from '../../../components/vengeance';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bitnwit.com';

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

interface ServiceSeoAndDetail {
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  ctaLabel: string;
  relatedSlugs: string[];
  problems: string[];
  solutions: string[];
  techStack: string[];
  faqs: Array<{ question: string; answer: string }>;
}

const serviceDetails: Record<string, ServiceSeoAndDetail> = {
  'web-development': {
    seoTitle: 'Business Website Development Company in India | BITnWit',
    seoDescription:
      'Custom business websites, manufacturing catalogues, e-commerce websites, landing pages, and web applications built in India for growing companies.',
    keywords: [
      'website development company in India',
      'business website development',
      'website development for manufacturers',
      'custom website development',
      'ecommerce website development'
    ],
    ctaLabel: 'Get a Website for Your Business',
    relatedSlugs: ['ui-ux-design', 'seo-analytics', 'custom-code'],
    problems: [
      'An outdated or slow website makes an established business look less trustworthy to new buyers.',
      'Pages that break or feel cramped on mobile phones push visitors away before they call or enquire.',
      'Websites built with heavy plugins are hard to update and often break when plugins change.'
    ],
    solutions: [
      'Clean, fast business websites and product catalogues built for mobile phones first.',
      'Clear enquiry paths using WhatsApp buttons and simple contact forms that actually get seen.',
      'Structured Next.js and React builds that load quickly and stay easy for your team to maintain.'
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'MongoDB'],
    faqs: [
      {
        question: 'Can you build a website for our manufacturing company or B2B catalogue?',
        answer: 'Yes. We structure product specifications, categories, downloadable brochures, and direct WhatsApp/form enquiry buttons so industrial and SME buyers can contact your sales team easily.'
      },
      {
        question: 'Do you build e-commerce websites with Indian payment gateways?',
        answer: 'Yes. We build custom online stores and product catalogues with clean checkout flows and payment gateway integration tailored to what you sell.'
      },
      {
        question: 'Will we be able to update text, services, or blog posts later?',
        answer: 'Yes. We set up clean content management options so your team can update pages, products, or articles without needing a developer for every small edit.'
      }
    ]
  },
  'app-development': {
    seoTitle: 'Mobile App Development Company (Android, iOS & Flutter) | BITnWit',
    seoDescription:
      'Turn your app idea into a working Android and iOS mobile application with Flutter development, clean UI design, and backend APIs.',
    keywords: [
      'mobile app development company',
      'Flutter app development',
      'Android app development',
      'iOS app development',
      'custom mobile application development'
    ],
    ctaLabel: 'Discuss Your App Idea',
    relatedSlugs: ['ui-ux-design', 'custom-code', 'web-development'],
    problems: [
      'Building separate codebases for Android and iPhone from scratch increases budget and slows down updates.',
      'Skipping early screen prototypes often leads to expensive rework once coding begins.',
      'Mobile apps frequently fail users when backend APIs, login flows, or notifications are poorly planned.'
    ],
    solutions: [
      'Cross-platform Flutter development that serves both Android and iOS users from a unified codebase.',
      'Clickable screen flows reviewed with you early so navigation feels natural on a real phone.',
      'Reliable backend integration, user login, notifications, and app store submission guidance.'
    ],
    techStack: ['Flutter', 'React Native', 'TypeScript', 'Firebase', 'Node.js', 'REST APIs'],
    faqs: [
      {
        question: 'Should we choose Flutter or separate native apps?',
        answer: 'For most startups and growing businesses, Flutter lets you launch on both Android and iOS faster and maintain one codebase. We advise honestly if a project truly needs native code.'
      },
      {
        question: 'Do you help publish the app on Google Play Store and Apple App Store?',
        answer: 'Yes. We prepare store builds, assist with developer account requirements, and walk through store review guidelines with you.'
      },
      {
        question: 'Can you connect our mobile app to an existing website or admin panel?',
        answer: 'Yes. We build and connect shared APIs so your mobile app, website, and admin dashboard work from the same database.'
      }
    ]
  },
  'digital-marketing': {
    seoTitle: 'Digital Marketing Services for Small Businesses in India | BITnWit',
    seoDescription:
      'Practical digital marketing services including Meta Ads, Google Ads, social media management, and clear reporting for small businesses and SMEs.',
    keywords: [
      'digital marketing company in India',
      'digital marketing services for small businesses',
      'social media marketing services',
      'Meta Ads management',
      'Google Ads services'
    ],
    ctaLabel: 'Talk About Your Marketing',
    relatedSlugs: ['seo-analytics', 'web-development', 'branding-strategy'],
    problems: [
      'Ad budgets get wasted when ads send people to unclear homepages with no strong call to action.',
      'Social media posts without a content plan rarely turn followers into real customers.',
      'Vanity reports focused on likes or impressions hide whether campaigns actually brought enquiries.'
    ],
    solutions: [
      'Targeted Meta Ads and Google Ads campaigns focused on people actively looking for your products or services.',
      'Dedicated campaign landing pages written clearly so visitors convert into WhatsApp messages or form leads.',
      'Honest monthly reporting showing spend, enquiries, and what to improve next.'
    ],
    techStack: ['Meta Ads', 'Google Ads', 'Social Media Planning', 'Landing Pages', 'Conversion Tracking'],
    faqs: [
      {
        question: 'Do you manage both creative planning and ad setup?',
        answer: 'Yes. We handle campaign structure, audience targeting, ad copy, visual direction, and tracking setup together.'
      },
      {
        question: 'Can digital marketing work for B2B or manufacturing businesses?',
        answer: 'Yes. Search campaigns on Google and targeted LinkedIn or Meta lead forms work well for manufacturers and B2B services when the landing page clearly explains specifications and enquiry steps.'
      },
      {
        question: 'How do we know if our marketing spend is working?',
        answer: 'We connect form submissions, calls, and WhatsApp clicks to analytics tracking so reporting stays tied to real business enquiries.'
      }
    ]
  },
  'ui-ux-design': {
    seoTitle: 'Website & Mobile App UI/UX Design Services | BITnWit',
    seoDescription:
      'Clean UI/UX design services for websites, mobile apps, wireframes, interactive prototypes, and website redesigns built for real users.',
    keywords: [
      'UI UX design services',
      'website UI UX design',
      'mobile app UI UX design',
      'website redesign services'
    ],
    ctaLabel: 'Plan Your Website or App Design',
    relatedSlugs: ['web-development', 'app-development', 'branding-strategy'],
    problems: [
      'Crowded pages and unclear buttons confuse visitors and hurt trust within seconds.',
      'Products designed only for wide desktop monitors break or feel awkward on mobile phones.',
      'Inconsistent spacing, fonts, and buttons make software feel unfinished.'
    ],
    solutions: [
      'Simple page structures and wireframes that guide visitors smoothly from problem to enquiry.',
      'Mobile-first UI design tested across phone, tablet, and desktop screen sizes.',
      'Reusable design systems and Figma prototypes ready for clean frontend development.'
    ],
    techStack: ['Figma', 'Wireframing', 'Interactive Prototypes', 'Design Systems', 'WCAG AA Accessibility'],
    faqs: [
      {
        question: 'Can you redesign our existing website without rebuilding everything?',
        answer: 'Yes. We review where visitors drop off, simplify your layouts and copy, and deliver an updated design system your team or ours can implement smoothly.'
      },
      {
        question: 'Do we get editable design files?',
        answer: 'Yes. You receive full access to organized Figma files, components, colour tokens, and typography specs.'
      },
      {
        question: 'Do we see the design before development starts?',
        answer: 'Yes. You review wireframes and clickable screens first so changes happen early when they are quick and inexpensive.'
      }
    ]
  },
  'seo-analytics': {
    seoTitle: 'SEO & Analytics Services for Small Businesses | BITnWit',
    seoDescription:
      'Practical SEO audits, keyword mapping, technical SEO, local search setup, and Google Analytics tracking to help the right buyers find your business.',
    keywords: [
      'SEO services in India',
      'SEO company for small businesses',
      'technical SEO services',
      'local SEO services',
      'website SEO optimisation'
    ],
    ctaLabel: 'Get an SEO Audit',
    relatedSlugs: ['web-development', 'digital-marketing', 'blog'],
    problems: [
      'Potential buyers searching for your exact product or city cannot find your website on Google.',
      'Missing page titles, slow pages, duplicate headings, or broken sitemaps block search engines.',
      'Without proper analytics, businesses guess which pages or ads actually bring customers.'
    ],
    solutions: [
      'Thorough technical SEO audits covering indexing, headings, canonical links, schema, and page speed.',
      'Natural keyword mapping tailored to real customer searches across India and global markets.',
      'Clean Google Analytics 4 and Search Console setup with enquiry event tracking.'
    ],
    techStack: ['Google Search Console', 'Google Analytics 4', 'Schema.org JSON-LD', 'Technical SEO', 'Local SEO'],
    faqs: [
      {
        question: 'Can you guarantee #1 rankings on Google?',
        answer: 'No honest company can guarantee a specific Google rank. We guarantee clean technical foundations, helpful human-readable content, and search best practices that build steady visibility.'
      },
      {
        question: 'Do you help local businesses and manufacturers rank in specific regions?',
        answer: 'Yes. We structure service and regional pages cleanly and optimize your Google Business presence without creating spammy thin pages.'
      },
      {
        question: 'Will our current search visibility stay safe if we update our website?',
        answer: 'Yes. We audit existing URLs, preserve key links, and configure proper redirects when restructuring pages.'
      }
    ]
  },
  'ai-integration': {
    seoTitle: 'AI Chatbot & Business Workflow Automation Services | BITnWit',
    seoDescription:
      'Spend less time on repetitive manual tasks with custom website AI chatbots, workflow automation, and practical AI integrations for your business.',
    keywords: [
      'AI automation services',
      'AI chatbot development',
      'business workflow automation',
      'custom AI solutions'
    ],
    ctaLabel: 'Explore AI for Your Team',
    relatedSlugs: ['custom-code', 'web-development', 'app-development'],
    problems: [
      'Teams lose hours every week answering the same customer questions across chat, email, and calls.',
      'Moving enquiry data manually between web forms, spreadsheets, and messaging apps creates errors.',
      'Generic AI bots that make up wrong answers hurt customer trust.'
    ],
    solutions: [
      'Helpful website chatbots grounded in your approved pricing, product details, and FAQs.',
      'Automated workflows connecting forms, CRM updates, notifications, and document processing.',
      'Clear escalation rules so visitors reach a real person on WhatsApp or phone whenever needed.'
    ],
    techStack: ['OpenAI API', 'Anthropic Claude', 'Custom Chatbots', 'Document Search', 'API Webhooks'],
    faqs: [
      {
        question: 'Does a website chatbot replace our support team?',
        answer: 'No. It handles repetitive everyday questions and gathers basic project details so your team can focus on genuine customer conversations.'
      },
      {
        question: 'Is our company information kept private?',
        answer: 'Yes. We connect private business knowledge using API configurations designed not to train public models on your internal documents.'
      },
      {
        question: 'Can AI tools connect to our existing forms or WhatsApp workflow?',
        answer: 'Yes. We build clean integrations that route qualified enquiries straight into WhatsApp, email, or your admin dashboard.'
      }
    ]
  },
  'custom-code': {
    seoTitle: 'Custom Software, Admin Panel & CRM Development | BITnWit',
    seoDescription:
      'Custom software development for growing businesses in India: bespoke admin panels, dashboards, CRMs, internal tools, and API integrations.',
    keywords: [
      'custom software development company',
      'business management software',
      'custom CRM development',
      'admin dashboard development'
    ],
    ctaLabel: 'Discuss Custom Software',
    relatedSlugs: ['web-development', 'ai-integration', 'app-development'],
    problems: [
      'Running orders, inventory, or customer records across disconnected spreadsheets becomes chaotic as a team grows.',
      'Off-the-shelf SaaS software forces your staff to change how they work or pay per-seat fees forever.',
      'Manual data re-entry between billing, forms, and internal tools slows daily operations.'
    ],
    solutions: [
      'Tailor-made admin dashboards, order trackers, and custom CRMs designed around your exact rules.',
      'Role-based logins so staff, managers, and admins only see what they need.',
      'Reliable APIs connecting databases, payment systems, and existing software.'
    ],
    techStack: ['Node.js', 'Python', 'TypeScript', 'PostgreSQL', 'MongoDB', 'REST APIs'],
    faqs: [
      {
        question: 'When should a business build custom software instead of using off-the-shelf tools?',
        answer: 'When standard tools force awkward workarounds or when you are paying for multiple subscriptions that still leave your team copying data manually in spreadsheets.'
      },
      {
        question: 'Can you build an internal dashboard for our manufacturing or operations team?',
        answer: 'Yes. We design clean, role-based portals for tracking orders, enquiries, inventory, and team workflows.'
      },
      {
        question: 'Do we keep full source code of custom software?',
        answer: 'Yes. All source code, database schemas, and documentation are handed over cleanly to your organization.'
      }
    ]
  },
  'branding-strategy': {
    seoTitle: 'Logo Design & Business Branding Services in India | BITnWit',
    seoDescription:
      'Give your business a clear identity with custom logo design, brand colours, typography systems, messaging, and practical brand guidelines.',
    keywords: [
      'branding agency in India',
      'logo design services',
      'brand identity design',
      'business branding services'
    ],
    ctaLabel: 'Build Your Brand Identity',
    relatedSlugs: ['ui-ux-design', 'web-development', 'digital-marketing'],
    problems: [
      'Mismatched logos, colours, and fonts across packaging, social posts, and website weaken credibility.',
      'Complicated marketing slogans fail to tell customers what your company actually does.',
      'Small teams waste time recreating graphics because there is no simple brand starter guide.'
    ],
    solutions: [
      'Memorable logos, clear colour tokens, and readable font pairings designed for both digital and print.',
      'Straightforward positioning and messaging written in plain language your customers remember.',
      'Practical brand guidelines and asset folders your team can actually use every day.'
    ],
    techStack: ['Vector Logo Marks', 'Colour & Type Systems', 'Brand Guidelines', 'Social & Web Assets'],
    faqs: [
      {
        question: 'What files do we receive after logo and brand design?',
        answer: 'You receive clean vector source files (SVG/PDF) plus high-resolution PNG exports ready for websites, signage, social media, and print.'
      },
      {
        question: 'Can you refresh an older company logo without losing recognition?',
        answer: 'Yes. We regularly modernize existing marks, tighten spacing, and pair them with clean colours and typography so your brand stays recognizable.'
      },
      {
        question: 'Can branding and website design be done together?',
        answer: 'Yes. Pairing branding with website UI/UX keeps your visual identity and website consistent from day one.'
      }
    ]
  }
};

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = findService(params.slug);
  const detail = service ? serviceDetails[service.slug] : undefined;
  if (!service || !detail) return {};

  return {
    title: detail.seoTitle,
    description: detail.seoDescription,
    keywords: detail.keywords,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} — ${service.headline}`,
      description: detail.seoDescription,
      images: [{ url: service.image, alt: service.imageAlt }]
    }
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = findService(params.slug);
  const detail = service ? serviceDetails[service.slug] : undefined;
  if (!service || !detail) notFound();

  const deliverableCells: HighlightCell[] = service.deliverables.map((item, idx) => ({
    id: `del-${idx}`,
    index: `0${idx + 1}`,
    eyebrow: 'Included',
    title: item,
    description: 'Reviewed with you before launch and handed over cleanly.'
  }));

  const processCells: HighlightCell[] = service.process.map((step, i) => ({
    id: `proc-${i}`,
    index: `0${i + 1}`,
    eyebrow: 'Step',
    title: step.title,
    description: step.description
  }));

  const relatedServices = detail.relatedSlugs
    .map((slug) => findService(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const whatsappHref = `https://wa.me/918949728810?text=${encodeURIComponent(
    `Hi BITnWit! I would like to discuss ${service.title} for my business.`
  )}`;

  const serviceJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services` },
        { '@type': 'ListItem', position: 3, name: service.title, item: `${siteUrl}/services/${service.slug}` }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: detail.seoDescription,
      provider: { '@id': `${siteUrl}/#organization` },
      areaServed: ['India', 'Worldwide'],
      url: `${siteUrl}/services/${service.slug}`
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: detail.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer }
      }))
    }
  ];

  return (
    <main className="min-h-screen overflow-x-clip transition-colors duration-200">
      <JsonLd data={serviceJsonLd} />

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

            <span className="font-mono text-xs font-semibold text-[#D7263D] uppercase tracking-wider">
              {service.title}
            </span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#D7263D] uppercase">
                <span className="h-[2px] w-6 bg-[#D7263D]" />
                <span>{service.eyebrow}</span>
              </div>

              <h1 className="font-display hero-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[#14213D] dark:text-white leading-[1.06]">
                <StaggerText text={service.headline} />
              </h1>

              <p className="text-base sm:text-xl text-slate-700 dark:text-[#F4EEE1]/80 leading-relaxed max-w-xl">
                {service.description}
              </p>

              <p className="text-sm text-slate-600 dark:text-[#F4EEE1]/70 border-l-2 border-[#D7263D] pl-4">
                <strong className="text-[#14213D] dark:text-white">Ideal for:</strong> {service.whoNeedsIt}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <AnimatedButton href="/contact">
                  <span>{detail.ctaLabel}</span>
                  <AiOutlineArrowRight size={15} />
                </AnimatedButton>

                <LiquidButton href={whatsappHref} external>
                  <AiOutlineWhatsApp size={17} />
                  <span>Message on WhatsApp</span>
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
        {/* PROBLEMS & SOLUTIONS */}
        <section className="grid lg:grid-cols-2 gap-12 lg:divide-x lg:divide-[#14213D]/15 dark:lg:divide-white/15 border-y border-[#14213D]/15 dark:border-white/15 py-12">
          <div className="lg:pr-10 space-y-6">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
                Common Problems
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#14213D] dark:text-white">
                What holds businesses back
              </h2>
            </div>

            <ul className="divide-y divide-[#14213D]/10 dark:divide-white/10">
              {detail.problems.map((prob, i) => (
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
                How We Help
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#14213D] dark:text-white">
                What we focus on
              </h2>
            </div>

            <ul className="divide-y divide-[#14213D]/10 dark:divide-white/10">
              {detail.solutions.map((sol, i) => (
                <li key={i} className="flex items-start gap-3 py-4 text-sm sm:text-base text-slate-700 dark:text-[#F4EEE1]/85 leading-relaxed">
                  <LuCheck size={16} className="mt-1 shrink-0 text-[#D7263D]" />
                  <span>{sol}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* WHAT WE PROVIDE */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
              Deliverables
            </span>
            <h2 className="text-3xl font-extrabold sm:text-4xl text-[#14213D] dark:text-white">
              What we provide in {service.title}
            </h2>
          </div>

          <HighlightGrid cells={deliverableCells} columns={4} />
        </section>

        {/* TOOLS USED */}
        <section className="border-y border-[#14213D]/15 dark:border-white/15 py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
              Tools &amp; Platforms
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#14213D] dark:text-white">
              Common technologies we work with
            </h2>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {detail.techStack.map((tech) => (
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

        {/* HOW IT WORKS */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
              Process
            </span>
            <h2 className="text-3xl font-extrabold sm:text-4xl text-[#14213D] dark:text-white">
              How a {service.title} project moves forward
            </h2>
          </div>

          <HighlightGrid cells={processCells} columns={3} />
        </section>

        {/* RELATED SERVICES (INTERNAL LINKING) */}
        {relatedServices.length > 0 && (
          <section className="space-y-6 border-t border-[#14213D]/15 dark:border-white/15 pt-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
              Related Services
            </span>
            <div className="grid sm:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <div key={rel.slug} className="space-y-2">
                  <LineHoverLink href={`/services/${rel.slug}`} className="text-lg font-bold">
                    <span>{rel.title}</span>
                    <AiOutlineArrowRight size={13} />
                  </LineHoverLink>
                  <p className="text-xs text-slate-600 dark:text-[#F4EEE1]/70 leading-relaxed">
                    {rel.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FAQS */}
        <section className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
              Questions
            </span>
            <h2 className="text-3xl font-extrabold text-[#14213D] dark:text-white">
              Frequently asked questions about {service.title}
            </h2>
          </div>

          <FaqAccordion
            items={detail.faqs.map((f, i) => ({
              id: `svc-faq-${i}`,
              question: f.question,
              answer: f.answer
            }))}
          />
        </section>
      </div>

      {/* CTA */}
      <PerspectiveGrid className="bg-[#0B0B0C] dark:bg-[#14213D]/35 text-white border-y border-white/12 py-20 text-center">
        <div className="mx-auto max-w-3xl px-4 space-y-6">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#D7263D]">
            Next Step
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
            <FlipText>{detail.ctaLabel}</FlipText>
          </h2>
          <p className="text-base text-[#F4EEE1]/80 max-w-xl mx-auto">
            Share a short note about what you need. We will reply clearly with next steps and scope options.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <AnimatedButton href="/contact">
              <span>{detail.ctaLabel}</span>
              <AiOutlineArrowRight size={15} />
            </AnimatedButton>
            <TalkToRabbitButton>
              <CornerButton className="border-white/25 text-white">
                <LuSparkles size={14} className="text-[#D7263D]" />
                <span>Ask Bitty a Question</span>
              </CornerButton>
            </TalkToRabbitButton>
          </div>
        </div>
      </PerspectiveGrid>
    </main>
  );
}
