import { Metadata } from 'next';
import { products } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import Image from 'next/image';
import Link from 'next/link';
import { Tag, ArrowRight, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Promociones | Tonalisimo',
  description:
    'Promociones vigentes en Tonalisimo: 20% OFF en cornetas, lleva 3 y paga 2 en protectores de voltaje y regulador RTL-1000 gratis con tu CPU.',
};

const promos = [
  {
    title: '20% OFF en todos los modelos de cornetas',
    text: 'SP-80RBT, SP-880RBT, SP-2080RBT, SLK-10, ARQ-SP-1068BK y BZX-5000. Black, pink y camo disponibles.',
    image:
      '/images/products/tonalisimo_913994859_122110000551533150_1382063500527923389_n.jpg',
    href: '/categoria/audio/',
    cta: 'Ver cornetas',
  },
  {
    title: 'Lleva 3 y paga 2 en protectores de voltaje',
    text: '2x TE-2 + 1x TN-2 de TONAL. Además, por la compra de 2 protectores para equipos electrónicos te llevas gratis 1 protector para nevera.',
    image:
      '/images/products/tonalisimo_913264267_122111198229533150_8850278430941834680_n.jpg',
    href: '/categoria/proteccion/',
    cta: 'Ver protectores',
  },
  {
    title: 'Regulador RTL-1000 gratis',
    text: 'Al comprar tu CPU de 6ta generación en adelante o All in One, te llevas gratis un regulador de voltaje RTL-1000 de TONAL.',
    image:
      '/images/products/tonalisimo_916615091_122111956455533150_795547569068816069_n.jpg',
    href: '/categoria/proteccion/',
    cta: 'Ver reguladores',
  },
];

const discountedProducts = products.filter(
  (p) => p.originalPrice && p.originalPrice > p.price && p.inStock
);

export default function OfertasPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-wine-900 text-cream-200 pt-28 md:pt-36 pb-14 md:pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 35%, #ed821e 0, transparent 45%), radial-gradient(circle at 85% 65%, #f1bc4b 0, transparent 40%)',
          }}
          aria-hidden
        />
        <div className="relative container mx-auto px-6 text-center">
          <span className="inline-flex items-center gap-2 bg-primary-500 text-white font-bold text-xs px-4 py-2 rounded-full uppercase tracking-wide">
            <Sparkles className="w-4 h-4" aria-hidden />
            Promociones vigentes
          </span>
          <h1 className="mt-5 text-4xl md:text-5xl font-black text-white">
            Promociones <span className="text-gold-400">y combos</span>
          </h1>
          <p className="mt-4 text-lg text-cream-300 max-w-2xl mx-auto">
            Estas son las ofertas que estamos publicando en redes. Pregunta por disponibilidad al
            asesor de tu sede.
          </p>
        </div>
      </section>

      {/* Promos */}
      <section className="py-14 md:py-20 bg-cream-200" aria-labelledby="promos-heading">
        <div className="container mx-auto px-6">
          <h2 id="promos-heading" className="sr-only">
            Promociones
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {promos.map((promo, index) => (
              <article
                key={promo.title}
                className="flex flex-col bg-white rounded-2xl border-2 border-dark-900 overflow-hidden shadow-[6px_6px_0_#241815] hover:-translate-y-1 transition-transform duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-cream-100">
                  <Image
                    src={promo.image}
                    alt={promo.title}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <span className="absolute top-3 left-3 flex items-center gap-1.5 bg-gold-400 text-wine-900 text-[11px] font-black uppercase tracking-wide px-3 py-1.5 rounded-full border-2 border-dark-900">
                    <Tag className="w-3 h-3" aria-hidden />
                    Promo
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-black text-dark-900 leading-snug">{promo.title}</h3>
                  <p className="text-dark-500 text-sm mt-3 leading-relaxed flex-1">{promo.text}</p>
                  <Link
                    href={promo.href}
                    className="mt-5 inline-flex items-center gap-2 btn-primary justify-center"
                  >
                    {promo.cta}
                    <ArrowRight className="w-4 h-4" aria-hidden />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Productos con descuento */}
      <section className="py-14 md:py-20 bg-white border-t-2 border-dark-900" aria-labelledby="discounts-heading">
        <div className="container mx-auto px-6">
          <header className="mb-8">
            <span className="text-primary-600 font-bold text-sm uppercase tracking-widest">
              Con descuento
            </span>
            <h2 id="discounts-heading" className="text-3xl md:text-4xl font-black text-dark-900 mt-1">
              Productos en oferta
            </h2>
          </header>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {discountedProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <p className="mt-8 text-sm text-dark-500 text-center">
            Los precios y descuentos pueden variar según la sede. Confirma con tu asesor por
            WhatsApp.
          </p>
        </div>
      </section>
    </div>
  );
}
