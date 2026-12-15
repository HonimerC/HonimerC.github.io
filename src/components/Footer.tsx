'use client';

import Link from 'next/link';
import { Facebook, Instagram, MessageCircle, Youtube, Music, MapPin, Phone, Mail, Truck, Shield, RotateCcw, Headphones } from 'lucide-react';

const branches = [
  {
    name: 'Maturín',
    address: 'CC. Centro Mayor, Local 15, Av. Bolívar',
    phone: '+58 414-1234567',
    whatsapp: '584141234567',
    hours: 'Lun-Sáb: 9AM-7PM | Dom: 10AM-5PM',
  },
  {
    name: 'Caracas - Sambil',
    address: 'CC. Sambil, Nivel Autopista, Local A-45',
    phone: '+58 414-2345678',
    whatsapp: '584142345678',
    hours: 'Lun-Dom: 10AM-8PM',
  },
  {
    name: 'Caracas - CCCT',
    address: 'CC. CT, Nivel Terraza, Local T-12',
    phone: '+58 414-3456789',
    whatsapp: '584143456789',
    hours: 'Lun-Sáb: 10AM-7PM | Dom: Cerrado',
  },
  {
    name: 'Lechería',
    address: 'CC. Plaza Mayor, Local 23, Av. Principal',
    phone: '+58 414-4567890',
    whatsapp: '584144567890',
    hours: 'Lun-Dom: 10AM-8PM',
  },
  {
    name: 'Valencia',
    address: 'CC. Metrópolis, Nivel 1, Local 108',
    phone: '+58 414-5678901',
    whatsapp: '584145678901',
    hours: 'Lun-Sáb: 10AM-7PM | Dom: 11AM-5PM',
  },
  {
    name: 'Maracay',
    address: 'CC. Hyperjumbo, Local 56, Av. Las Delicias',
    phone: '+58 414-6789012',
    whatsapp: '584146789012',
    hours: 'Lun-Dom: 9AM-7PM',
  },
];

const footerLinks = {
  empresa: [
    { name: 'Nosotros', href: '/nosotros' },
    { name: 'Sedes', href: '/sedes' },
    { name: 'Trabaja con nosotros', href: '/trabaja-con-nosotros' },
    { name: 'Blog', href: '/blog' },
    { name: 'Prensa', href: '/prensa' },
  ],
  ayuda: [
    { name: 'Preguntas Frecuentes', href: '/faq' },
    { name: 'Envíos y Entregas', href: '/envios' },
    { name: 'Devoluciones', href: '/devoluciones' },
    { name: 'Garantías', href: '/garantias' },
    { name: 'Contacto', href: '/contacto' },
  ],
  legal: [
    { name: 'Términos y Condiciones', href: '/terminos' },
    { name: 'Política de Privacidad', href: '/privacidad' },
    { name: 'Política de Cookies', href: '/cookies' },
    { name: 'Aviso Legal', href: '/aviso-legal' },
  ],
  categorias: [
    { name: 'Celulares', href: '/categoria/celulares' },
    { name: 'Laptops', href: '/categoria/laptops' },
    { name: 'Gaming', href: '/categoria/gaming' },
    { name: 'Audio', href: '/categoria/audio' },
    { name: 'TV y Video', href: '/categoria/tv-video' },
    { name: 'Accesorios', href: '/categoria/accesorios' },
  ],
};

