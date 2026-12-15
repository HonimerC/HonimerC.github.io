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
  title: {
    default: 'Tonalisimo - Tu Tienda de Tecnología en Venezuela',
    template: '%s | Tonalisimo',
  },
  description: 'Descubre los mejores productos tecnológicos en Tonalisimo: smartphones, laptops, gaming, accesorios y más. Compra online y retira en nuestras sedes en Maturín, Caracas, Lechería y más.',
  keywords: ['tecnología', 'smartphones', 'laptops', 'gaming', 'accesorios', 'Venezuela', 'Maturín', 'Caracas', 'compras online'],
  authors: [{ name: 'Tonalisimo' }],
  creator: 'Tonalisimo',
  publisher: 'Tonalisimo',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'es_VE',
    url: 'https://tonalisimo.com',
    siteName: 'Tonalisimo',
    title: 'Tonalisimo - Tu Tienda de Tecnología en Venezuela',
    description: 'Descubre los mejores productos tecnológicos. Compra online y retira en nuestras sedes.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Tonalisimo - Tecnología',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tonalisimo - Tu Tienda de Tecnología',
    description: 'Descubre los mejores productos tecnológicos en Venezuela.',
    images: ['/images/og-image.jpg'],
  },
  verification: {
    google: 'google-site-verification-code',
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
        <link rel="icon" href="/images/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/images/apple-touch-icon.png" />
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