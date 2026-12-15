'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Menu, X, MapPin, Zap } from 'lucide-react';
import { useCart } from '@/hooks/useCart';

const navLinks = [
  { href: '/categorias/', label: 'Catálogo' },
  { href: '/categoria/proteccion/', label: 'Protección' },
  { href: '/categoria/gaming/', label: 'Gaming' },
  { href: '/categoria/audio/', label: 'Audio' },
  { href: '/ofertas/', label: 'Promociones' },
  { href: '/sedes/', label: 'Sedes' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getTotalItems, openCart } = useCart();
  const totalItems = getTotalItems();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Barra informativa */}
      <div className="hidden md:block bg-wine-900 text-cream-200 text-xs">
        <div className="container mx-auto px-6 h-9 flex items-center justify-between">
          <span className="flex items-center gap-2 font-medium">
            <Zap className="w-3.5 h-3.5 text-gold-400" aria-hidden />
            #BIENHECHOENVENEZUELA · Red de tiendas venezolana de tecnología y protección eléctrica
          </span>
          <span className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-primary-400" aria-hidden />
              Maturín · Valencia · Maracay
            </span>
            <span className="text-cream-300">Lun a Sáb 8:30 AM – 5:30 PM</span>
          </span>
        </div>
      </div>

      {/* Barra principal */}
      <div
        className={`transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-cream-200/95 backdrop-blur shadow-md border-dark-200'
            : 'bg-cream-200 border-transparent'
        }`}
      >
        <div className="container mx-auto px-6 h-16 md:h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center shrink-0" aria-label="Tonalisimo - Inicio">
            <Image
              src="/images/logo.jpg"
              alt="Tonalisimo"
              width={190}
              height={56}
              priority
              className="h-11 md:h-14 w-auto object-contain"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Principal">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 rounded-lg text-sm font-semibold text-dark-800 hover:bg-wine-900 hover:text-cream-200 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCart}
              className="relative flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold px-4 py-2.5 rounded-xl transition-colors"
              aria-label={`Abrir carrito (${totalItems} productos)`}
            >
              <ShoppingBag className="w-5 h-5" aria-hidden />
              <span className="hidden sm:inline text-sm">Carrito</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[22px] h-[22px] px-1 rounded-full bg-wine-900 text-white text-xs font-bold flex items-center justify-center border-2 border-cream-200">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen((v) => !v)}
              className="lg:hidden flex items-center justify-center w-11 h-11 rounded-xl border-2 border-dark-900 text-dark-900"
              aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú móvil */}
      {isMenuOpen && (
        <nav
          className="lg:hidden bg-cream-200 border-b-2 border-dark-900 animate-slide-down"
          aria-label="Menú móvil"
        >
          <div className="container mx-auto px-6 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 rounded-xl font-semibold text-dark-900 hover:bg-wine-900 hover:text-cream-200 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