const paymentMethods = [
  { name: 'Visa', icon: '💳' },
  { name: 'Mastercard', icon: '💳' },
  { name: 'Transferencia', icon: '🏦' },
  { name: 'Pago Móvil', icon: '📱' },
  { name: 'Zelle', icon: '💵' },
  { name: 'Binance Pay', icon: '₿' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-900 text-dark-100" role="contentinfo">
      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="inline-block" aria-label="Tonalisimo - Inicio">
              <img src="/images/logo.jpg" alt="Tonalisimo" className="h-12 w-auto" />
            </Link>
            <p className="text-dark-400 text-base leading-relaxed max-w-xs">
              Tu tienda de tecnología de confianza en Venezuela. Más de 10 años llevando 
              los mejores productos a tu puerta con garantía oficial y asesoría personalizada.
            </p>
            
            {/* Social Media */}
            <div className="flex items-center gap-4 pt-2">
              <a href="https://facebook.com/tonalisimo" target="_blank" rel="noopener noreferrer" 
                 className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center hover:bg-primary-500 transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://instagram.com/tonalisimo" target="_blank" rel="noopener noreferrer" 
                 className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center hover:bg-primary-500 transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://wa.me/584141234567" target="_blank" rel="noopener noreferrer" 
                 className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center hover:bg-primary-500 transition-colors" aria-label="WhatsApp">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="https://youtube.com/@tonalisimo" target="_blank" rel="noopener noreferrer" 
                 className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center hover:bg-primary-500 transition-colors" aria-label="YouTube">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="https://tiktok.com/@tonalisimo" target="_blank" rel="noopener noreferrer" 
                 className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center hover:bg-primary-500 transition-colors" aria-label="TikTok">
                <Music className="w-5 h-5" />
              </a>
            </div>

            {/* Payment Methods */}
            <div>
              <p className="text-dark-500 text-sm mb-3">Métodos de pago aceptados:</p>
              <div className="flex flex-wrap items-center gap-3">
                {paymentMethods.map((method) => (
                  <span key={method.name} className="flex items-center gap-1 px-3 py-1.5 bg-dark-800 rounded-lg text-sm text-dark-300 border border-dark-700">
                    <span>{method.icon}</span>
                    {method.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Empresa */}
          <nav aria-label="Empresa">
            <h3 className="font-semibold text-lg mb-4">Empresa</h3>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-dark-400 hover:text-primary-400 transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Ayuda */}
          <nav aria-label="Ayuda y Soporte">
            <h3 className="font-semibold text-lg mb-4">Ayuda y Soporte</h3>
            <ul className="space-y-3">
              {footerLinks.ayuda.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-dark-400 hover:text-primary-400 transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <nav aria-label="Información Legal">
            <h3 className="font-semibold text-lg mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-dark-400 hover:text-primary-400 transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categorías */}
          <nav aria-label="Categorías Principales">
            <h3 className="font-semibold text-lg mb-4">Categorías</h3>
            <ul className="space-y-3">
              {footerLinks.categorias.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-dark-400 hover:text-primary-400 transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Branches Section */}
      <div className="bg-dark-800/50 border-t border-dark-800">
        <div className="container mx-auto px-6 py-12">
          <h2 className="text-xl font-bold text-white mb-8 text-center">Nuestras Sedes en Venezuela</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {branches.map((branch) => (
              <article key={branch.name} className="bg-dark-800 rounded-xl p-6 border border-dark-700 hover:border-primary-500/50 transition-colors">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{branch.name}</h3>
                    <p className="text-dark-400 text-sm mt-1">{branch.address}</p>
                  </div>
                </div>
                <div className="space-y-3 text-sm">
                  <a 
                    href={`tel:${branch.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-2 text-dark-400 hover:text-primary-400 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{branch.phone}</span>
                  </a>
                  <a 
                    href={`https://wa.me/${branch.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-dark-400 hover:text-primary-400 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                  <div className="flex items-center gap-2 text-dark-500">
                    <MapPin className="w-4 h-4" />
                    <span>{branch.hours}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Bar */}
      <div className="bg-dark-900 border-t border-dark-800">
        <div className="container mx-auto px-6 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center gap-2 p-4">
              <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center">
                <Truck className="w-6 h-6 text-primary-400" />
              </div>
              <h4 className="font-semibold text-white">Envío Gratis</h4>
              <p className="text-dark-500 text-sm">En compras mayores a $100</p>
            </div>
            <div className="flex flex-col items-center gap-2 p-4">
              <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary-400" />
              </div>
              <h4 className="font-semibold text-white">Garantía Oficial</h4>
              <p className="text-dark-500 text-sm">En todos nuestros productos</p>
            </div>
            <div className="flex flex-col items-center gap-2 p-4">
              <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center">
                <RotateCcw className="w-6 h-6 text-primary-400" />
              </div>
              <h4 className="font-semibold text-white">Devoluciones Fáciles</h4>
              <p className="text-dark-500 text-sm">30 días para cambios</p>
            </div>
            <div className="flex flex-col items-center gap-2 p-4">
              <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center">
                <Headphones className="w-6 h-6 text-primary-400" />
              </div>
              <h4 className="font-semibold text-white">Soporte 24/7</h4>
              <p className="text-dark-500 text-sm">Por WhatsApp y teléfono</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-dark-950 border-t border-dark-800">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-dark-500 text-sm text-center md:text-left">
              © {currentYear} Tonalisimo. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-6 text-sm text-dark-500">
              <Link href="/terminos" className="hover:text-primary-400 transition-colors">Términos</Link>
              <Link href="/privacidad" className="hover:text-primary-400 transition-colors">Privacidad</Link>
              <Link href="/cookies" className="hover:text-primary-400 transition-colors">Cookies</Link>
              <span className="text-dark-600">Hecho en 🇻🇪 Venezuela</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}