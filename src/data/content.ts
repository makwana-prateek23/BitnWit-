export type Service = {
  slug: string;
  title: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  eyebrow: string;
  problemSolved: string;
  whoNeedsIt: string;
  deliverables: string[];
  process: { title: string; description: string }[];
};

const serviceRows: [
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string[]
][] = [
  [
    'web-development',
    'Web Development',
    'A better website for your business.',
    'We build fast, reliable business websites, e-commerce stores, landing pages, and custom web apps that make it easy for customers to understand what you do and reach out.',
    '/services/web-development-v2.png',
    'Bitty the BITnWit mascot building a business website',
    'Business websites & web apps',
    'Outdated, slow websites make good businesses look unprofessional and cost them enquiries.',
    'Startups, SMEs, manufacturers, and service companies that want a clear website customers trust.',
    [
      'Business websites and product catalogues',
      'Online stores and e-commerce checkouts',
      'Focused landing pages for campaigns',
      'Custom web applications and ongoing maintenance'
    ]
  ],
  [
    'app-development',
    'Mobile App Development',
    'Turn your idea into an app.',
    'We design and build Android and iOS mobile apps using Flutter and modern native tools—helping you go from an early concept to a working app in customers’ hands.',
    '/services/app-development-v2.png',
    'Bitty working on Android and iOS mobile app screens',
    'Android, iOS & Flutter apps',
    'Building and maintaining two separate apps for Android and iPhone often doubles time and budget.',
    'Founders launching a new product and established businesses bringing services to mobile users.',
    [
      'Android and iOS app development',
      'Cross-platform Flutter builds',
      'Mobile app UI design and user flows',
      'Backend API integration and post-launch support'
    ]
  ],
  [
    'digital-marketing',
    'Digital Marketing',
    'Get your business in front of the right people.',
    'We run clear, practical campaigns across social media, Meta Ads, and Google Ads so your budget reaches people who are actually looking for what you offer.',
    '/services/digital-marketing.png',
    'Digital marketing campaign plan and reporting visual',
    'Social media & paid ads',
    'Spending money on ads without clear messaging or tracking often brings clicks instead of genuine enquiries.',
    'Local businesses, manufacturers, D2C brands, and service teams looking for steady leads.',
    [
      'Social media management and content planning',
      'Meta Ads and Google Ads campaign setup',
      'Landing page and message alignment',
      'Clear monthly reporting focused on enquiries'
    ]
  ],
  [
    'ui-ux-design',
    'UI/UX Design',
    'Make every interaction easier.',
    'We design clean, easy-to-follow websites and mobile apps with clickable prototypes and organized design systems so users never feel confused.',
    '/services/ui-ux-design.png',
    'Website and mobile app UI/UX wireframes and design boards',
    'Websites, apps & prototypes',
    'Cluttered pages and confusing navigation make visitors leave before they ever contact you or sign up.',
    'Teams launching a new app, redesigning an older website, or preparing designs for developers.',
    [
      'Website and mobile app UI/UX design',
      'Wireframes and clickable Figma prototypes',
      'Website redesigns for better clarity',
      'Reusable UI components and design systems'
    ]
  ],
  [
    'seo-analytics',
    'SEO & Analytics',
    'Help the right people find you.',
    'We fix technical website issues, organize pages around real customer searches, and set up simple analytics so you can see where your visitors and leads come from.',
    '/services/seo-analytics.png',
    'Search engine optimization and analytics review graphic',
    'Search visibility & tracking',
    'Even a great website struggles to grow if search engines cannot read it properly or if nobody tracks what works.',
    'Small businesses, B2B suppliers, and growing brands that want steady organic search traffic.',
    [
      'Full website SEO audits',
      'Keyword research and page mapping',
      'On-page and technical SEO improvements',
      'Google Analytics and Search Console setup'
    ]
  ],
  [
    'ai-integration',
    'AI & Automation',
    'Spend less time on repetitive tasks.',
    'We build practical AI chatbots, workflow automations, and custom assistants connected to your own documents and tools—saving your team hours of manual work.',
    '/services/ai-integration-v2.png',
    'Bitty connecting AI chatbots and business workflow automation tools',
    'Practical AI tools & chatbots',
    'Teams spend hours replying to the same customer questions or moving details manually between spreadsheets and tools.',
    'Service businesses and operations teams ready to automate routine support and admin work safely.',
    [
      'Custom website AI chatbots trained on your FAQ and info',
      'Business workflow automation between apps',
      'AI search across company documents and PDFs',
      'Human handoff rules so your team stays in control'
    ]
  ],
  [
    'custom-code',
    'Custom Software',
    'Software that works the way you do.',
    'When off-the-shelf software does not match how your business runs, we build tailored admin panels, dashboards, CRMs, and APIs built around your daily workflow.',
    '/services/custom-code.png',
    'Custom business dashboard and software architecture visual',
    'Dashboards, CRMs & APIs',
    'Managing orders, inventory, and teams across scattered spreadsheets slows work down and invites mistakes.',
    'Manufacturing units, logistics teams, and growing companies that need internal tools built for their exact process.',
    [
      'Custom admin panels and internal dashboards',
      'Business management and CRM systems',
      'Custom APIs and payment or ERP integrations',
      'Documentation and clean code handover'
    ]
  ],
  [
    'branding-strategy',
    'Branding & Strategy',
    'Give your business a clear identity.',
    'We create logos, visual systems, messaging, and practical brand guidelines so your website, social channels, and print materials look cohesive and trustworthy.',
    '/services/branding-strategy-v2.png',
    'Bitty presenting a clean logo and brand identity system',
    'Logos, visual identity & guidelines',
    'Inconsistent colours, mismatched posts, and unclear messaging make a growing business hard to remember.',
    'New companies launching their brand and established SMEs updating how they present themselves.',
    [
      'Logo design and brand marks',
      'Colour palette and typography systems',
      'Clear positioning and messaging',
      'Practical brand guidelines for your team'
    ]
  ]
];

