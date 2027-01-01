import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { IntroSplash } from '@/components/site/IntroSplash'
import { site, siteUrl } from '@/content/site'
import './globals.css'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.title, template: '%s · Present IQ' },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: site.locale,
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
  },
  formatDetection: { telephone: false, email: false, address: false },
}

export const viewport: Viewport = {
  themeColor: '#F4F2EC',
  colorScheme: 'light',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${geist.variable} ${geistMono.variable}`}>
      <head>
        {/* Hide scroll-reveal elements only when JS runs; un-hide if it never wires up. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__piqReveal)document.documentElement.classList.add('no-reveal')},4000);try{if(sessionStorage.getItem('piq_intro_seen')||window.matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.setAttribute('data-intro-skip','true')}catch(e){}",
          }}
        />
      </head>
      <body>
        <noscript>
          <style>{`.grow-y,.grow-x,.fade-cell,[data-reveal]{transform:none!important;opacity:1!important}.intro-splash{display:none!important}`}</style>
        </noscript>
        <IntroSplash />
        <a href="#main" className="sr-only-focusable">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
