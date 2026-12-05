import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteMusic } from './components/SiteMusic'
import SiteNav from './components/SiteNav'
import './globals.css'

export const metadata: Metadata = {
  title: { default: "Sharan Krishna", template: "%s | Sharan Krishna" },
  description: 'CS @ Cal Poly. Distributed Systems, Infrastructure, UX Foundations. Projects, experience, and writing.',

  metadataBase: new URL('https://skrsh.dev'),
  openGraph: {
    title: "Sharan's Website",
    description: 'CS @ Cal Poly. UX, Infrastructure, Distributed Systems.',
    siteName: 'Sharan',
    images: [{ url: '/og.gif', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Sharan's Website",
    description: 'CS @ Cal Poly. UX, Infrastructure, Distributed Systems.',
    images: ['/og.gif'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" id="top">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteMusic>
          <SiteNav />
          <main id="main" tabIndex={-1}>{children}</main>
        </SiteMusic>
        <footer className="contact" id="contact">
          <div className="wrap section">
            <h2>Get in touch</h2>
            <a className="contact-email" href="mailto:krishna.sharan@gmail.com">krishna.sharan@gmail.com</a>
            <div className="inline-links">
              <a href="https://www.linkedin.com/in/sharankrishna14/" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://github.com/SilverXer0" target="_blank" rel="noreferrer">GitHub</a>
            </div>
            <div className="footer-end">
              <span>© {new Date().getFullYear()} Sharan Krishna</span>
              <a href="#top">Back to top</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
