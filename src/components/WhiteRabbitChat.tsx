'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import {
  AiOutlineClose,
  AiOutlineMinus,
  AiOutlineReload,
  AiOutlineSend,
  AiOutlineWhatsApp,
  AiOutlinePhone
} from 'react-icons/ai';

interface Message {
  id: string;
  sender: 'rabbit' | 'user';
  text: string;
  timestamp: string;
  suggestions?: string[];
  action?: {
    type: 'whatsapp' | 'call' | 'link';
    label: string;
    url: string;
  };
}

const INITIAL_SUGGESTIONS = [
  'How do you price projects?',
  'What services do you offer?',
  'How long does a project take?',
  'Talk directly with the team'
];

const KNOWLEDGE_RESPONSES: {
  keywords: string[];
  reply: string;
  suggestions?: string[];
  action?: { type: 'whatsapp' | 'call' | 'link'; label: string; url: string };
}[] = [
  {
    keywords: ['cost', 'pricing', 'price', 'rate', 'quote', 'budget', 'expensive', 'fee'],
    reply: `We keep pricing simple and based on what your business actually needs:
• **Business Websites & Landing Pages:** Quoted after reviewing the pages and features you want.
• **Mobile Apps & Custom Software:** Split into clear project milestones so you know what each stage covers.
• **Digital Marketing & SEO:** Offered as straightforward monthly support plans.

Once we hear your goals, Sandeep or Prateek share a written scope and estimate with no hidden costs.`,
    suggestions: ['How long does a project take?', 'Get a quote on WhatsApp'],
    action: {
      type: 'whatsapp',
      label: 'Ask for a quote on WhatsApp',
      url: 'https://wa.me/918949728810?text=Hi%20BITnWit!%20I%20would%20like%20to%20discuss%20pricing%20for%20my%20project.'
    }
  },
  {
    keywords: ['timeline', 'how long', 'duration', 'time', 'delivery', 'deadline', 'turnaround', 'fast'],
    reply: `Project timelines depend on scope and complexity:
• We start by agreeing on a clear feature list and milestone schedule.
• During the build, we share regular preview links so you can test progress on your phone and computer.
• Before launch, we test forms, mobile layout, and basic SEO setup carefully.`,
    suggestions: ['How do you price projects?', 'What services do you offer?']
  },
  {
    keywords: ['service', 'services', 'what do you do', 'offer', 'skills', 'capabilities'],
    reply: `BITnWit Technologies Pvt. Ltd. helps growing businesses across 8 practical areas:
1. **Web Development:** Business websites, online stores, landing pages, and custom web apps.
2. **Mobile App Development:** Android and iOS apps built with Flutter and native tools.
3. **Digital Marketing:** Social media management, Meta Ads, Google Ads, and reporting.
4. **UI/UX Design:** Website and app screen design, wireframes, and redesigns.
5. **SEO & Analytics:** Website audits, keyword structure, and Google Analytics setup.
6. **AI & Automation:** Helpful chatbots and repetitive workflow automation.
7. **Custom Software:** Admin panels, CRMs, dashboards, and internal tools.
8. **Branding & Strategy:** Logos, visual systems, and practical brand guidelines.`,
    suggestions: ['How do you use AI?', 'How do you price projects?', 'Talk on WhatsApp']
  },
  {
    keywords: ['ai', 'artificial intelligence', 'assistant', 'chatbot', 'llm', 'automation', 'claude', 'openai', 'gpt'],
    reply: `We build practical AI tools designed to save your team time without overcomplicating things:
• **Website Chatbots:** Assistants like me that answer common customer questions from approved info.
• **Workflow Automation:** Reducing repetitive manual work between enquiry forms, sheets, and tools.
• **Internal Search Helpers:** Helping teams look up answers inside company documents.`,
    suggestions: ['What services do you offer?', 'Discuss an AI tool'],
    action: {
      type: 'whatsapp',
      label: 'Discuss AI & Automation',
      url: 'https://wa.me/918949728810?text=Hi%20BITnWit!%20I%20am%20interested%20in%20AI%20or%20workflow%20automation%20for%20my%20business.'
    }
  },
  {
    keywords: ['team', 'founder', 'sandeep', 'prateek', 'who are you', 'about', 'leadership', 'contact'],
    reply: `You work directly with our founders—not layers of sales reps:
• **Sandeep Kumar** (Founder): Frontend & application development (+91 89497 28810).
• **Prateek Makwana** (Technical Head): Software development & system architecture (+91 9680437434).`,
    suggestions: ['Talk directly with the team', 'What services do you offer?'],
    action: {
      type: 'whatsapp',
      label: 'Message on WhatsApp',
      url: 'https://wa.me/918949728810?text=Hi%20Sandeep%20and%20Prateek!%20I%20would%20like%20to%20discuss%20a%20project.'
    }
  },
  {
    keywords: ['remote', 'location', 'where', 'india', 'office', 'worldwide', 'timezone', 'jaipur', 'delhi'],
    reply: `BITnWit Technologies Pvt. Ltd. is based in India and works remotely with small businesses, manufacturers, and startups across India as well as international clients.`,
    suggestions: ['How do you price projects?', 'Talk directly with the team']
  },
  {
    keywords: ['portfolio', 'work', 'projects', 'case study', 'examples', 'resumeiq'],
    reply: `You can explore our work on the /work page:
• **ResumeIQ (Live Internal Product):** Our live resume analysis and editing web app at resume-iq-nine-ruby.vercel.app.
• **BITnWit Admin Console (Live Internal Product):** Our custom operations and content dashboard.
• **Reference Concepts:** Sample builds showing how we design SME websites, mobile MVPs, and AI support workflows.`,
    suggestions: ['What services do you offer?', 'How do you price projects?']
  }
];

