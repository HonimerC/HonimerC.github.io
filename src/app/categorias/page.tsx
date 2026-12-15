import { Metadata } from 'next';
import { categories, products, brands } from '@/lib/products';
import { getCategoryIcon } from '@/lib/icons';
import { CategoryCard } from '@/components/CategoryCard';
import Link from 'next/link';
import { ArrowRight, Package, ShoppingCart, Tag, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Categorías | Tonalisimo',
  description:
    'Explora nuestras categorías: Protección eléctrica, Gaming y Audio. Protección eléctrica TONAL y CDP, PlayStation 5, Nintendo Switch 2 y cornetas.',
};

const stats = [
  { label: 'Categorías', value: String(categories.length), icon: Package },
  { label: 'Productos en catálogo', value: String(products.length), icon: ShoppingCart },
  { label: 'Marcas que manejamos', value: String(brands.length), icon: Tag },
  { label: 'Sedes en Venezuela', value: '3', icon: MapPin },
];

export default function CategoriasPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-wine-900 text-cream-200 pt-28 md:pt-36 pb-14 md:pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 35%, #ed821e 0, transparent 45%), radial-gradient(circle at 80% 65%, #f1bc4b 0, transparent 40%)',
          }}
          aria-hidden
        />
        <div className="relative container mx-auto px-6 text-center">
          <span className="inline-flex items-center gap-2 bg-gold-400 text-wine-900 font-bold text-xs px-4 py-2 rounded-full uppercase tracking-wide">
            Catálogo
          </span>
          <h1 className="mt-5 text-4xl md:text-5xl font-black text-white">
            Compra por <span className="text-primary-500">categoría</span>
          </h1>
          <p className="mt-4 text-lg text-cream-300 max-w-2xl mx-auto">
            Protección eléctrica, gaming y audio. Todo lo que encuentras aquí lo publicamos en
            nuestras redes.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-14 md:py-20 bg-cream-200" aria-labelledby="categories-grid-heading">
        <div className="container mx-auto px-6">
          <h2 id="categories-grid-heading" className="sr-only">
            Todas las categorías
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <CategoryCard key={category.id} category={category} index={index} />
            ))}
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="text-center bg-white border-2 border-dark-900 rounded-2xl p-6 shadow-[4px_4px_0_#241815]"
              >
                <div className="text-primary-500 mb-2 flex justify-center" aria-hidden>
                  <stat.icon className="w-7 h-7" />
                </div>
                <div className="text-3xl font-black text-wine-900">{stat.value}</div>
                <div className="text-dark-500 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detalle por categoría */}
      <section className="py-14 md:py-20 bg-white border-t-2 border-dark-900" aria-labelledby="details-heading">
        <div className="container mx-auto px-6">
          <h2 id="details-heading" className="text-3xl md:text-4xl font-black text-dark-900 mb-8">
            Qué encontrarás en cada categoría
          </h2>

          <div className="space-y-8">
            {categories.map((cat, index) => (
              <article
                key={cat.id}
                className="grid md:grid-cols-[280px_1fr] gap-6 items-start bg-cream-100 border-2 border-dark-900 rounded-2xl overflow-hidden shadow-[6px_6px_0_#241815] animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative aspect-[4/5] md:aspect-auto md:h-full min-h-[220px] bg-cream-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 md:pr-8 md:py-8">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-2xl font-black text-dark-900 flex items-center gap-2">
                      {(() => {
                        const Icon = getCategoryIcon(cat.id);
                        return <Icon className="w-6 h-6 text-primary-500" aria-hidden />;
                      })()}
                      {cat.name}
                    </h3>
                    <span className="bg-primary-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                      {cat.count} {cat.count === 1 ? 'producto' : 'productos'}
                    </span>
                  </div>
                  <p className="mt-3 text-dark-600 leading-relaxed max-w-2xl">{cat.description}</p>
                  <Link
                    href={`/categoria/${cat.id}/`}
                    className="mt-5 inline-flex items-center gap-2 btn-primary"
                  >
                    Ver {cat.name}
                    <ArrowRight className="w-4 h-4" aria-hidden />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
