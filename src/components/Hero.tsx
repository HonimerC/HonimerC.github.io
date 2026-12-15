'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, Headphones, BadgeCheck, MapPin, ArrowRight, Zap } from 'lucide-react';

const heroPoster = '/images/products/tonalisimo_830486653_18099159953267312_5401239063860620009_n.jpg';

export function Hero() {
  return (
    <section className="relative bg-wine-900 text-cream-200 overflow-hidden pt-24 md:pt-32 pb-14 md:pb-20">
      {/* Textura de fondo */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 30%, #ed821e 0, transparent 45%), radial-gradient(circle at 80% 70%, #f1bc4b 0, transparent 45%)',
        }}
        aria-hidden
      />
      <div
        className="absolute -left-24 -bottom-24 w-72 h-72 rounded-full bg-primary-500/10 blur-3xl"
        aria-hidden
      />

      <div className="relative container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="animate-slide-up">
            <span className="inline-flex items-center gap-2 bg-gold-400 text-wine-900 font-bold text-xs md:text-sm px-4 py-2 rounded-full uppercase tracking-wide">
              <Zap className="w-3.5 h-3.5" aria-hidden />
              Protección eléctrica + Tecnología
            </span>

            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] text-white">
              Todo en{' '}
              <span className="text-primary-500">un solo lugar</span>
            </h1>

            <p className="mt-5 text-base md:text-lg text-cream-300 max-w-xl leading-relaxed">
              Red de tiendas venezolana especialista en tecnología y protección eléctrica, nacida
              del respaldo del grupo <strong className="text-white">TONAL</strong>. Marcas originales,
              asesoría personalizada y garantía en cada compra.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/categorias/"
                className="inline-flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-bold px-7 py-4 rounded-xl transition-colors"
              >
                Explorar catálogo
                <ArrowRight className="w-5 h-5" aria-hidden />
              </Link>
              <Link
                href="/sedes/"
                className="inline-flex items-center justify-center gap-2 border-2 border-cream-300/40 hover:border-gold-400 hover:text-gold-400 text-cream-200 font-bold px-7 py-4 rounded-xl transition-colors"
              >
                <MapPin className="w-5 h-5" aria-hidden />
                Ver sedes
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream-300">
              <li className="flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-gold-400" aria-hidden /> Marcas originales
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-gold-400" aria-hidden /> Garantía
              </li>
              <li className="flex items-center gap-2">
                <Headphones className="w-4 h-4 text-gold-400" aria-hidden /> Asesoría personalizada
              </li>
            </ul>
          </div>

          {/* Póster real de la marca */}
          <div className="relative mx-auto w-full max-w-[340px] lg:max-w-[400px] animate-slide-up" style={{ animationDelay: '150ms' }}>
            <div className="rotate-[-2deg] rounded-3xl overflow-hidden border-4 border-cream-200 shadow-[14px_14px_0_rgba(237,130,30,0.9)]">
              <Image
                src={heroPoster}
                alt="Tonalisimo: todo en un solo lugar — protección eléctrica, computación y accesorios"
                width={400}
                height={711}
                priority
                className="w-full h-auto"
                sizes="(max-width: 1024px) 340px, 400px"
              />
            </div>
            <div className="absolute -bottom-5 -left-4 bg-gold-400 text-wine-900 font-black text-sm px-4 py-2 rounded-lg border-2 border-dark-900 rotate-[-4deg]">
              ¡Pide tu cotización por WhatsApp!
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const trustItems = [
  {
    icon: BadgeCheck,
    title: 'Marcas originales',
    text: 'TONAL, CDP, APC, Powertek y PQ Global',
  },
  {
    icon: Headphones,
    title: 'Atención personalizada',
    text: 'Asesoría antes y después de tu compra',
  },
  {
    icon: ShieldCheck,
    title: 'Garantía y respaldo',
    text: 'Respaldo del grupo TONAL en cada equipo',
  },
  {
    icon: MapPin,
    title: 'Retiro en tienda',
    text: 'Maturín, Valencia y Maracay',
  },
];

export function TrustBar() {
  return (
    <section className="bg-cream-100 border-y-2 border-dark-900" aria-label="Beneficios">
      <div className="container mx-auto px-6 py-8 md:py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {trustItems.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span className="shrink-0 w-11 h-11 rounded-xl bg-wine-900 text-gold-400 flex items-center justify-center">
                <item.icon className="w-5 h-5" aria-hidden />
              </span>
              <div>
                <h3 className="font-bold text-dark-900 text-sm md:text-base leading-tight">
                  {item.title}
                </h3>
                <p className="text-dark-500 text-xs md:text-sm mt-1">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