function matchResponse(query: string) {
  const normalized = query.toLowerCase().trim();

  for (const item of KNOWLEDGE_RESPONSES) {
    if (item.keywords.some((k) => normalized.includes(k))) {
      return item;
    }
  }

  return {
    reply: `Thanks for sharing that. Sandeep and Prateek can look at your exact requirements and suggest the simplest way to build it.

Would you like to send your idea directly on WhatsApp?`,
    suggestions: ['What services do you offer?', 'How do you price projects?', 'Talk directly with the team'],
    action: {
      type: 'whatsapp' as const,
      label: 'Continue on WhatsApp',
      url: `https://wa.me/918949728810?text=${encodeURIComponent(`Hi BITnWit! I was asking Bitty about: "${query}". Can we discuss this?`)}`
    }
  };
}

export default function WhiteRabbitChat() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init-1',
      sender: 'rabbit',
      text: "Hi! I'm Bitty at BITnWit Technologies.\n\nAsk me about our websites, mobile apps, custom software, digital marketing, or how to get started with your idea.",
      timestamp: 'Just now',
      suggestions: INITIAL_SUGGESTIONS
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const triggerButtonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom();
    }
  }, [messages, isOpen, isMinimized, scrollToBottom]);

  // Focus management when opening chat
  useEffect(() => {
    if (isOpen && !isMinimized) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isOpen, isMinimized]);

  // Listen for global custom event to open the chat from any "Talk to White Rabbit" button
  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setIsMinimized(false);
    };

    window.addEventListener('open-white-rabbit-chat', handleOpen);
    return () => window.removeEventListener('open-white-rabbit-chat', handleOpen);
  }, []);

  // Keyboard navigation: Escape key closes the chat
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        triggerButtonRef.current?.focus();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate natural AI thinking delay
    setTimeout(() => {
      const match = matchResponse(text);
      const rabbitMessage: Message = {
        id: `rabbit-${Date.now()}`,
        sender: 'rabbit',
        text: match.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions: match.suggestions,
        action: match.action
      };

      setMessages((prev) => [...prev, rabbitMessage]);
      setIsTyping(false);
    }, 600);
  };

  const resetChat = () => {
    setMessages([
      {
        id: `init-${Date.now()}`,
        sender: 'rabbit',
        text: "Conversation refreshed. How can I assist you with your project today?",
        timestamp: 'Just now',
        suggestions: INITIAL_SUGGESTIONS
      }
    ]);
  };

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      {/* ------------------------------------------------------------- FLOATING TRIGGER */}
      {!isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed bottom-6 right-6 z-50 flex items-center"
        >
          <button
            ref={triggerButtonRef}
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open White Rabbit AI Assistant"
            className="group relative flex items-center gap-3 rounded-full border border-navy/20 dark:border-white/15 bg-navy text-white px-3.5 py-2.5 shadow-xl transition-all duration-200 hover:bg-[#152a47] hover:border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 dark:focus-visible:ring-offset-ink"
          >
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/30 bg-white/10 backdrop-blur-xs">
              <Image
                src="/icon.png"
                alt="White Rabbit mascot"
                width={32}
                height={32}
                priority
                unoptimized
                className="h-7 w-7 object-contain"
              />
              <span
                className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-navy bg-emerald-500"
                aria-hidden="true"
              />
            </span>
            <div className="text-left pr-1.5">
              <p className="text-xs font-semibold leading-tight text-white tracking-tight">White Rabbit AI</p>
              <p className="text-[10px] font-medium text-cream/70">Online • Studio Guide</p>
            </div>
          </button>
        </motion.div>
      )}

      {/* ------------------------------------------------------------- CHAT WINDOW */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="White Rabbit AI Assistant"
            aria-modal="true"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={`fixed z-50 overflow-hidden rounded-2xl border border-navy/15 dark:border-white/10 bg-white dark:bg-[#060a17] shadow-2xl transition-all duration-200 ${
              isMinimized
                ? 'bottom-6 right-6 h-16 w-80'
                : 'bottom-4 right-4 h-[590px] max-h-[90vh] w-[calc(100vw-2rem)] sm:bottom-6 sm:right-6 sm:h-[620px] sm:w-[410px]'
            }`}
          >
            {/* Header */}
            <div className="flex h-16 items-center justify-between border-b border-navy/20 dark:border-white/10 bg-navy px-4 text-white">
              <div
                role="button"
                tabIndex={0}
                className="flex cursor-pointer items-center gap-3 focus:outline-none"
                onClick={() => isMinimized && setIsMinimized(false)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    if (isMinimized) setIsMinimized(false);
                  }
                }}
              >
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-white/10">
                  <Image
                    src="/icon.png"
                    alt="White Rabbit mascot"
                    width={32}
                    height={32}
                    priority
                    unoptimized
                    className="h-7 w-7 object-contain"
                  />
                  <span
                    className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-navy bg-emerald-400"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="text-sm font-semibold tracking-tight text-white flex items-center gap-2">
                    White Rabbit AI
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-medium text-cream tracking-wide">
                      Guide
                    </span>
                  </h3>
                  <p className="text-[11px] text-cream/70">BITnWIT Technical Assistant</p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetChat}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-cream/70 transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
                >
                  <AiOutlineReload size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsMinimized((v) => !v)}
                  title={isMinimized ? 'Expand' : 'Minimize'}
                  aria-label={isMinimized ? 'Expand chat' : 'Minimize chat'}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-cream/70 transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
                >
                  <AiOutlineMinus size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    triggerButtonRef.current?.focus();
                  }}
                  title="Close chat"
                  aria-label="Close chat"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-cream/70 transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
                >
                  <AiOutlineClose size={16} />
                </button>
              </div>
            </div>

            {/* Body */}
            {!isMinimized && (
              <div className="flex h-[calc(100%-4rem)] flex-col bg-slate-50/60 dark:bg-[#030611]">
                {/* Messages stream */}
                <div
                  className="flex-1 space-y-4 overflow-y-auto p-4 text-sm scroll-smooth"
                  aria-live="polite"
                >
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl p-3.5 text-[13.5px] leading-relaxed shadow-xs ${
                          msg.sender === 'user'
                            ? 'rounded-tr-xs bg-navy text-white'
                            : 'rounded-tl-xs border border-navy/10 dark:border-white/10 bg-[#FCEBE5]/50 dark:bg-white/[0.04] text-ink dark:text-cream'
                        }`}
                      >
                        <p className="whitespace-pre-line">{msg.text}</p>

                        {/* Action link if available */}
                        {msg.action && (
                          <div className="mt-3 pt-2.5 border-t border-navy/10 dark:border-white/10">
                            <a
                              href={msg.action.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                            >
                              <AiOutlineWhatsApp size={16} />
                              {msg.action.label}
                            </a>
                          </div>
                        )}
                      </div>

                      <span className="mt-1 px-1 text-[10px] text-slate-400 dark:text-slate-500">{msg.timestamp}</span>

                      {/* Suggestion Chips */}
                      {msg.suggestions && msg.suggestions.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5 max-w-[90%]">
                          {msg.suggestions.map((suggestion) => (
                            <button
                              key={suggestion}
                              type="button"
                              onClick={() => handleSend(suggestion)}
                              className="rounded-full border border-navy/20 dark:border-white/15 bg-white dark:bg-white/5 px-3 py-1 text-xs font-medium text-navy dark:text-cream shadow-2xs transition-colors duration-150 hover:border-navy dark:hover:border-cream hover:bg-cream/40 dark:hover:bg-white/10 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-navy"
                            >
                              {suggestion}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex items-center gap-2 rounded-2xl rounded-tl-xs border border-navy/10 dark:border-white/10 bg-[#FCEBE5]/50 dark:bg-white/[0.04] px-4 py-3 shadow-xs w-fit">
                      <span className="h-1.5 w-1.5 rounded-full bg-navy dark:bg-cream animate-pulse" />
                      <span className="h-1.5 w-1.5 rounded-full bg-navy dark:bg-cream animate-pulse [animation-delay:200ms]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-navy dark:bg-cream animate-pulse [animation-delay:400ms]" />
                      <span className="ml-1 text-xs text-slate-500 dark:text-slate-400">White Rabbit is replying…</span>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Handoff Banner */}
                <div className="flex items-center justify-between border-t border-navy/10 dark:border-white/10 bg-white dark:bg-[#060a17] px-3.5 py-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-medium text-slate-600 dark:text-slate-300">Need immediate help?</span>
                  <div className="flex items-center gap-3">
                    <a
                      href="https://wa.me/918949728810"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
                    >
                      <AiOutlineWhatsApp size={13} /> WhatsApp
                    </a>
                    <a
                      href="tel:+918949728810"
                      className="flex items-center gap-1 font-semibold text-navy dark:text-cream hover:underline"
                    >
                      <AiOutlinePhone size={13} /> Call
                    </a>
                  </div>
                </div>

                {/* Input Area */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="border-t border-navy/10 dark:border-white/10 bg-white dark:bg-[#060a17] p-2.5 sm:p-3"
                >
                  <div className="relative flex items-center">
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Ask White Rabbit about services, timelines, pricing…"
                      className="w-full rounded-xl border border-navy/15 dark:border-white/15 bg-slate-50 dark:bg-white/5 py-2.5 pl-4 pr-11 text-xs sm:text-sm text-ink dark:text-white outline-none transition-colors duration-150 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-navy dark:focus:border-cream focus:bg-white dark:focus:bg-white/10 focus:ring-1 focus:ring-navy dark:focus:ring-cream"
                    />
                    <button
                      type="submit"
                      disabled={!input.trim()}
                      aria-label="Send message"
                      className="absolute right-1.5 flex h-8 w-8 items-center justify-center rounded-lg bg-red text-white transition-colors duration-150 hover:bg-[#c70018] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red"
                    >
                      <AiOutlineSend size={14} />
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

