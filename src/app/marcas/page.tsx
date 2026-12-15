import { Metadata } from 'next';
import { brands, products } from '@/lib/products';
import { slugify } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BadgeCheck, Zap, Gamepad2, Volume2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Marcas | Tonalisimo',
  description:
    'Marcas que manejamos en Tonalisimo: protección eléctrica TONAL, CDP, APC, Powertek y PQ Global; gaming Sony y Nintendo; audio ARX. Garantía y asesoría.',
};

const brandGroups = [
  {
    id: 'proteccion',
    title: 'Protección eléctrica',
    subtitle: 'Protectores de voltaje, reguladores y UPS para tus equipos.',
    icon: Zap,
  },
  {
    id: 'gaming',
    title: 'Gaming y consolas',
    subtitle: 'Consolas y videojuegos para jugar en casa.',
    icon: Gamepad2,
  },
  {
    id: 'audio',
    title: 'Audio',
    subtitle: 'Cornetas Bluetooth con luces LED para tu evento o tu setup.',
    icon: Volume2,
  },
];

export default function MarcasPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-wine-900 text-cream-200 pt-28 md:pt-36 pb-14 md:pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 40%, #ed821e 0, transparent 45%), radial-gradient(circle at 80% 60%, #f1bc4b 0, transparent 40%)',
          }}
          aria-hidden
        />
        <div className="relative container mx-auto px-6 text-center">
          <span className="inline-flex items-center gap-2 bg-gold-400 text-wine-900 font-bold text-xs px-4 py-2 rounded-full uppercase tracking-wide">
            <BadgeCheck className="w-4 h-4" aria-hidden />
            Marcas originales
          </span>
          <h1 className="mt-5 text-4xl md:text-5xl font-black text-white">
            Marcas que <span className="text-primary-500">manejamos</span>
          </h1>
          <p className="mt-4 text-lg text-cream-300 max-w-2xl mx-auto">
            Protección eléctrica, gaming y audio con las marcas que conoces. Según lo que
            necesites, te recomendamos la opción exacta.
          </p>
        </div>
      </section>

      {/* Marcas por rubro */}
      <section className="py-14 md:py-20 bg-cream-200" aria-labelledby="brands-heading">
        <div className="container mx-auto px-6">
          <h2 id="brands-heading" className="sr-only">
            Nuestras marcas por rubro
          </h2>

          <div className="space-y-14">
            {brandGroups.map((group) => {
              const groupBrands = brands.filter((b) => b.group === group.id);

              return (
                <div key={group.id}>
                  <header className="flex items-center gap-3 mb-6">
                    <span className="w-11 h-11 rounded-xl bg-wine-900 text-gold-400 flex items-center justify-center shrink-0">
                      <group.icon className="w-5 h-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-black text-dark-900 leading-tight">
                        {group.title}
                      </h3>
                      <p className="text-dark-500 text-sm">{group.subtitle}</p>
                    </div>
                  </header>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {groupBrands.map((brand, index) => {
                      const count = products.filter((p) => p.brand === brand.name).length;
                      const cats = Array.from(
                        new Set(
                          products.filter((p) => p.brand === brand.name).map((p) => p.category)
                        )
                      );

                      return (
                        <div
                          key={brand.name}
                          className="bg-white rounded-2xl border-2 border-dark-900 overflow-hidden shadow-[5px_5px_0_#241815] hover:-translate-y-1 transition-transform duration-300 animate-slide-up"
                          style={{ animationDelay: `${index * 80}ms` }}
                        >
                          <div className="bg-primary-500 text-white px-6 py-5 flex items-center justify-between">
                            <h4 className="text-2xl font-black uppercase tracking-tight">
                              {brand.name}
                            </h4>
                            <Zap className="w-6 h-6 text-gold-400" aria-hidden />
                          </div>
                          <div className="p-6">
                            <p className="text-dark-600">{brand.description}</p>
                            <div className="mt-4 flex flex-wrap gap-2">
                              {cats.map((cat) => (
                                <Link
                                  key={cat}
                                  href={`/categoria/${slugify(cat)}/`}
                                  className="text-xs font-bold bg-cream-200 border border-dark-200 text-dark-700 px-3 py-1.5 rounded-lg hover:border-primary-500 hover:text-primary-600 transition-colors"
                                >
                                  {cat}
                                </Link>
                              ))}
                            </div>
                            <p className="mt-4 text-sm text-dark-500">
                              {count > 0
                                ? `${count} ${count === 1 ? 'producto disponible' : 'productos disponibles'} en el catálogo`
                                : 'Disponible en tienda — consulta por WhatsApp'}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-14 grid md:grid-cols-[1fr_auto] gap-8 items-center rounded-2xl border-2 border-dark-900 bg-wine-900 text-cream-200 p-8 md:p-10 shadow-[8px_8px_0_#ed821e]">
            <div className="text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-black text-white">
                ¿No sabes cuál es para ti?
              </h2>
              <p className="mt-3 text-cream-300 max-w-xl">
                Cuéntanos qué quieres proteger —tu computadora, nevera, aire acondicionado, TV o
                consola— y te recomendamos la opción exacta.
              </p>
              <div className="mt-6 flex justify-center md:justify-start">
                <Link href="/categoria/proteccion/" className="btn-primary whitespace-nowrap">
                  Ver protección eléctrica
                  <ArrowRight className="w-4 h-4 ml-1" aria-hidden />
                </Link>
              </div>
            </div>
            <Image
              src="/images/tonalito/asesoria.jpg"
              alt="Tonalito, la mascota de Tonalisimo, te asesora para elegir la opción exacta"
              width={220}
              height={274}
              className="hidden md:block w-44 lg:w-52 rounded-xl border-4 border-cream-200 shadow-[8px_8px_0_rgba(237,130,30,0.9)] rotate-[3deg]"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
