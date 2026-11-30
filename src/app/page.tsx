import Link from 'next/link';
import Image from 'next/image';
import {
  AiOutlineArrowRight,
  AiOutlineCheckCircle,
  AiOutlineCode,
  AiOutlineCompass,
  AiOutlineRocket,
  AiOutlineThunderbolt,
  AiOutlineSafety
} from 'react-icons/ai';
import { LuCheck, LuCpu } from 'react-icons/lu';
import MascotImage from '../components/MascotImage';
import RabbitMark from '../components/RabbitMark';
import Reveal from '../components/Reveal';
import ServiceIcon, { ServiceIconName } from '../components/ServiceIcon';
import TalkToRabbitButton from '../components/TalkToRabbitButton';
import NeuSurface from '../components/ui/NeuSurface';
import NeuButton from '../components/ui/NeuButton';
import NeuBadge from '../components/ui/NeuBadge';
import ExpandableBentoGrid from '../components/ui/ExpandableBentoGrid';
import ServicesFaqAccordion from '../components/ServicesFaqAccordion';
import NeuTiltCard from '../components/ui/NeuTiltCard';
import { projects } from '../data/content';

interface MinimalService {
  title: string;
  slug: string;
  icon: ServiceIconName;
  description: string;
}

const allServices: MinimalService[] = [
  {
    title: 'Web Development',
    slug: '/services/web-development',
    icon: 'web',
    description: 'Fast, conversion-tuned web platforms engineered with Next.js and sub-second performance.'
  },
  {
    title: 'Mobile App Development',
    slug: '/services/app-development',
    icon: 'app',
    description: 'Cross-platform iOS and Android products built with Flutter & React Native for fluid UX.'
  },
  {
    title: 'Custom Code & Backends',
    slug: '/services/custom-code',
    icon: 'code',
    description: 'Robust REST/GraphQL APIs, distributed data pipelines, and microservices tailored to your logic.'
  },
  {
    title: 'AI Workflows & LLM Integration',
    slug: '/services/ai-integration',
    icon: 'ai',
    description: 'Autonomous customer agents, internal RAG pipelines, and conversational assistants that ship fast.'
  },
  {
    title: 'UI/UX & Product Design',
    slug: '/services/ui-ux-design',
    icon: 'design',
    description: 'Design systems, interactive prototypes, and conversion paths crafted for effortless usability.'
  },
  {
    title: 'SEO & Technical Analytics',
    slug: '/services/seo-analytics',
    icon: 'seo',
    description: 'Search visibility optimization, Core Web Vitals audits, and event tracking that uncovers revenue.'
  },
  {
    title: 'Digital Marketing & Growth',
    slug: '/services/digital-marketing',
    icon: 'marketing',
    description: 'Performance funnels, customer acquisition experiments, and organic growth infrastructure.'
  },
  {
    title: 'Branding & Strategic Identity',
    slug: '/services/branding-strategy',
    icon: 'branding',
    description: 'Cohesive brand guidelines, typography systems, positioning docs, and design collateral.'
  }
];

const process = [
  {
    icon: AiOutlineCompass,
    title: 'Discover & Scope',
    copy: 'We unpack business goals, map user journeys, and establish sprint deliverables within 48 hours.'
  },
  {
    icon: AiOutlineCode,
    title: 'Design & Prototype',
    copy: 'Clickable interactive wireframes and component systems validated with your team before engineering.'
  },
  {
    icon: AiOutlineThunderbolt,
    title: 'Build & Iterate',
    copy: 'Production-ready code with continuous bi-weekly staging builds, pull requests, and automated testing.'
  },
  {
    icon: AiOutlineRocket,
    title: 'Deploy & Scale',
    copy: 'Rigorous QA, production deployment, analytics configuration, and 30-day post-launch warranty.'
  }
];

const differentiators = [
  { icon: AiOutlineThunderbolt, title: 'Built for Speed', copy: 'Lean sprint methodology with zero agency bloat. Most MVP projects launch within 2 to 4 weeks.' },
  { icon: AiOutlineCheckCircle, title: 'Senior Engineering', copy: 'Collaborate directly with the engineers and designers building your product, with zero account managers.' },
  { icon: LuCpu, title: 'Practical AI Workflows', copy: 'Bitty and modern AI tooling integrated into how we architect, automate, and support your systems.' },
  { icon: AiOutlineSafety, title: '100% Code Ownership', copy: 'Full ownership of all repositories, database schemas, and Figma files transferred to you from day one.' }
];

