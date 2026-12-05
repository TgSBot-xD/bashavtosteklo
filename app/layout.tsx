import { type Metadata } from 'next';

import './globals.css';

import { SentryProvider } from './_config/sentry-provider';
import { ThemeProvider } from './_config/theme-provider';
import { companyData } from 'pages/landing/config/company-data';

const keywordsMetadata = [
  'Автостекло',
  'Башавтостекло',
  'Замена стёкл на авто',
  'Ремонт стёкл на авто',
  'Тонировка на авто',
  'Замена лобового стекла',
  'Ремонт сколов',
  'Тонировка Уфа',
  'Автостекло Уфа',
];

const siteDescription =
  'Башавтостекло — замена, ремонт сколов и трещин, тонировка стёкол и оптики, бронирование плёнкой. Быстро, аккуратно, с гарантией. Работаем в Уфе.';

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  '@id': `${companyData.url}/#business`,
  name: companyData.name,
  url: `${companyData.url}/`,
  image: `${companyData.url}/og-image.jpg`,
  description: siteDescription,
  telephone: companyData.phone.international,
  email: companyData.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: companyData.address.street,
    addressLocality: companyData.address.locality,
    addressRegion: companyData.address.region,
    addressCountry: companyData.address.country,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: companyData.coordinates.latitude,
    longitude: companyData.coordinates.longitude,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '10:00',
      closes: '20:00',
    },
  ],
  areaServed: {
    '@type': 'City',
    name: 'Уфа',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Услуги автоцентра',
    itemListElement: [
      'Замена автостёкол',
      'Ремонт сколов и трещин',
      'Тонирование стёкол и оптики',
      'Бронирование защитной плёнкой',
      'Обслуживание автокондиционеров',
    ].map((name) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name },
    })),
  },
};

export const metadata: Metadata = {
  generator: 'Next.js',
  title: {
    template: '%s - Башавтостекло',
    default: 'Башавтостекло — замена и ремонт автостёкол в Уфе',
  },
  description: siteDescription,
  keywords: keywordsMetadata,
  authors: [{ name: companyData.name, url: companyData.url }],
  creator: 'Soldatenko Daniil',
  publisher: 'Denisov Vladislav',
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  metadataBase: new URL(companyData.url),
  alternates: {
    canonical: '/',
  },
  icons: { icon: '/favicon.ico' },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: `${companyData.url}/`,
    siteName: 'Башавтостекло',
    title: 'Башавтостекло — замена и ремонт автостёкол в Уфе',
    description: siteDescription,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Башавтостекло — замена и ремонт автостёкол',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Башавтостекло — замена и ремонт автостёкол в Уфе',
    description: siteDescription,
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replaceAll('<', '\\u003c'),
          }}
        />
      </head>
      <body className="dark:bg-background font-sans">
        <SentryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </SentryProvider>
      </body>
    </html>
  );
}
