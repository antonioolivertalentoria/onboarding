import './globals.css';
import Script from 'next/script';
import Header from './components/Header';
import Footer from './components/Footer';

const GA_ID = 'G-W2XE9674VF';

export const metadata = {
  metadataBase: new URL('https://guiaonboarding.com'),
  title: {
    default: 'IntegraTalento — Guía Estratégica de Onboarding e Inducción de Personal en México',
    template: '%s | IntegraTalento',
  },
  description: 'La guía más completa sobre inducción de personal y onboarding en México. Accede a nuestro Generador de Planes de Onboarding Interactivo y acelera la retención.',
  keywords: ['onboarding México', 'inducción de personal', 'onboarding de recursos humanos', 'fidelización de talento', 'buddy program', 'onboarding digital'],
  authors: [{ name: 'IntegraTalento' }],
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: 'https://guiaonboarding.com',
    siteName: 'IntegraTalento',
    title: 'IntegraTalento — Guía Estratégica de Onboarding de Personal',
    description: 'Transforma la bienvenida de tus nuevos colaboradores en una ventaja competitiva. Incluye herramientas interactivas.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IntegraTalento — Onboarding e Inducción de Personal',
    description: 'La guía técnica y estratégica de inducción y onboarding en México.',
  },
  alternates: {
    canonical: 'https://guiaonboarding.com',
    languages: { 'es-MX': 'https://guiaonboarding.com' },
  },
  robots: { index: true, follow: true },
  verification: { google: '4AlazgM8RkvfHb67eaOgpRqDDwXzoBX3-BVMiayZsrI' },
};

export default function RootLayout({ children }) {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'IntegraTalento',
    url: 'https://guiaonboarding.com',
    description: 'Guía técnica y estratégica de onboarding e inducción de personal en México',
    areaServed: { '@type': 'Country', name: 'México', sameAs: 'https://en.wikipedia.org/wiki/Mexico' },
  };

  const webSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'IntegraTalento',
    url: 'https://guiaonboarding.com',
    inLanguage: 'es-MX',
  };

  return (
    <html lang="es-MX">
      <head>
        <meta name="geo.region" content="MX" />
        <meta name="geo.placename" content="México" />
        <link rel="alternate" hrefLang="es-MX" href="https://guiaonboarding.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSchema) }}
        />
      </head>
      <body>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
