import type { Metadata, Viewport } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';
import { CartProvider } from '@/hooks/useCart';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CartSidebar } from '@/components/CartSidebar';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://honimerc.github.io'),
  title: {
    default: 'Tonalisimo - Tecnología y protección eléctrica en Venezuela',
    template: '%s | Tonalisimo',
  },
  description:
    'Red de tiendas venezolana especialista en tecnología y protección eléctrica: protectores de voltaje, reguladores y UPS de TONAL y CDP, gaming y cornetas. Sedes en Maturín, Valencia y Maracay.',
  keywords: [
    'protección eléctrica',
    'regulador de voltaje',
    'protector de voltaje',
    'UPS',
    'Tonalisimo',
    'Venezuela',
    'Maturín',
    'Valencia',
    'Maracay',
    'gaming',
    'cornetas',
  ],
  authors: [{ name: 'Tonalisimo' }],
  creator: 'Tonalisimo',
  publisher: 'Tonalisimo',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'es_VE',
    url: 'https://honimerc.github.io/',
    siteName: 'Tonalisimo',
    title: 'Tonalisimo - Tecnología y protección eléctrica en Venezuela',
    description:
      'Protectores de voltaje, reguladores y UPS, gaming y audio. Sedes en Maturín, Valencia y Maracay.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Tonalisimo - Tecnología y protección eléctrica',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tonalisimo - Tecnología y protección eléctrica',
    description: 'Protectores de voltaje, reguladores y UPS, gaming y audio en Venezuela.',
    images: ['/images/og-image.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#ed821e',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/images/logo.jpg" type="image/jpeg" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <CartProvider>
          <Providers>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartSidebar />
            <WhatsAppFloat />
          </Providers>
        </CartProvider>
      </body>
    </html>
  );
}