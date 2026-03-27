import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://cleaner-site.by'),
  title: {
    default: 'ЧистоМебель — Химчистка мебели на дому | Минск и область',
    template: '%s | ЧистоМебель — Химчистка мебели',
  },
  description: 'Профессиональная выездная химчистка мебели в Минске и области. Диваны от 50 руб, ковры от 9 руб/м². Современное оборудование, экологичные средства. Звоните!',
  keywords: [
    'химчистка мебели', 'химчистка дивана', 'химчистка на дому', 'выездная химчистка',
    'чистка дивана минск', 'химчистка ковра', 'чистка матраса', 'химчистка кресла',
    'профессиональная чистка мебели', 'химчистка мебели цены', 'чистка мягкой мебели',
    'химчистка угловой диван', 'химчистка стул', 'химчистка подушка'
  ],
  openGraph: {
    type: 'website',
    locale: 'ru_BY',
    siteName: 'ЧистоМебель',
    title: 'ЧистоМебель — Выездная химчистка мебели | Минск',
    description: 'Профессиональная выездная химчистка мебели. Диваны, ковры, кресла, матрасы. Экологично, быстро, гарантия результата.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ЧистоМебель — Химчистка мебели на дому',
    description: 'Профессиональная выездная химчистка мебели в Минске. Диваны от 50 руб.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  },
  alternates: {
    canonical: '/',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'ЧистоМебель',
              description: 'Профессиональная выездная химчистка мебели в Минске и области',
              '@id': 'https://cleaner-site.by',
              url: 'https://cleaner-site.by',
              telephone: '+375-XX-XXX-XX-XX',
              priceRange: 'от 5 руб',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Минск',
                addressCountry: 'BY',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: '53.9045',
                longitude: '27.5615',
              },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                  opens: '08:00',
                  closes: '20:00',
                },
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Saturday', 'Sunday'],
                  opens: '09:00',
                  closes: '18:00',
                },
              ],
              sameAs: [],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Услуги химчистки мебели',
                itemListElement: [
                  { '@type': 'Offer', name: 'Химчистка дивана', price: '50', priceCurrency: 'BYN' },
                  { '@type': 'Offer', name: 'Химчистка углового дивана', price: '70', priceCurrency: 'BYN' },
                  { '@type': 'Offer', name: 'Химчистка ковра', price: '9', priceCurrency: 'BYN' },
                  { '@type': 'Offer', name: 'Химчистка кресла', price: '25', priceCurrency: 'BYN' },
                  { '@type': 'Offer', name: 'Химчистка матраса', price: '20', priceCurrency: 'BYN' },
                ],
              },
            }),
          }}
        />
      </head>
      <body>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#0f1929',
              color: '#e2e8f0',
              border: '1px solid rgba(14, 165, 233, 0.3)',
            },
          }}
        />
        {children}
      </body>
    </html>
  )
}
