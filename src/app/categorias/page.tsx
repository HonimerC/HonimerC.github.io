import { Metadata } from 'next';
import { categories } from '@/lib/products';
import { CategoryCard } from '@/components/CategoryCard';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Todas las Categorías | Tonalisimo',
  description: 'Explora nuestras 8 categorías principales: Celulares, Laptops, Gaming, Audio, TV y Video, Accesorios, Computación y Protección.',
};

export default function CategoriasPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-dark-50 to-white" aria-labelledby="categorias-title">
        <div className="container mx-auto px-6 text-center">
          <h1 id="categorias-title" className="text-4xl md:text-5xl font-bold text-dark-900 mb-6">
            Todas las <span className="text-primary-500">Categorías</span>
          </h1>
          <p className="text-lg md:text-xl text-dark-500 max-w-3xl mx-auto">
            Encuentra exactamente lo que necesitas en nuestro catálogo completo de productos tecnológicos
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 md:py-24 bg-white" aria-labelledby="categories-grid-heading">
        <div className="container mx-auto px-6">
          <header className="text-center mb-12">
            <h2 id="categories-grid-heading" className="text-3xl font-bold text-dark-900 mb-4">
              Explora por Departamento
            </h2>
            <p className="text-dark-500">Cada categoría cuenta con productos seleccionados y garantía oficial</p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-4 mb-12">
            {categories.map((category, index) => (
              <CategoryCard key={category.id} category={category} index={index} />
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { label: 'Categorías', value: '8', icon: '📦' },
              { label: 'Productos Totales', value: '64+', icon: '📱' },
              { label: 'Marcas Oficiales', value: '16+', icon: '🏷️' },
              { label: 'Sedes en Venezuela', value: '6', icon: '📍' },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-6 bg-dark-50 rounded-2xl">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-4xl font-bold text-primary-600">{stat.value}</div>
                <div className="text-dark-500 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Details */}
      <section className="py-16 bg-dark-50" aria-labelledby="details-heading">
        <div className="container mx-auto px-6">
          <header className="text-center mb-12">
            <h2 id="details-heading" className="text-3xl font-bold text-dark-900 mb-4">
              Qué Encontrarás en Cada Categoría
            </h2>
          </header>

          <div className="space-y-12">
            {categories.map((cat, index) => (
              <article 
                key={cat.id} 
                className="grid md:grid-cols-3 gap-8 items-start animate-slide-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="md:col-span-1">
                  <div className="aspect-square rounded-2xl overflow-hidden bg-dark-100">
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-500/10 to-primary-600/10">
                      <span className="text-6xl">{cat.icon}</span>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <div className="flex items-center gap-3 mb-4">
                    <h3 className="text-2xl font-bold text-dark-900">{cat.name}</h3>
                    <span className="px-3 py-1 bg-primary-500 text-white text-sm font-medium rounded-full">{cat.count} productos</span>
                  </div>
                  <p className="text-dark-500 mb-6 max-w-2xl">
                    Descubre nuestra selección de {cat.name.toLowerCase()} con las mejores marcas, 
                    precios competitivos y garantía oficial en cada producto.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {['Samsung', 'Apple', 'Xiaomi', 'Sony', 'LG', 'ASUS', 'MSI', 'Logitech'].slice(0, 5).map((brand) => (
                      <span key={brand} className="px-3 py-1 bg-white border border-dark-200 rounded-full text-sm text-dark-600 hover:border-primary-500 hover:text-primary-600 transition-colors">
                        {brand}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/categoria/${cat.id}`}
                    className="inline-flex items-center gap-2 btn-primary"
                  >
                    Ver {cat.name}
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-500 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ¿No Encuentras lo que Buscas?
          </h2>
          <p className="text-primary-100 mb-8 max-w-xl mx-auto">
            Tenemos más productos en tienda. Contáctanos por WhatsApp y un asesor te ayudará
          </p>
          <a 
            href="https://wa.me/584141234567"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-primary-600 hover:bg-primary-50 px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17 6c0-2.76-2.24-5-5-5s-5 2.24-5 5c0 1.66.67 3.2 1.77 4.32L2 22l5.67-1.51c1.47.63 3.1.76 4.33.23C10.67 21.32 12 19.79 12 17c0-2.76 2.24-5 5-5zm-1.75 2.11c-.69.53-1.17 1.36-1.29 2.27-.14 1.06.34 2.08 1.04 2.86.4.47.96.79 1.59.85.41.04.78-.12 1.09-.41.24-.23.53-.51.85-.85.84-.76 1.38-1.78 1.19-2.86-.12-.66-.59-1.14-1.24-1.42-.65-.28-1.37-.21-1.92.11z"/>
            </svg>
            Consultar por WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}