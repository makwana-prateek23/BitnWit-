import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans, Sora } from 'next/font/google';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhiteRabbitChat from '../components/WhiteRabbitChat';
import RunningRabbitLoader from '../components/RunningRabbitLoader';
import { ThemeProvider } from '../components/ThemeProvider';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-primary',
});

const sora = Sora({
  subsets: ['latin'],
  weight: ['700', '800'],
  display: 'swap',
  variable: '--font-display',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-admin',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bitnwit.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'BITnWit | Digital Solutions for Growing Businesses',
    template: '%s | BITnWit'
  },
  description:
    'BITnWit Technologies Pvt. Ltd. builds business websites, mobile apps, custom software, UI/UX design, SEO, and digital marketing for growing businesses in India and worldwide.',
  keywords: [
    'digital solutions for growing businesses',
    'website development company in India',
    'mobile app development company',
    'digital marketing services for small businesses',
    'custom software development India',
    'UI UX design services',
    'SEO services for small businesses',
    'BITnWit'
  ],
  authors: [{ name: 'BITnWit Technologies Pvt. Ltd.' }],
  creator: 'BITnWit Technologies Pvt. Ltd.',
  publisher: 'BITnWit Technologies Pvt. Ltd.',
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icon.png', sizes: '512x512', type: 'image/png' }
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }]
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'BITnWit',
    title: 'BITnWit | Good Ideas Deserve Good Execution',
    description:
      'Websites, mobile apps, custom software, and digital marketing built clearly for growing businesses in India and worldwide.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'BITnWit: Good ideas deserve good execution' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BITnWit | Digital Solutions for Growing Businesses',
    description: 'Websites, mobile apps, custom software, and digital marketing for startups, SMEs, and manufacturers.',
    images: ['/og-image.jpg']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 }
  },
  category: 'technology'
};

const businessJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'BITnWit Technologies Pvt. Ltd.',
      alternateName: 'BITnWit',
      url: siteUrl,
      logo: `${siteUrl}/bitnwit-logo.png`,
      description:
        'BITnWit builds websites, mobile apps, custom software, UI/UX design, SEO, AI automation, and digital marketing for growing businesses.',
      telephone: '+91-89497-28810',
      email: 'Sanbook1.0.0.0@gmail.com',
      sameAs: [
        'https://www.instagram.com/bitnwit.in',
        'https://www.linkedin.com/in/sandeep-kumar-0766b7249',
        'https://github.com/Sandeep1-dev'
      ],
      areaServed: [{ '@type': 'Country', name: 'India' }, { '@type': 'Place', name: 'Worldwide' }],
      founder: { '@type': 'Person', name: 'Sandeep Kumar' },
      employee: { '@type': 'Person', name: 'Prateek Makwana', jobTitle: 'Technical Head' },
      knowsAbout: [
        'Web Development',
        'Mobile App Development',
        'Digital Marketing',
        'UI/UX Design',
        'SEO & Analytics',
        'AI & Automation',
        'Custom Software Development',
        'Branding & Strategy'
      ]
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'BITnWit',
      publisher: { '@id': `${siteUrl}/#organization` }
    }
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${sora.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-neu-bg text-neu-text antialiased transition-colors duration-300 font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, '\\u003c') }}
        />
        <ThemeProvider>
          <RunningRabbitLoader />
          <Header />
          {children}
          <Footer />
          <WhiteRabbitChat />
        </ThemeProvider>
      </body>
    </html>
  );
}