export const services: Service[] = serviceRows.map(
  ([slug, title, headline, description, image, imageAlt, eyebrow, problemSolved, whoNeedsIt, deliverables]) => ({
    slug,
    title,
    headline,
    description,
    image,
    imageAlt,
    eyebrow,
    problemSolved,
    whoNeedsIt,
    deliverables,
    process: [
      { title: 'Understand', description: 'We listen to your goals, review how your customers buy, and agree on a clear plan.' },
      { title: 'Build', description: 'We design and build in steady steps, sharing progress you can click through and test.' },
      { title: 'Launch', description: 'We test carefully, publish to your domain, and hand everything over cleanly.' }
    ]
  })
);

export type Project = {
  slug: string;
  title: string;
  projectType: 'Live Internal Product' | 'Product Concept' | 'Sample Solution';
  category: string;
  year: string;
  summary: string;
  image: string;
  imageAlt: string;
  challenge: string;
  approach: string;
  whatWeBuilt: string;
  solution: string;
  features: string[];
  techUsed: string[];
  results: string[];
  services: string[];
  liveUrl?: string;
};

type RawProject = Omit<Project, 'solution'>;

const rawProjects: RawProject[] = [
  {
    slug: 'resume-iq',
    title: 'ResumeIQ: Intelligent Resume Workspace',
    projectType: 'Live Internal Product',
    category: 'Web App & AI Product',
    year: '2026',
    summary:
      'An internal BITnWit web product that helps job seekers upload a resume, compare it against a job description, edit cleanly in a live workspace, and export an ATS-friendly file.',
    image: '/work-resume-iq.png',
    imageAlt: 'ResumeIQ interface showing resume analysis and structured editing blocks',
    challenge:
      'Job seekers often maintain messy resume drafts across different files and receive vague advice without knowing which skills or keywords are missing for a specific role.',
    approach:
      'We mapped a single straightforward workflow: upload an existing PDF or DOCX, inspect missing role terms side by side, edit in place, and download a clean final version.',
    whatWeBuilt:
      'A full Next.js web application with document text extraction, job-description comparison, live inline resume editing, and export to PDF or Word.',
    features: [
      'PDF and DOCX resume upload and parsing',
      'Job-description keyword comparison and match feedback',
      'Live editable resume builder with instant preview',
      'One-click PDF and Word document export'
    ],
    techUsed: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Document Parsing', 'AI Text Analysis'],
    results: [
      'Live and publicly accessible at resume-iq-nine-ruby.vercel.app',
      'Replaces disconnected editing tools with one guided workflow'
    ],
    services: ['UI/UX Design', 'Web Development', 'AI & Automation'],
    liveUrl: 'https://resume-iq-nine-ruby.vercel.app/'
  },
  {
    slug: 'service-website',
    title: 'Manufacturer & Service Business Website Concept',
    projectType: 'Product Concept',
    category: 'Web Development',
    year: '2026',
    summary:
      'A conversion-focused website structure designed for Indian SMEs, manufacturers, and B2B service providers to turn visitors into clear WhatsApp and form enquiries.',
    image: '/services/web-development-v2.png',
    imageAlt: 'Website layout concept built for service and manufacturing companies',
    challenge:
      'Many capable manufacturers and service companies rely on outdated brochure websites that are difficult to read on mobile phones and lack clear enquiry paths.',
    approach:
      'We stripped out unnecessary marketing clutter, organized products and capabilities in plain English, and placed direct WhatsApp and form enquiries where buyers expect them.',
    whatWeBuilt:
      'A modular, mobile-first Next.js website template with structured product pages, technical SEO metadata, and fast enquiry forms.',
    features: [
      'Mobile-friendly service and product catalogue layout',
      'Direct WhatsApp and email enquiry routing',
      'Structured SEO headings and meta tags',
      'Simple content editing structure'
    ],
    techUsed: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    results: [
      'Internal reference architecture used to scope client SME websites quickly'
    ],
    services: ['Web Development', 'UI/UX Design', 'SEO & Analytics']
  },
  {
    slug: 'app-concept',
    title: 'Mobile Product MVP Prototype',
    projectType: 'Product Concept',
    category: 'Mobile App Development',
    year: '2026',
    summary:
      'A mobile-first prototype designed to let founders test core customer flows on Android and iOS before committing budget to a full backend build.',
    image: '/services/app-development-v2.png',
    imageAlt: 'Cross-platform mobile application screens and prototype concept',
    challenge:
      'Early-stage teams often spend months building every planned screen before validating whether real users understand the core product flow.',
    approach:
      'We narrowed the scope to the primary user journey, designed clean touch-friendly screens, and built a clickable prototype suitable for real user feedback.',
    whatWeBuilt:
      'An interactive cross-platform mobile UI concept covering onboarding, primary task flow, and simple account management.',
    features: [
      'Touch-friendly mobile navigation for Android and iOS',
      'Focused single-journey MVP screen flow',
      'Reusable UI component patterns ready for Flutter'
    ],
    techUsed: ['Flutter UI Patterns', 'Figma', 'Interactive Prototyping'],
    results: [
      'Demonstrates BITnWit’s prototype-first approach before full engineering'
    ],
    services: ['Mobile App Development', 'UI/UX Design']
  },
  {
    slug: 'ai-support-workflow',
    title: 'AI Customer Query Assistant Workflow',
    projectType: 'Sample Solution',
    category: 'AI & Automation',
    year: '2026',
    summary:
      'A structured website assistant workflow (similar to Bitty on BITnWit) that answers common visitor questions from approved company information and hands off to WhatsApp when human help is needed.',
    image: '/services/ai-integration-v2.png',
    imageAlt: 'Automated AI customer support and human handoff workflow visual',
    challenge:
      'Small teams repeatedly answer the same questions about pricing, timelines, and services while missing enquiries sent outside working hours.',
    approach:
      'Instead of an open-ended chatbot that guesses answers, we built a bounded knowledge flow that replies only from verified business info and offers a direct WhatsApp handoff.',
    whatWeBuilt:
      'A lightweight conversational widget with quick-reply prompts, approved FAQ responses, and direct WhatsApp escalation.',
    features: [
      'Quick-action topic prompts for common questions',
      'Approved answers with no made-up pricing or promises',
      'One-click escalation to WhatsApp or phone call'
    ],
    techUsed: ['React', 'TypeScript', 'Structured Knowledge Base'],
    results: [
      'Live on BITnWit’s own website as Bitty, the White Rabbit guide'
    ],
    services: ['AI & Automation', 'Custom Software']
  },
  {
    slug: 'growth-campaign-system',
    title: 'Lead Generation & Tracking Setup',
    projectType: 'Sample Solution',
    category: 'Digital Marketing',
    year: '2026',
    summary:
      'A connected landing page, ad campaign structure, and conversion tracking framework designed to show business owners which campaigns actually generate enquiries.',
    image: '/services/digital-marketing.png',
    imageAlt: 'Digital marketing and analytics tracking workflow illustration',
    challenge:
      'Businesses often run social or search ads without tracking which ads lead to real phone calls or form submissions.',
    approach:
      'We align ad copy with dedicated landing pages and connect clean event tracking so reporting shows real enquiries instead of vanity clicks.',
    whatWeBuilt:
      'A blueprint pairing focused campaign landing pages with analytics event tracking and clear monthly reporting.',
    features: [
      'Message-matched ad and landing page structure',
      'Enquiry and click-to-WhatsApp event tracking',
      'Simple monthly summary tied to leads'
    ],
    techUsed: ['Google Analytics 4', 'Google Tag Manager', 'Meta & Google Ads'],
    results: [
      'Standard setup blueprint used for BITnWit digital marketing engagements'
    ],
    services: ['Digital Marketing', 'SEO & Analytics']
  },
  {
    slug: 'brand-launch-system',
    title: 'SME Brand Identity Kit',
    projectType: 'Product Concept',
    category: 'Branding & Strategy',
    year: '2026',
    summary:
      'A focused brand identity system covering logo variations, colour palette, typography, and digital templates for businesses stepping online seriously.',
    image: '/services/branding-strategy-v2.png',
    imageAlt: 'Brand identity toolkit with colour system and visual direction',
    challenge:
      'Growing businesses frequently use mismatched logos, colours, and fonts across invoices, packaging, social posts, and their website.',
    approach:
      'We focus on a practical set of rules a small team can actually follow—clear colours, readable fonts, and ready-to-use logo files.',
    whatWeBuilt:
      'A compact brand guidelines starter kit built for digital and print consistency.',
    features: [
      'Primary, secondary, and icon-only logo formats',
      'Accessible web and print colour codes',
      'Simple typography and usage guidelines'
    ],
    techUsed: ['Vector Design', 'Design Tokens', 'Brand Guidelines'],
    results: [
      'Demonstrates BITnWit’s practical approach to business branding'
    ],
    services: ['Branding & Strategy', 'UI/UX Design']
  },
  {
    slug: 'operations-dashboard',
    title: 'Internal Operations & Admin Console',
    projectType: 'Live Internal Product',
    category: 'Custom Software',
    year: '2026',
    summary:
      'The custom-built BITnWit admin panel powering leads, services, projects, blog articles, SEO settings, and media management without relying on bloated third-party CMS plugins.',
    image: '/services/custom-code.png',
    imageAlt: 'Custom operations dashboard and admin panel architecture',
    challenge:
      'Managing enquiries, case studies, blog articles, and SEO metadata across static spreadsheets makes day-to-day updates slow.',
    approach:
      'We built a clean, role-protected dashboard directly inside the Next.js and MongoDB stack so content and incoming enquiries live in one place.',
    whatWeBuilt:
      'A custom-coded admin workspace with authentication, lead tracking, blog/service editors, and SEO metadata controls.',
    features: [
      'Protected admin login and session handling',
      'Lead and enquiry management table',
      'Built-in blog, project, service, and SEO editors'
    ],
    techUsed: ['Next.js', 'TypeScript', 'MongoDB', 'REST APIs'],
    results: [
      'Powering BITnWit’s own website administration and enquiry capture'
    ],
    services: ['Custom Software', 'Web Development']
  }
];

