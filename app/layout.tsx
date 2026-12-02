import type { Metadata, Viewport } from 'next'
import { DM_Sans, JetBrains_Mono, Syne } from 'next/font/google'
import LocaleProvider from '../components/LocaleProvider'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '600', '700', '800'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400'],
})

const SITE_URL = 'https://kaue-dev-sigma.vercel.app'
const SITE_TITLE = 'Kauê Lima · Full-Stack Developer (Java · Next.js) · Logistics'
const SITE_DESCRIPTION =
  'Full-stack developer with 15+ years in multimodal logistics — coastal shipping, ports, rail and road — most recently at Mercosul Line (CMA CGM Group). Java, Spring Boot, Next.js and TypeScript. Open to remote roles and relocation.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    'full stack engineer',
    'logistics software',
    'LogTech',
    'maritime',
    'Java',
    'Spring Boot',
    'Next.js',
    'TypeScript',
    'remote',
  ],
  authors: [{ name: 'Kauê Lima' }],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: 'Kauê Lima',
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Kauê Lima — From the port to production' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/og.png'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  )
}
