import { Metadata } from 'next';
import { brands, products, categories } from '@/lib/products';
import { slugify } from '@/lib/utils';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Marcas | Tonalisimo',
  description:
    'Marcas que manejamos en Tonalisimo: TONAL, CDP, APC, Powertek y PQ Global. Protección eléctrica con garantía y asesoría.',
};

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
            Protección eléctrica con las marcas que conoces. Según lo que necesites proteger, te
            recomendamos la opción exacta.
          </p>
        </div>
      </section>

      {/* Marcas */}
      <section className="py-14 md:py-20 bg-cream-200" aria-labelledby="brands-heading">
        <div className="container mx-auto px-6">
          <h2 id="brands-heading" className="sr-only">
            Nuestras marcas
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {brands.map((brand, index) => {
              const count = products.filter((p) => p.brand === brand.name).length;
              const cats = Array.from(
                new Set(products.filter((p) => p.brand === brand.name).map((p) => p.category))
              );

              return (
                <div
                  key={brand.name}
                  className="bg-white rounded-2xl border-2 border-dark-900 overflow-hidden shadow-[5px_5px_0_#241815] hover:-translate-y-1 transition-transform duration-300 animate-slide-up"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="bg-primary-500 text-white px-6 py-5 flex items-center justify-between">
                    <h3 className="text-2xl font-black uppercase tracking-tight">{brand.name}</h3>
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

          <div className="mt-12 rounded-2xl border-2 border-dark-900 bg-wine-900 text-cream-200 p-8 md:p-10 shadow-[8px_8px_0_#ed821e] text-center">
            <h2 className="text-2xl md:text-3xl font-black text-white">
              ¿No sabes cuál es para ti?
            </h2>
            <p className="mt-3 text-cream-300 max-w-xl mx-auto">
              Cuéntanos qué quieres proteger —tu computadora, nevera, aire acondicionado, TV o
              consola— y te recomendamos la opción exacta.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/categoria/proteccion/" className="btn-primary">
                Ver protección eléctrica
              </Link>
              <Link href="/sedes/" className="btn-outline border-cream-300 text-cream-200 hover:bg-cream-200 hover:text-wine-900">
                Ver sedes
                <ArrowRight className="w-4 h-4 ml-1" aria-hidden />
              </Link>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-dark-500">
            También trabajamos con productos de{' '}
            {categories.map((c, i) => (
              <span key={c.id}>
                {i > 0 && (i === categories.length - 1 ? ' y ' : ', ')}
                <Link href={`/categoria/${c.id}/`} className="font-semibold text-primary-600 hover:underline">
                  {c.name}
                </Link>
              </span>
            ))}
            .
          </p>
        </div>
      </section>
    </div>
  );
}