export const projects: Project[] = rawProjects.map((item) => ({
  ...item,
  solution: `${item.approach} ${item.whatWeBuilt}`
}));

export const team = [
  {
    name: 'Sandeep Kumar',
    role: 'Founder',
    specialties: ['Frontend development', 'Application development'],
    phone: '+91 89497 28810',
    initials: 'SK'
  },
  {
    name: 'Prateek Makwana',
    role: 'Technical Head',
    specialties: ['Software development', 'Technical architecture'],
    phone: '+91 9680437434',
    initials: 'PM'
  }
];

export const contactTeam = team;

export const collaborationProfiles = [
  {
    initials: 'MF',
    name: 'Manufacturing companies',
    type: 'Websites & internal tools',
    work: 'Clear product catalogues, B2B enquiry websites, and custom order or operations dashboards.'
  },
  {
    initials: 'SM',
    name: 'Small & medium businesses',
    type: 'Growth & visibility',
    work: 'Practical business websites, local SEO, Google/Meta ads, and WhatsApp lead capture.'
  },
  {
    initials: 'ST',
    name: 'Startups & founders',
    type: 'Product & MVP',
    work: 'Clickable prototypes, web applications, Flutter mobile apps, and early launch support.'
  },
  {
    initials: 'SB',
    name: 'Service-based businesses',
    type: 'Clarity & bookings',
    work: 'Trustworthy service websites, clear enquiry forms, SEO, and automated customer guides.'
  },
  {
    initials: 'GB',
    name: 'Growing brands',
    type: 'Identity & e-commerce',
    work: 'Logos, consistent visual guidelines, online storefronts, and social media campaigns.'
  },
  {
    initials: 'IN',
    name: 'International clients',
    type: 'Remote collaboration',
    work: 'Clear written updates, direct communication with developers, and timezone-friendly check-ins.'
  }
];

