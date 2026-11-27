import type { Metadata, Viewport } from 'next';
import { Archivo, Inter } from 'next/font/google';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toast';
import { SmoothScroll } from '@/animations/SmoothScroll';
import { Preloader } from '@/animations/Preloader';
import { Cursor } from '@/animations/Cursor';
import { BASE_URL, metadataConfig } from '@/libs/metadata';
import { company } from '@/content/site';
import '@/styles/globals.css';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  ...metadataConfig.home,
  metadataBase: new URL(BASE_URL),
  icons: { icon: '/MCC-LOGO.png', shortcut: '/MCC-LOGO.png', apple: '/MCC-LOGO.png' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf9f6' },
    { media: '(prefers-color-scheme: dark)', color: '#0d1215' },
  ],
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company.name,
  alternateName: company.short,
  url: company.url,
  logo: `${company.url}/MCC-LOGO.png`,
  email: company.email,
  description: 'We build your dreams with modern construction solutions.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '52 El-Ansar, Ad Doqi, Dokki',
    addressLocality: 'Giza',
    addressRegion: 'Giza Governorate',
    postalCode: '3751060',
    addressCountry: 'EG',
  },
  sameAs: [company.facebook],
};

/**
 * Runs before first paint: theme class (same storage key as the original site),
 * `js` gating, the hero intro pre-hide and the first-visit preloader, plus a failsafe
 * that removes every hiding class after 4.5s whatever happens to the JS bundle.
 */
const headScript = `(function(){var d=document.documentElement;try{if(JSON.parse(localStorage.getItem('mcc-theme')||'false'))d.classList.add('dark')}catch(e){}
d.classList.add('js');var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!r){d.classList.add('js-intro');var seen=false;try{seen=sessionStorage.getItem('mcc-loaded')==='1'}catch(e){}if(!seen)d.classList.add('show-preloader')}
setTimeout(function(){d.classList.remove('js-intro','show-preloader')},4500)})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={`${archivo.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <Preloader />
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Toaster />
        <Cursor />
      </body>
    </html>
  );
}
