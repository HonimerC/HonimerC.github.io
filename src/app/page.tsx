import { Hero, TrustBar } from '@/components/Hero';
import { CategoriesSection } from '@/components/CategoryCard';
import { ProductCard } from '@/components/ProductCard';
import { getFeaturedProducts } from '@/lib/products';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Zap, ShieldCheck, MapPin, Clock, Phone } from 'lucide-react';

const promos = [
  {
    title: '20% OFF en cornetas',
    text: 'En todos los modelos de cornetas: SP-80RBT, SP-880RBT, SLK-10 y más.',
    image:
      '/images/products/tonalisimo_913994859_122110000551533150_1382063500527923389_n.jpg',
    href: '/categoria/audio/',
    tag: 'Promoción',
  },
  {
    title: 'Lleva 3 y paga 2',
    text: 'En protectores de voltaje: 2x TE-2 + 1x TN-2. Además, por la compra de 2 protectores para equipos electrónicos, llevas gratis 1 protector para nevera.',
    image:
      '/images/products/tonalisimo_913264267_122111198229533150_8850278430941834680_n.jpg',
    href: '/categoria/proteccion/',
    tag: 'Combo',
  },
  {
    title: 'Regulador RTL-1000 gratis',
    text: 'Al comprar tu CPU 6ta generación en adelante o All in One, te llevas gratis un regulador de voltaje RTL-1000.',
    image:
      '/images/products/tonalisimo_916615091_122111956455533150_795547569068816069_n.jpg',
    href: '/ofertas/',
    tag: 'Regalo',
  },
];

const sedes = [
  {
    name: 'Maturín',
    address: 'Edif. Centro Empresarial Karelvi’s, PB, Local Nro. 2',
    detail: 'Estado Monagas',
  },
  {
    name: 'Valencia',
    address: 'C.C. Patio Trigal, No. Cívico 157-70, Parroquia San José',
    detail: 'Estado Carabobo',
  },
  {
    name: 'Maracay',
    address: 'C.C. Galería Plaza, Local N1-7, Av. Bolívar',
    detail: 'Estado Aragua',
  },
];

