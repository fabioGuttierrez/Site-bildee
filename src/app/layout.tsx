import type { Metadata } from 'next';
import { Syne, DM_Sans } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFab } from '@/components/ui/WhatsAppFab';
import './globals.css';

const syne = Syne({
  variable: '--font-syne',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Bildee — Desenvolvimento de Software Sob Medida',
    template: '%s | Bildee',
  },
  description:
    'Desenvolvemos sistemas web personalizados que substituem planilhas, automatizam processos e escalam junto com seu negócio. Maringá, PR.',
  keywords: [
    'desenvolvimento de software',
    'sistemas web',
    'software sob medida',
    'Maringá',
    'automação',
    'departamento pessoal',
    'FGTS',
    'calculadora trabalhista',
    'SaaS',
  ],
  authors: [{ name: 'Bildee — Gutierrez Soluções em Tecnologia LTDA' }],
  creator: 'Bildee',
  openGraph: {
    title: 'Bildee — Desenvolvimento de Software Sob Medida',
    description:
      'Sistemas web personalizados que substituem planilhas e automatizam processos.',
    url: 'https://bildee.com.br',
    siteName: 'Bildee',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bildee — Desenvolvimento de Software Sob Medida',
    description:
      'Sistemas web personalizados que substituem planilhas e automatizam processos.',
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://bildee.com.br' },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${syne.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Bildee',
              legalName: 'Gutierrez Soluções em Tecnologia LTDA',
              url: 'https://bildee.com.br',
              description: 'Desenvolvimento de software sob medida',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Maringá',
                addressRegion: 'PR',
                addressCountry: 'BR',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+55-44-99804-7474',
                contactType: 'sales',
                availableLanguage: 'Portuguese',
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen relative z-10">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppFab />
        </ThemeProvider>
      </body>
    </html>
  );
}