export const posts = [
  {
    slug: 'ai-first-websites',
    title: 'How Small Businesses Can Actually Use AI on Their Website',
    category: 'AI & Practical Tech',
    date: 'August 18, 2026',
    readTime: '4 min read',
    excerpt: 'AI is only useful on a business website when it helps a visitor find answers faster or reach your team easily.',
    image: '/services/ai-integration-v2.png',
    imageAlt: 'Bitty showing practical website AI tools and workflow steps',
    sections: [
      {
        heading: 'Start with real customer questions',
        body: 'Before adding any AI tool to your website, look at what customers actually ask on WhatsApp or phone calls—usually pricing ranges, turnaround time, product availability, or how to get started. An assistant works best when it answers those everyday questions clearly.'
      },
      {
        heading: 'Keep people in the loop',
        body: 'A good website assistant should never guess answers or trap a visitor in a frustrating loop. When someone wants a custom quote or has a specific question, make it one click to message your team on WhatsApp or send a short form.'
      },
      {
        heading: 'Focus on saved time, not hype',
        body: 'You do not need complex software just to sound modern. If a simple FAQ flow or automated enquiry form saves your team a few hours every week and prevents missed leads, that is money well spent.'
      }
    ]
  },
  {
    slug: 'lean-branding',
    title: 'Why a Clear Website Matters More Than a Complicated Brand Manual',
    category: 'Branding & Design',
    date: 'August 6, 2026',
    readTime: '4 min read',
    excerpt: 'Small businesses and manufacturers do not need a hundred-page brand book—they need consistency people can recognize.',
    image: '/services/branding-strategy-v2.png',
    imageAlt: 'Clean logo, colours, and brand identity starter kit',
    sections: [
      {
        heading: 'Say what you do in five seconds',
        body: 'When a buyer lands on your website, they want to know three things right away: what you make or offer, who it is for, and how to contact you. Plain language builds more trust than clever slogans.'
      },
      {
        heading: 'Pick a simple visual system and stick to it',
        body: 'Using the same logo, two or three reliable colours, and readable fonts across your website, brochures, and social pages makes even a small team look organized and dependable.'
      },
      {
        heading: 'Build what you need today',
        body: 'Start with a clean logo, clear messaging, and a well-structured website. You can expand your brand materials naturally as your business enters new markets.'
      }
    ]
  }
];

export const findService = (slug: string) => services.find((item) => item.slug === slug);
export const findProject = (slug: string) => projects.find((item) => item.slug === slug);
export const findPost = (slug: string) => posts.find((item) => item.slug === slug);
