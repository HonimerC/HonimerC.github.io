'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Instagram, MapPin, Clock, CreditCard, ShieldCheck, Zap, Handshake } from 'lucide-react';

const branches = [
  {
    name: 'Maturín',
    address: 'Edif. Centro Empresarial Karelvi’s, PB, Local Nro. 2',
    state: 'Estado Monagas',
  },
  {
    name: 'Valencia',
    address: 'C.C. Patio Trigal, No. Cívico 157-70, Parroquia San José',
    state: 'Estado Carabobo',
  },
  {
    name: 'Maracay',
    address: 'C.C. Galería Plaza, Local N1-7, Av. Bolívar',
    state: 'Estado Aragua',
  },
];

const quickLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/categorias/', label: 'Catálogo' },
  { href: '/ofertas/', label: 'Promociones' },
  { href: '/destacados/', label: 'Destacados' },
  { href: '/marcas/', label: 'Marcas' },
  { href: '/sedes/', label: 'Sedes' },
];

const paymentMethods = ['Punto de venta', 'Pago móvil', 'Zelle', 'Divisas'];

export function Footer() {
  return (
    <footer className="bg-wine-900 text-cream-300 border-t-4 border-primary-500">
      {/* Franja de marca */}
      <div className="bg-primary-500 text-white">
        <div className="container mx-auto px-6 py-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-bold uppercase tracking-wide text-center">
          <span className="flex items-center gap-2">
            <Zap className="w-4 h-4" aria-hidden />
            Marcas originales
          </span>
          <span className="flex items-center gap-2">
            <Handshake className="w-4 h-4" aria-hidden />
            Atención personalizada
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" aria-hidden />
            Garantía y respaldo
          </span>
          <span>#BIENHECHOENVENEZUELA</span>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div>
            <Image
              src="/images/logo.jpg"
              alt="Tonalisimo"
              width={180}
              height={52}
              className="h-12 w-auto object-contain rounded-lg"
            />
            <p className="mt-4 text-sm leading-relaxed">
              Red de tiendas venezolana especialista en tecnología y protección eléctrica, nacida
              del respaldo del grupo TONAL.
            </p>
            <a
              href="https://www.instagram.com/tonalisimo/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 bg-cream-200 text-wine-900 font-semibold text-sm px-4 py-2.5 rounded-xl hover:bg-gold-400 transition-colors"
            >
              <Instagram className="w-4 h-4" aria-hidden />
              @tonalisimo
            </a>
            <p className="mt-4 text-xs text-cream-400/70">RIF: J508828500</p>
            <Image
              src="/images/tonalito/despedida.jpg"
              alt="Tonalito, la mascota de Tonalisimo, invita a visitar nuestras sedes"
              width={160}
              height={200}
              className="mt-5 w-24 rounded-lg border-2 border-cream-200/30 shadow-[4px_4px_0_rgba(237,130,30,0.8)] rotate-[-3deg]"
              loading="lazy"
            />
          </div>

          {/* Sedes */}
          <div>
            <h3 className="flex items-center gap-2 text-white font-bold mb-4">
              <MapPin className="w-4 h-4 text-primary-400" aria-hidden />
              Nuestras sedes
            </h3>
            <ul className="space-y-3 text-sm">
              {branches.map((branch) => (
                <li key={branch.name}>
                  <span className="block font-semibold text-cream-200">{branch.name}</span>
                  <span className="block text-cream-400/80 leading-snug">{branch.address}</span>
                  <span className="block text-cream-400/60 text-xs">{branch.state}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Enlaces */}
          <div>
            <h3 className="flex items-center gap-2 text-white font-bold mb-4">
              <Zap className="w-4 h-4 text-primary-400" aria-hidden />
              Explora
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Información */}
          <div>
            <h3 className="flex items-center gap-2 text-white font-bold mb-4">
              <Clock className="w-4 h-4 text-primary-400" aria-hidden />
              Atención al cliente
            </h3>
            <p className="text-sm leading-relaxed">
              Lunes a sábados
              <br />
              8:30 AM – 12:00 PM
              <br />
              1:00 PM – 5:30 PM
            </p>

            <h3 className="flex items-center gap-2 text-white font-bold mt-6 mb-3">
              <CreditCard className="w-4 h-4 text-primary-400" aria-hidden />
              Formas de pago
            </h3>
            <ul className="flex flex-wrap gap-2 text-xs">
              {paymentMethods.map((method) => (
                <li
                  key={method}
                  className="bg-wine-800 border border-wine-700 text-cream-200 px-3 py-1.5 rounded-lg"
                >
                  {method}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-wine-800">
        <div className="container mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream-400/70 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Tonalisimo. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden />
            Compra segura · Asesoría por WhatsApp · Retiro en tienda
          </p>
        </div>
      </div>
    </footer>
  );
}