const sprintCommitments = [
  { value: '2–4', unit: 'Weeks', label: 'Average MVP Sprint' },
  { value: 'Weekly', unit: 'Builds', label: 'Staging Deployments' },
  { value: 'Direct', unit: 'Access', label: 'Senior Technical Lead' },
  { value: '100%', unit: 'Ownership', label: 'Code & Asset IP' }
];

const techStack = [
  { name: 'Next.js 14', category: 'Frontend' },
  { name: 'React 18', category: 'Frontend' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'Tailwind CSS', category: 'Styling' },
  { name: 'React Native', category: 'Mobile' },
  { name: 'Flutter', category: 'Mobile' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Python', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'OpenAI API', category: 'AI & LLM' },
  { name: 'Vercel / AWS', category: 'Cloud' }
];

export default function HomePage() {
  return (
    <main className="min-h-screen px-4 py-8 sm:px-8 lg:px-12 2xl:px-16 lg:py-12 transition-colors duration-300">
      <div className="mx-auto w-full max-w-[1720px] space-y-16 lg:space-y-24 2xl:space-y-32">

        {/* ------------------------------------------------------------- 1. UNSLOPPED STUDIO HERO */}
        <section className="relative neu-raised rounded-[2rem] p-8 sm:p-12 lg:p-16 grid lg:grid-cols-[1.18fr_.82fr] lg:items-center gap-10 lg:gap-14 overflow-hidden border border-navy/10 dark:border-cream/10">
          <Reveal direction="right" className="relative z-10">
            <p className="text-xs font-semibold text-navy dark:text-cream tracking-normal">
              BITnWit Studio · Web, Mobile &amp; Applied AI
            </p>

            <h1 className="mt-4 font-display hero-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl leading-[1.15] text-neu-text">
              Websites, mobile apps, and digital systems built for your business.
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-neu-textSec">
              We design and build clean web platforms, mobile apps, and practical AI integrations. Work directly with senior engineers, with clear sprint milestones and full code ownership.
            </p>

            {/* Tactile Action Buttons */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row items-stretch sm:items-center">
              <Link href="/contact">
                <NeuButton variant="purple" size="lg">
                  Contact Us
                </NeuButton>
              </Link>

              <Link href="/services">
                <NeuButton variant="default" size="lg">
                  Explore Services
                </NeuButton>
              </Link>

              <TalkToRabbitButton className="inline-flex">
                <NeuButton variant="ghost" size="lg" icon={<RabbitMark size={16} />}>
                  Chat with Bitty
                </NeuButton>
              </TalkToRabbitButton>
            </div>

            {/* Direct Commitments */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-neu-textSec">
              {['Direct senior engineer access', 'Weekly staging builds', '100% client code ownership'].map((line) => (
                <span key={line} className="inline-flex items-center gap-2">
                  <AiOutlineCheckCircle className="text-red shrink-0" />
                  {line}
                </span>
              ))}
            </div>
          </Reveal>

          {/* Hero Visual: Bitty Mascot Guide Plate */}
          <Reveal direction="left" delay={0.1} className="relative z-10">
            <NeuSurface variant="raised" className="p-6 sm:p-8 rounded-2xl text-center relative overflow-hidden border border-navy/10 dark:border-cream/10">
              <div className="flex items-center justify-between border-b border-neu-border pb-4">
                <div className="flex items-center gap-3">
                  <RabbitMark size={26} />
                  <div className="text-left">
                    <p className="text-xs font-semibold text-navy dark:text-cream">Mascot &amp; Guide</p>
                    <p className="text-sm font-bold text-neu-text">Bitty the Rabbit</p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full neu-recessed text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Available for consult
                </div>
              </div>

              <div className="py-6 relative flex flex-col items-center justify-center">
                <MascotImage
                  size={220}
                  className="mx-auto"
                />
              </div>

              <div className="p-4 rounded-xl neu-recessed text-left space-y-2">
                <p className="text-xs text-neu-text leading-relaxed">
                  &ldquo;Need a clear project scope or sprint timeline? Share your goals to get a realistic technical assessment.&rdquo;
                </p>
                <TalkToRabbitButton className="text-xs font-semibold text-navy hover:underline inline-flex items-center gap-1 dark:text-cream">
                  <span>Start a conversation</span>
                  <AiOutlineArrowRight size={12} />
                </TalkToRabbitButton>
              </div>
            </NeuSurface>
          </Reveal>
        </section>

        {/* ------------------------------------------------------------- 2. DISCIPLINES FOCUS RIBBON */}
        <section className="neu-surface rounded-xl border border-navy/10 dark:border-cream/10 px-6 py-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-4 text-xs font-semibold text-neu-textSec">
            <span className="text-navy dark:text-cream font-bold">Core Disciplines:</span>
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red" /> Web Platforms
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red" /> Mobile Apps (iOS &amp; Android)
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red" /> Custom Backends &amp; APIs
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red" /> Applied AI Workflows
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red" /> UI/UX Design Systems
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red" /> Technical SEO &amp; Telemetry
            </span>
          </div>
        </section>

        {/* ------------------------------------------------------------- 3. COMPANY INTRODUCTION & MISSION */}
        <section className="grid gap-8 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-5">
            <NeuBadge color="maroon" variant="recessed">
              Who We Are
            </NeuBadge>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl text-neu-text tracking-tight">
              A technology partner built for momentum.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neu-textSec">
              BITnWIT Technologies Pvt. Ltd. combines product thinking, senior software engineering, and AI automation. We work with ambitious founders and established businesses to build stable systems and scale digital revenues.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Link href="/about">
                <NeuButton variant="purple" size="md">
                  Our Story &amp; Leadership →
                </NeuButton>
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            <NeuSurface variant="raised" className="p-6 sm:p-7 space-y-3 rounded-2xl border border-navy/10 dark:border-cream/10">
              <div className="h-9 w-9 rounded-lg neu-recessed flex items-center justify-center text-navy dark:text-cream font-bold text-xs">
                01
              </div>
              <h3 className="text-base font-bold text-neu-text">Direct Engineering Access</h3>
              <p className="text-xs sm:text-sm text-neu-textSec leading-relaxed">
                Work directly with the technical founders and lead engineers who design and write your code.
              </p>
            </NeuSurface>

            <NeuSurface variant="raised" className="p-6 sm:p-7 space-y-3 rounded-2xl border border-navy/10 dark:border-cream/10">
              <div className="h-9 w-9 rounded-lg neu-recessed flex items-center justify-center text-navy dark:text-cream font-bold text-xs">
                02
              </div>
              <h3 className="text-base font-bold text-neu-text">Sub-Second Performance</h3>
              <p className="text-xs sm:text-sm text-neu-textSec leading-relaxed">
                Every web platform is built for high Core Web Vitals, fast render speeds, and clean SEO indexation.
              </p>
            </NeuSurface>

            <NeuSurface variant="raised" className="p-6 sm:p-7 space-y-3 rounded-2xl border border-navy/10 dark:border-cream/10">
              <div className="h-9 w-9 rounded-lg neu-recessed flex items-center justify-center text-navy dark:text-cream font-bold text-xs">
                03
              </div>
              <h3 className="text-base font-bold text-neu-text">Practical AI Workflows</h3>
              <p className="text-xs sm:text-sm text-neu-textSec leading-relaxed">
                We integrate realistic AI solutions that save tangible hours for your staff and automate customer workflows.
              </p>
            </NeuSurface>

            <NeuSurface variant="raised" className="p-6 sm:p-7 space-y-3 rounded-2xl border border-navy/10 dark:border-cream/10">
              <div className="h-9 w-9 rounded-lg neu-recessed flex items-center justify-center text-navy dark:text-cream font-bold text-xs">
                04
              </div>
              <h3 className="text-base font-bold text-neu-text">Transparent Milestones</h3>
              <p className="text-xs sm:text-sm text-neu-textSec leading-relaxed">
                Clear fixed sprint deliverables and regular staging builds so you know exactly what is shipping when.
              </p>
            </NeuSurface>
          </div>
        </section>

        {/* ------------------------------------------------------------- 4 & 5. EIGHT CORE SERVICES */}
        <section className="space-y-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <Reveal className="max-w-3xl">
              <NeuBadge color="purple" variant="recessed">
                Core Capabilities
              </NeuBadge>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-neu-text">
                Eight disciplines. One unified execution.
              </h2>
              <p className="mt-2 text-sm sm:text-base text-neu-textSec">
                From high-conversion web applications to mobile apps and custom AI integrations, every discipline is delivered in focused sprints.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <Link href="/services">
                <NeuButton variant="default" size="md">
                  View All Services &amp; Deliverables
                </NeuButton>
              </Link>
            </Reveal>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {allServices.map((service, i) => (
              <Reveal key={service.slug} delay={i * 0.03}>
                <Link href={service.slug} className="block h-full group">
                  <NeuSurface
                    variant="raised"
                    interactive
                    className="flex h-full flex-col justify-between p-6 sm:p-7 rounded-2xl border border-navy/10 dark:border-cream/10 transition-colors"
                  >
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl neu-recessed text-navy dark:text-cream group-hover:text-red transition-colors">
                        <ServiceIcon name={service.icon} size={22} />
                      </div>

                      <h3 className="mt-4 text-base font-bold text-neu-text group-hover:text-navy transition-colors">
                        {service.title}
                      </h3>

                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neu-textSec">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-neu-border pt-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neu-textSec group-hover:text-navy transition-colors">
                        <span>Explore Service</span>
                        <AiOutlineArrowRight size={12} />
                      </span>
                      <span className="font-mono text-xs font-bold text-neu-textSec/50">
                        0{i + 1}
                      </span>
                    </div>
                  </NeuSurface>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------------- 6. INTERACTIVE BENTO SHOWCASE */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <Reveal className="max-w-3xl">
              <NeuBadge color="yellow" variant="recessed">
                Engineering Showcase
              </NeuBadge>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-neu-text">
                Architecture &amp; sprint deliverables.
              </h2>
              <p className="mt-2 text-sm sm:text-base text-neu-textSec">
                Click any discipline card to inspect deliverables, architecture benchmarks, and typical sprint timelines.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <Link href="/work">
                <NeuButton variant="default" size="sm">
                  View Case Studies
                </NeuButton>
              </Link>
            </Reveal>
          </div>

          <NeuSurface variant="raised" className="p-4 sm:p-8 rounded-[2rem] border border-navy/10 dark:border-cream/10">
            <ExpandableBentoGrid />
          </NeuSurface>
        </section>

        {/* ------------------------------------------------------------- 7. SELECTED PROJECTS */}
        <section className="space-y-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <Reveal className="max-w-3xl">
              <NeuBadge color="purple" variant="recessed">
                Selected Work
              </NeuBadge>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-neu-text">
                Real problems solved. Systems deployed.
              </h2>
              <p className="mt-2 text-sm sm:text-base text-neu-textSec">
                Representative projects engineered for speed, utility, and business growth.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <Link href="/work">
                <NeuButton variant="purple" size="md">
                  All Case Studies →
                </NeuButton>
              </Link>
            </Reveal>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.slice(0, 4).map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.05}>
                <Link href={`/work/${project.slug}`} className="block group h-full">
                  <NeuSurface variant="raised" className="h-full flex flex-col justify-between overflow-hidden !p-0 rounded-2xl border border-navy/10 dark:border-cream/10">
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-neu-surfaceSec">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        className="object-cover"
                        sizes="(min-width: 768px) 50vw, 100vw"
                      />
                      <div className="absolute top-4 left-4 z-10">
                        <NeuBadge color="purple" variant="raised">
                          {project.category}
                        </NeuBadge>
                      </div>
                    </div>

                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h3 className="text-xl font-bold text-neu-text group-hover:text-navy transition-colors">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm text-neu-textSec leading-relaxed">
                          {project.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-2 border-t border-neu-border">
                        {project.services.slice(0, 3).map((tag) => (
                          <span key={tag} className="text-[11px] font-medium text-neu-textSec px-2.5 py-1 rounded-md neu-recessed">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </NeuSurface>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------------- 8. HOW WE WORK (PROCESS) */}
        <section className="space-y-12">
          <Reveal className="text-center max-w-2xl mx-auto">
            <NeuBadge color="purple" variant="recessed">
              Sprint Methodology
            </NeuBadge>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl text-neu-text">
              From discovery to production in 4 structured steps
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neu-textSec">
              No bloated estimates or opaque backlogs. We work in visible, milestone-driven sprints.
            </p>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.05}>
                <NeuSurface variant="raised" className="text-center h-full flex flex-col items-center justify-between p-6 sm:p-8 rounded-2xl border border-navy/10 dark:border-cream/10">
                  <div className="flex flex-col items-center">
                    <div className="h-12 w-12 rounded-xl neu-recessed flex items-center justify-center text-navy dark:text-cream">
                      <step.icon size={22} />
                    </div>
                    <span className="mt-4 text-xs font-mono font-bold uppercase tracking-wider text-navy dark:text-cream">
                      Step 0{i + 1}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-neu-text">{step.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-neu-textSec leading-relaxed">
                      {step.copy}
                    </p>
                  </div>
                </NeuSurface>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------------- 9. SPRINT COMMITMENTS & PRINCIPLES */}
        <section className="space-y-10">
          <Reveal className="neu-surface rounded-2xl border border-navy/10 dark:border-cream/10 p-6 sm:p-10 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {sprintCommitments.map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="text-3xl sm:text-4xl font-bold text-navy dark:text-cream">
                  {item.value}
                </div>
                <div className="text-xs font-semibold uppercase tracking-wide text-red">
                  {item.unit}
                </div>
                <p className="text-xs text-neu-textSec">
                  {item.label}
                </p>
              </div>
            ))}
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {differentiators.map((diff, i) => (
              <Reveal key={diff.title} delay={i * 0.05}>
                <NeuSurface variant="raised" className="h-full p-6 sm:p-7 space-y-3 rounded-2xl border border-navy/10 dark:border-cream/10">
                  <div className="h-10 w-10 rounded-lg neu-recessed flex items-center justify-center text-navy dark:text-cream">
                    <diff.icon size={20} />
                  </div>
                  <h3 className="text-base font-bold text-neu-text">{diff.title}</h3>
                  <p className="text-xs sm:text-sm text-neu-textSec leading-relaxed">
                    {diff.copy}
                  </p>
                </NeuSurface>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------------- 10 & 11. AUDIENCES & COLLABORATIONS */}
        <section className="grid gap-6 lg:grid-cols-2 items-stretch">
          <Reveal className="h-full">
            <NeuSurface variant="raised" className="h-full flex flex-col justify-between space-y-6 p-6 sm:p-8 rounded-2xl border border-navy/10 dark:border-cream/10">
              <div>
                <NeuBadge color="purple" variant="recessed">
                  Partners &amp; Audiences
                </NeuBadge>
                <h3 className="mt-3 text-2xl font-bold text-neu-text sm:text-3xl">
                  Built for teams ready to accelerate.
                </h3>
                <p className="mt-3 text-sm text-neu-textSec leading-relaxed">
                  From founders building their initial MVP to established service businesses replacing legacy software, we tailor our delivery to your roadmap.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {['Founders & Startups', 'Service Businesses', 'Growing Brands', 'Global Remote Teams'].map((tag) => (
                    <div key={tag} className="p-3 rounded-lg neu-recessed text-center text-xs font-semibold text-neu-text">
                      {tag}
                    </div>
                  ))}
                </div>
              </div>

              <Link href="/clients" className="inline-flex items-center gap-2 text-xs font-bold text-navy hover:underline dark:text-cream">
                <span>View Collaboration Models</span>
                <AiOutlineArrowRight size={13} />
              </Link>
            </NeuSurface>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <NeuSurface variant="raised" className="h-full flex flex-col justify-between space-y-6 p-6 sm:p-8 rounded-2xl border border-navy/10 dark:border-cream/10">
              <div>
                <NeuBadge color="green" variant="recessed">
                  Delivery &amp; Coverage
                </NeuBadge>
                <h3 className="mt-3 text-2xl font-bold text-neu-text sm:text-3xl">
                  Remote-first delivery with structured overlap.
                </h3>
                <p className="mt-3 text-sm text-neu-textSec leading-relaxed">
                  Headquartered in India with remote engineering operations. We maintain structured overlap hours, async pull requests, and automated testing pipelines for coordinated collaboration.
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <span className="px-3 py-1 rounded-md neu-recessed text-xs font-medium text-neu-text">
                    Pan-India Sprints
                  </span>
                  <span className="px-3 py-1 rounded-md neu-recessed text-xs font-medium text-neu-text">
                    US / EU Timezone Overlap
                  </span>
                  <span className="px-3 py-1 rounded-md neu-recessed text-xs font-medium text-neu-text">
                    Enterprise NDA Protection
                  </span>
                </div>
              </div>

              <Link href="/contact" className="inline-flex items-center gap-2 text-xs font-bold text-navy hover:underline dark:text-cream">
                <span>Check Sprint Availability</span>
                <AiOutlineArrowRight size={13} />
              </Link>
            </NeuSurface>
          </Reveal>
        </section>

        {/* ------------------------------------------------------------- 12. TECHNOLOGY STACK */}
        <section className="space-y-8">
          <Reveal className="text-center max-w-xl mx-auto">
            <NeuBadge color="purple" variant="recessed">
              Modern Foundations
            </NeuBadge>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-neu-text">
              Battle-tested tools and languages
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-neu-textSec">
              We choose frameworks that guarantee long-term maintainability, developer ergonomics, and sub-second load times.
            </p>
          </Reveal>

          <div className="flex flex-wrap justify-center gap-2.5">
            {techStack.map((tech) => (
              <span
                key={tech.name}
                className="px-3.5 py-2 rounded-lg neu-raised text-xs font-medium text-neu-text inline-flex items-center gap-2 border border-navy/10 dark:border-cream/10"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-navy dark:bg-cream" />
                <span>{tech.name}</span>
                <span className="text-neu-textSec/60">({tech.category})</span>
              </span>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------------- 13. CLIENT CASE STUDIES & VERIFIED WORK */}
        <section className="space-y-10">
          <Reveal className="max-w-2xl">
            <NeuBadge color="purple" variant="recessed">
              Case Studies &amp; Verified Work
            </NeuBadge>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl text-neu-text tracking-tight">
              Transparent systems. Verified deliverables.
            </h2>
            <p className="mt-2 text-sm text-neu-textSec leading-relaxed">
              Real software shipped to production. We never fabricate reviews or inflate testimonials.
            </p>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Real project: ResumeIQ */}
            <NeuSurface variant="raised" className="h-full flex flex-col justify-between p-6 sm:p-8 space-y-4 rounded-2xl border border-navy/10 dark:border-cream/10">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Live in Production
                  </span>
                  <span className="text-[11px] font-mono text-neu-textSec">2026</span>
                </div>
                <h3 className="text-base font-bold text-neu-text">ResumeIQ Workspace</h3>
                <p className="mt-2 text-xs sm:text-sm text-neu-textSec leading-relaxed">
                  An intelligent resume workspace with document extraction, target role analysis, ATS matching, and real-time live export.
                </p>
              </div>

              <div className="border-t border-neu-border pt-4 flex items-center justify-between">
                <span className="text-xs font-medium text-navy dark:text-cream">Product Development</span>
                <a
                  href="https://resume-iq-nine-ruby.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-red hover:underline inline-flex items-center gap-1"
                >
                  <span>View Live App</span>
                  <AiOutlineArrowRight size={12} />
                </a>
              </div>
            </NeuSurface>

            {/* Placeholder Card 1 */}
            <NeuSurface variant="raised" className="h-full flex flex-col justify-between p-6 sm:p-8 space-y-4 rounded-2xl border-dashed border-navy/25 dark:border-cream/25">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-medium text-neu-textSec inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-navy/40 dark:bg-cream/40" />
                    Client Case Study
                  </span>
                  <span className="text-[11px] font-mono text-neu-textSec/70">In Review</span>
                </div>
                <h3 className="text-base font-bold text-neu-text">High-Conversion Web Platform</h3>
                <p className="mt-2 text-xs sm:text-sm text-neu-textSec leading-relaxed">
                  Full case study detailing Next.js architecture, sub-second performance metrics, and organic search visibility results.
                </p>
              </div>

              <div className="border-t border-neu-border pt-4">
                <span className="text-[11px] font-mono text-neu-textSec/70">
                  TODO: Real client testimonials and case study metrics to be inserted here upon clearance
                </span>
              </div>
            </NeuSurface>

            {/* Placeholder Card 2 */}
            <NeuSurface variant="raised" className="h-full flex flex-col justify-between p-6 sm:p-8 space-y-4 rounded-2xl border-dashed border-navy/25 dark:border-cream/25">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-medium text-neu-textSec inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-navy/40 dark:bg-cream/40" />
                    Mobile App Sprint
                  </span>
                  <span className="text-[11px] font-mono text-neu-textSec/70">In Review</span>
                </div>
                <h3 className="text-base font-bold text-neu-text">Cross-Platform iOS &amp; Android App</h3>
                <p className="mt-2 text-xs sm:text-sm text-neu-textSec leading-relaxed">
                  Production mobile workflow engineered with offline-first synchronization, push notifications, and store deployment.
                </p>
              </div>

              <div className="border-t border-neu-border pt-4">
                <span className="text-[11px] font-mono text-neu-textSec/70">
                  TODO: Real client testimonials and case study metrics to be inserted here upon clearance
                </span>
              </div>
            </NeuSurface>
          </div>
        </section>

        {/* ------------------------------------------------------------- 14. FREQUENTLY ASKED QUESTIONS */}
        <section className="space-y-8">
          <Reveal className="text-center max-w-xl mx-auto">
            <NeuBadge color="purple" variant="recessed">
              Got Questions?
            </NeuBadge>
            <h2 className="mt-3 text-3xl font-extrabold text-neu-text">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-neu-textSec">
              Everything you need to know about pricing, intellectual property, timelines, and collaboration.
            </p>
          </Reveal>

          <div className="max-w-4xl mx-auto">
            <NeuSurface variant="raised" className="p-6 sm:p-10 rounded-[2rem] border border-navy/10 dark:border-cream/10">
              <ServicesFaqAccordion />
            </NeuSurface>
          </div>
        </section>

        {/* ------------------------------------------------------------- 15. FINAL CONVERSION BANNER */}
        <Reveal className="relative overflow-hidden rounded-[2rem] neu-raised p-8 sm:p-14 text-center border border-navy/10 dark:border-cream/10">
          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl neu-raised p-2 text-center">
              <Image
                src="/icon.png"
                alt="White Rabbit mascot"
                width={56}
                height={56}
                className="h-12 w-12 object-contain"
              />
            </div>

            <NeuBadge color="green" variant="recessed" pulseDot>
              Available for New Sprints
            </NeuBadge>

            <h2 className="text-3xl sm:text-4xl font-bold text-neu-text tracking-tight">
              Ready to build your next project?
            </h2>

            <p className="text-sm sm:text-base text-neu-textSec leading-relaxed">
              Tell White Rabbit about your idea, or connect directly with our technical leadership. We guarantee a thoughtful response and initial architectural roadmap within 24 hours.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <Link href="/contact">
                <NeuButton variant="purple" size="lg">
                  Submit Project Brief →
                </NeuButton>
              </Link>

              <TalkToRabbitButton className="inline-flex">
                <NeuButton variant="default" size="lg" icon={<RabbitMark size={16} />}>
                  Talk to White Rabbit
                </NeuButton>
              </TalkToRabbitButton>
            </div>

            <div className="pt-6 border-t border-neu-border flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-neu-textSec">
              <span className="inline-flex items-center gap-1.5">
                <LuCheck className="text-emerald-500" /> Direct Founder Access
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LuCheck className="text-emerald-500" /> 24-Hour Response Time
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LuCheck className="text-emerald-500" /> Transparent Sprint Deliverables
              </span>
            </div>
          </div>
        </Reveal>

      </div>
    </main>
  );
}
