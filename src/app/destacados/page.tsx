import { Metadata } from 'next';
import { getFeaturedProducts, categories } from '@/lib/products';
import { getCategoryIcon } from '@/lib/icons';
import { ProductCard } from '@/components/ProductCard';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Destacados | Tonalisimo',
  description:
    'Productos destacados de Tonalisimo: protección eléctrica TONAL y CDP, PlayStation 5 Slim, Nintendo Switch 2 y cornetas con 20% OFF.',
};

export default function DestacadosPage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-wine-900 text-cream-200 pt-28 md:pt-36 pb-14 md:pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 30%, #ed821e 0, transparent 45%), radial-gradient(circle at 75% 70%, #f1bc4b 0, transparent 40%)',
          }}
          aria-hidden
        />
        <div className="relative container mx-auto px-6 text-center">
          <span className="inline-flex items-center gap-2 bg-gold-400 text-wine-900 font-bold text-xs px-4 py-2 rounded-full uppercase tracking-wide">
            Lo más pedido
          </span>
          <h1 className="mt-5 text-4xl md:text-5xl font-black text-white">
            Productos <span className="text-primary-500">destacados</span>
          </h1>
          <p className="mt-4 text-lg text-cream-300 max-w-2xl mx-auto">
            Nuestra selección de protección eléctrica, gaming y audio.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-14 md:py-20 bg-cream-200" aria-labelledby="featured-grid-heading">
        <div className="container mx-auto px-6">
          <h2 id="featured-grid-heading" className="sr-only">
            Lista de destacados
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <div className="mt-12 rounded-2xl border-2 border-dark-900 bg-white p-8 shadow-[6px_6px_0_#241815]">
            <h2 className="text-2xl font-black text-dark-900">¿Por qué destacamos estos?</h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
              <p className="text-dark-600">
                <strong className="text-dark-900 block mb-1">Protección eléctrica</strong>
                Es nuestra especialidad: protectores, reguladores y UPS para tus equipos.
              </p>
              <p className="text-dark-600">
                <strong className="text-dark-900 block mb-1">Gaming</strong>
                PlayStation 5 Slim y Nintendo Switch 2 disponibles en nuestra sede de Maturín.
              </p>
              <p className="text-dark-600">
                <strong className="text-dark-900 block mb-1">Audio</strong>
                Cornetas Bluetooth con luces LED y 20% de descuento en todos los modelos.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/categorias/" className="btn-primary inline-flex items-center gap-2">
                Ver catálogo completo
                <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
              <Link href="/ofertas/" className="btn-outline inline-flex items-center gap-2">
                Ver promociones
              </Link>
            </div>
          </div>

          {/* Por categoría */}
          <div className="mt-12">
            <h2 className="text-2xl font-black text-dark-900 mb-6">Explora por categoría</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/categoria/${cat.id}/`}
                  className="group flex items-center justify-between gap-3 bg-white border-2 border-dark-900 rounded-xl px-5 py-4 hover:bg-wine-900 hover:text-cream-200 transition-colors"
                >
                  <span className="font-bold flex items-center gap-2">
                    {(() => {
                      const Icon = getCategoryIcon(cat.id);
                      return <Icon className="w-5 h-5" aria-hidden />;
                    })()}
                    {cat.name}
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
