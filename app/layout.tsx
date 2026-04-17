import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://gizlibahceodakokusu.com.tr'),
  title: {
    default: 'Gizli Bahçe Çubuklu Oda Kokusu | 100ml Premium Bambu Çubuklu Koku',
    template: '%s | Gizli Bahçe Oda Kokusu'
  },
  description: 'Gizli Bahçe çubuklu oda kokusu 100ml şişesiyle evinize doğanın büyüsünü taşıyor. Premium bambu çubuklar sayesinde uzun süre kalıcı koku deneyimi. Pendik İstanbul\'dan Türkiye\'ye hizmet.',
  keywords: ['gizli bahçe oda kokusu', 'çubuklu oda kokusu', '100ml oda kokusu', 'bambu çubuklu koku', 'premium oda kokusu', 'karakar home', 'pendik oda kokusu', 'istanbul oda kokusu', 'doğal oda kokusu', 'kalıcı oda kokusu'],
  authors: [{ name: 'KARAKAR HOME' }],
  creator: 'KARAKAR HOME',
  publisher: 'KARAKAR HOME',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://gizlibahceodakokusu.com.tr',
    siteName: 'Gizli Bahçe Çubuklu Oda Kokusu',
    title: 'Gizli Bahçe Çubuklu Oda Kokusu | 100ml Premium Bambu Çubuklu Koku',
    description: 'Gizli Bahçe çubuklu oda kokusu 100ml şişesiyle evinize doğanın büyüsünü taşıyor. Premium bambu çubuklar sayesinde uzun süre kalıcı koku deneyimi.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Gizli Bahçe Çubuklu Oda Kokusu',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gizli Bahçe Çubuklu Oda Kokusu | 100ml Premium Bambu Çubuklu Koku',
    description: 'Gizli Bahçe çubuklu oda kokusu 100ml şişesiyle evinize doğanın büyüsünü taşıyor. Premium bambu çubuklar sayesinde uzun süre kalıcı koku deneyimi.',
    site: '@karakarhome',
    creator: '@karakarhome',
    images: ['/og-image.jpg'],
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
    google: 'google-site-verification-code',
  },
  alternates: {
    canonical: 'https://gizlibahceodakokusu.com.tr',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Gizli Bahçe Çubuklu Oda Kokusu',
    description: 'Gizli Bahçe çubuklu oda kokusu 100ml şişesiyle evinize doğanın büyüsünü taşıyor. Premium bambu çubuklar sayesinde uzun süre kalıcı koku deneyimi.',
    brand: {
      '@type': 'Brand',
      name: 'KARAKAR HOME'
    },
    manufacturer: {
      '@type': 'Organization',
      name: 'KARAKAR HOME',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Esenyalı Mah. Edebali Cad. No:13/A',
        addressLocality: 'Pendik',
        addressRegion: 'İstanbul',
        postalCode: '34903',
        addressCountry: 'TR'
      },
      telephone: '+905451814040',
      email: 'info@gizlibahceodakokusu.com.tr'
    },
    offers: {
      '@type': 'Offer',
      url: 'https://www.karakarhome.com.tr/gizli-bahce-oda-kokusu/',
      priceCurrency: 'TRY',
      price: '689',
      priceValidUntil: '2025-12-31',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        name: 'KARAKAR HOME'
      }
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '127'
    }
  }

  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