export default function HomePage() {
  const featuredProducts = getFeaturedProducts().slice(0, 8);

  return (
    <div className="min-h-screen">
      <Hero />
      <TrustBar />
      <CategoriesSection />

      {/* Destacados */}
      <section className="py-14 md:py-20 bg-cream-200" aria-labelledby="featured-heading">
        <div className="container mx-auto px-6">
          <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-primary-600 font-bold text-sm uppercase tracking-widest">
                Lo más pedido
              </span>
              <h2
                id="featured-heading"
                className="text-3xl md:text-4xl font-black text-dark-900 mt-1"
              >
                Productos destacados
              </h2>
            </div>
            <Link
              href="/destacados/"
              className="inline-flex items-center gap-2 font-semibold text-dark-900 hover:text-primary-600 transition-colors"
            >
              Ver todos
              <ArrowRight className="w-4 h-4" aria-hidden />
            </Link>
          </header>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Protección eléctrica */}
      <section className="py-14 md:py-20 bg-wine-900 text-cream-200 relative overflow-hidden" aria-labelledby="proteccion-heading">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 85% 20%, #ed821e 0, transparent 45%), radial-gradient(circle at 10% 90%, #f1bc4b 0, transparent 40%)',
          }}
          aria-hidden
        />
        <div className="relative container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-flex items-center gap-2 bg-gold-400 text-wine-900 font-black text-xs px-3 py-1.5 rounded-full uppercase tracking-wide">
                <Zap className="w-3.5 h-3.5" aria-hidden />
                Nuestra especialidad
              </span>
              <h2
                id="proteccion-heading"
                className="mt-4 text-3xl md:text-4xl font-black text-white leading-tight"
              >
                Las mejores soluciones en{' '}
                <span className="text-primary-500">protección eléctrica</span>
              </h2>
              <p className="mt-4 text-cream-300 leading-relaxed max-w-xl">
                Si el voltaje sube o baja, tus equipos no deberían pagarlo. Manejamos protectores
                de voltaje, reguladores y UPS para que tu computadora, nevera, aire acondicionado,
                lavadora, TV’s y consolas sigan encendidos.
              </p>

              <ul className="mt-6 space-y-3 text-sm">
                {[
                  'Protectores de voltaje TN-2, TA-2 y TE-2 de TONAL',
                  'Reguladores RTL-1000 y RTL-3000 de TONAL',
                  'Regulador RU-AVR604 de CDP',
                  'UPS interactivos LI-504 y LI-904 de CDP',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" aria-hidden />
                    <span className="text-cream-200">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/categoria/proteccion/"
                  className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-bold px-6 py-3.5 rounded-xl transition-colors"
                >
                  Ver protección eléctrica
                  <ArrowRight className="w-5 h-5" aria-hidden />
                </Link>
                <Link
                  href="/ofertas/"
                  className="inline-flex items-center gap-2 border-2 border-cream-300/40 hover:border-gold-400 hover:text-gold-400 font-bold px-6 py-3.5 rounded-xl transition-colors"
                >
                  Ver promociones
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-[2fr_1fr] gap-4">
              <Image
                src="/images/products/tonalisimo_937756427_122116675377533150_8370681508076461121_n.jpg"
                alt="Protectores de voltaje TN-2, TA-2 y TE-2 de TONAL"
                width={400}
                height={499}
                className="w-full h-full rounded-2xl border-2 border-cream-200/30 object-cover"
                sizes="(max-width: 1024px) 100vw, 320px"
              />
              <div className="flex flex-col gap-4">
                <Image
                  src="/images/products/tonalisimo_916364219_122111956413533150_8269845750055880943_n.jpg"
                  alt="Regulador de voltaje RTL-1000 TONAL"
                  width={400}
                  height={499}
                  className="w-full flex-1 min-h-0 rounded-2xl border-2 border-cream-200/30 object-cover"
                  sizes="(max-width: 1024px) 50vw, 160px"
                />
                <Image
                  src="/images/products/tonalisimo_936713014_122116675095533150_469592696614559834_n.jpg"
                  alt="UPS interactivo LI-504 CDP"
                  width={400}
                  height={499}
                  className="w-full flex-1 min-h-0 rounded-2xl border-2 border-cream-200/30 object-cover"
                  sizes="(max-width: 1024px) 50vw, 160px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promociones reales */}
      <section className="py-14 md:py-20 bg-cream-100" aria-labelledby="promos-heading">
        <div className="container mx-auto px-6">
          <header className="mb-8">
            <span className="text-primary-600 font-bold text-sm uppercase tracking-widest">
              Vigentes
            </span>
            <h2 id="promos-heading" className="text-3xl md:text-4xl font-black text-dark-900 mt-1">
              Promociones
            </h2>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {promos.map((promo, index) => (
              <Link
                key={promo.title}
                href={promo.href}
                className="group bg-white rounded-2xl border-2 border-dark-900 overflow-hidden shadow-[5px_5px_0_#241815] hover:shadow-[9px_9px_0_#241815] hover:-translate-y-1 transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-cream-100">
                  <Image
                    src={promo.image}
                    alt={promo.title}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <span className="absolute top-3 left-3 bg-wine-900 text-gold-400 text-[11px] font-black uppercase tracking-wide px-3 py-1 rounded-full">
                    {promo.tag}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-black text-dark-900 group-hover:text-primary-600 transition-colors">
                    {promo.title}
                  </h3>
                  <p className="text-dark-500 text-sm mt-2 leading-relaxed">{promo.text}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-primary-600 font-bold text-sm">
                    Ver en catálogo
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sedes */}
      <section className="py-14 md:py-20 bg-cream-200 border-t-2 border-dark-900" aria-labelledby="sedes-heading">
        <div className="container mx-auto px-6">
          <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-primary-600 font-bold text-sm uppercase tracking-widest">
                Visítanos
              </span>
              <h2 id="sedes-heading" className="text-3xl md:text-4xl font-black text-dark-900 mt-1">
                Nuestras sedes
              </h2>
            </div>
            <Link
              href="/sedes/"
              className="inline-flex items-center gap-2 font-semibold text-dark-900 hover:text-primary-600 transition-colors"
            >
              Ver detalle
              <ArrowRight className="w-4 h-4" aria-hidden />
            </Link>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sedes.map((sede, index) => (
              <div
                key={sede.name}
                className="bg-white rounded-2xl border-2 border-dark-900 p-6 shadow-[5px_5px_0_#241815] animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-wine-900 text-gold-400 flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6" aria-hidden />
                </div>
                <h3 className="text-xl font-black text-dark-900">{sede.name}</h3>
                <p className="text-dark-500 text-sm mt-2 leading-relaxed">{sede.address}</p>
                <p className="text-dark-400 text-xs mt-1">{sede.detail}</p>
                <div className="mt-4 pt-4 border-t border-dark-200 flex items-center gap-2 text-xs text-dark-500">
                  <Clock className="w-4 h-4 text-primary-500" aria-hidden />
                  Lun a Sáb: 8:30 AM – 12:00 PM · 1:00 PM – 5:30 PM
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 md:py-20 bg-primary-500 text-white overflow-hidden" aria-labelledby="cta-heading">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
            <div className="flex-1 text-center lg:text-left">
              <h2 id="cta-heading" className="text-3xl md:text-4xl lg:text-5xl font-black mb-4">
                Arma tu pedido y pídelo por WhatsApp
              </h2>
              <p className="text-lg text-white/90 max-w-2xl mx-auto lg:mx-0 mb-8">
                Agrega los productos que necesitas, elige tu sede y recibe asesoría personalizada
                del asesor de esa tienda. Sin pagos automáticos: coordinas todo por WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/categorias/"
                  className="inline-flex items-center gap-2 bg-wine-900 hover:bg-wine-800 text-white font-bold px-8 py-4 rounded-xl transition-colors"
                >
                  Explorar catálogo
                  <ArrowRight className="w-5 h-5" aria-hidden />
                </Link>
                <a
                  href="https://www.instagram.com/tonalisimo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-white hover:bg-white hover:text-primary-600 font-bold px-8 py-4 rounded-xl transition-colors"
                >
                  <Phone className="w-5 h-5" aria-hidden />
                  Escríbenos
                </a>
              </div>
            </div>
            <Image
              src="/images/tonalito/saludo.jpg"
              alt="Tonalito, la mascota de Tonalisimo: ¡un gusto!"
              width={300}
              height={374}
              className="w-52 md:w-64 lg:w-72 shrink-0 rotate-[3deg] rounded-2xl border-4 border-white shadow-[10px_10px_0_rgba(36,24,21,0.9)]"
              sizes="(max-width: 1024px) 256px, 288px"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
