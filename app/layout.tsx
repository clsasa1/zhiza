import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Oswald, JetBrains_Mono } from 'next/font/google'
import './globals.css'

// Static files in public/ are not auto-prefixed with basePath (set at deploy for /zhiza).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

const oswald = Oswald({ subsets: ['latin', 'cyrillic'], variable: '--font-oswald' })
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-jetbrains',
})

const SITE_ORIGIN = 'https://clsasa.ru'
const SITE_URL = `${SITE_ORIGIN}/zhiza/`
const TITLE = 'ЖИЗА: симулятор жизни'
const DESCRIPTION = 'Текстовый симулятор жизни в РФ. Один ход, один год. Каждый выбор оставляет эхо.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName: 'ЖИЗА',
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: `${SITE_URL}og.png`, width: 1200, height: 630, alt: 'ЖИЗА: текстовый симулятор жизни' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}og.png`],
  },
  generator: 'v0.app',
  icons: {
    icon: [
      { url: `${basePath}/favicon.ico`, sizes: '48x48' },
      { url: `${basePath}/favicon.svg`, type: 'image/svg+xml' },
      { url: `${basePath}/icon.svg`, type: 'image/svg+xml' },
      { url: `${basePath}/favicon-32.png`, sizes: '32x32', type: 'image/png' },
    ],
    apple: `${basePath}/apple-touch-icon.png`,
  },
  manifest: `${basePath}/site.webmanifest`,
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#211f1c',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className={`dark bg-background ${oswald.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">
        {children}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  )
}
