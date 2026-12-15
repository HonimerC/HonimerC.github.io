import { Metadata } from 'next';
import { getFeaturedProducts, products } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';

export const metadata: Metadata = {
  title: 'Productos Destacados | Tonalisimo',
  description: 'Descubre los productos más vendidos y mejor valorados: smartphones, laptops, gaming, audio y más. Garantía oficial y retiro en tienda.',
};

export default function DestacadosPage() {
  const featuredProducts = getFeaturedProducts();
  const allProducts = products.filter(p => p.inStock);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-dark-50 to-white" aria-labelledby="destacados-title">
        <div className="container mx-auto px-6 text-center">
          <h1 id="destacados-title" className="text-4xl md:text-5xl font-bold text-dark-900 mb-6">
            Productos <span className="text-primary-500">Destacados</span>
          </h1>
          <p className="text-lg md:text-xl text-dark-500 max-w-3xl mx-auto">
            Los favoritos de nuestros clientes: mejor valorados, más vendidos y con la mejor relación calidad-precio
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-dark-600">
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-yellow-500" /> Top Ventas</span>
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500" /> 4.8+ Estrellas</span>
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-500" /> Stock Inmediato</span>
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-purple-500" /> Garantía Oficial</span>
          </div>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="py-16 md:py-24 bg-white" aria-labelledby="featured-grid-heading">
        <div className="container mx-auto px-6">
          <header className="mb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 id="featured-grid-heading" className="text-3xl font-bold text-dark-900 mb-2">
                  {featuredProducts.length} Productos Destacados
                </h2>
                <p className="text-dark-500">Seleccionados por nuestro equipo de expertos</p>
              </div>
              <div className="flex items-center gap-3">
                <label htmlFor="sort-featured" className="text-sm text-dark-500">Ordenar:</label>
                <select id="sort-featured" className="input-field w-auto py-2 text-sm appearance-none bg-white">
                  <option value="featured">Destacados primero</option>
                  <option value="rating">Mejor valorados</option>
                  <option value="sales">Más vendidos</option>
                  <option value="price-asc">Precio: Menor a Mayor</option>
                  <option value="price-desc">Precio: Mayor a Menor</option>
                  <option value="discount">Mayor descuento</option>
                </select>
              </div>
            </div>
          </header>

          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {featuredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <svg className="w-16 h-16 text-dark-200 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
              <h3 className="text-lg font-medium text-dark-700 mb-2">No hay productos destacados</h3>
              <p className="text-dark-500">Vuelve pronto para ver nuestras selecciones</p>
            </div>
          )}

          {/* Load More */}
          <div className="text-center mt-10">
            <button className="btn-outline inline-flex items-center gap-2">
              Cargar más productos
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.303-1.106 3.182 0z" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Categories with Featured */}
      <section className="py-16 bg-dark-50" aria-labelledby="by-category-heading">
        <div className="container mx-auto px-6">
          <header className="text-center mb-12">
            <h2 id="by-category-heading" className="text-3xl font-bold text-dark-900 mb-4">
              Destacados por Categoría
            </h2>
          </header>

          <div className="space-y-12">
            {[
              { category: 'Celulares', icon: '📱' },
              { category: 'Laptops', icon: '💻' },
              { category: 'Gaming', icon: '🎮' },
              { category: 'Audio', icon: '🎧' },
              { category: 'TV y Video', icon: '📺' },
              { category: 'Accesorios', icon: '🔌' },
            ].map((cat, index) => {
              const catProducts = products.filter(p => p.category === cat.category && p.featured && p.inStock).slice(0, 4);
              
              return (
                <section key={cat.category} className="animate-slide-up" style={{ animationDelay: `${index * 150}ms` }}>
                  <header className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{cat.icon}</span>
                      <h3 className="text-2xl font-bold text-dark-900">{cat.category}</h3>
                    </div>
                    <a href={`/categoria/${cat.category.toLowerCase()}`} className="text-primary-600 hover:underline font-medium text-sm">
                      Ver todos →
                    </a>
                  </header>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {catProducts.map((product, pIndex) => (
                      <ProductCard key={product.id} product={product} index={pIndex} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white border-y border-dark-100" aria-labelledby="why-heading">
        <div className="container mx-auto px-6">
          <header className="text-center mb-12">
            <h2 id="why-heading" className="text-3xl font-bold text-dark-900 mb-4">
              ¿Por Qué Elegir Nuestros Destacados?
            </h2>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: '⭐', title: 'Selección Experta', desc: 'Nuestro equipo técnico prueba y selecciona cada producto destacado personalmente' },
              { icon: '📊', title: 'Mejor Valorados', desc: 'Solo productos con 4.5+ estrellas y excelentes reseñas de clientes reales' },
              { icon: '💰', title: 'Mejor Precio', desc: 'Negociamos directamente con distribuidores para ofrecerte el mejor precio del mercado' },
              { icon: '🚀', title: 'Stock Inmediato', desc: 'Todos los destacados tienen disponibilidad inmediata en nuestras 6 sedes' },
              { icon: '🛡️', title: 'Garantía Total', desc: 'Garantía oficial del fabricante + soporte técnico gratuito por WhatsApp' },
              { icon: '🎁', title: 'Ofertas Exclusivas', desc: 'Descuentos especiales solo disponibles en nuestra selección de destacados' },
            ].map((item) => (
              <div key={item.title} className="text-center p-6 bg-dark-50 rounded-2xl hover:bg-primary-50 transition-colors">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold text-dark-900 mb-2">{item.title}</h3>
                <p className="text-dark-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-500 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ¿Listo para Llevarte lo Mejor?
          </h2>
          <p className="text-primary-100 mb-8 max-w-xl mx-auto">
            Arma tu carrito con los destacados, elige tu sede y coordina todo por WhatsApp
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/categorias" className="btn-primary bg-white text-primary-600 hover:bg-primary-50 px-10 py-4 text-lg">
              Ver Todos los Productos
            </a>
            <a 
              href="https://wa.me/584141234567"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white/10 px-10 py-4 text-lg rounded-lg font-semibold transition-colors"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17 6c0-2.76-2.24-5-5-5s-5 2.24-5 5c0 1.66.67 3.2 1.77 4.32L2 22l5.67-1.51c1.47.63 3.1.76 4.33.23C10.67 21.32 12 19.79 12 17c0-2.76 2.24-5 5-5zm-1.75 2.11c-.69.53-1.17 1.36-1.29 2.27-.14 1.06.34 2.08 1.04 2.86.4.47.96.79 1.59.85.41.04.78-.12 1.09-.41.24-.23.53-.51.85-.85.84-.76 1.38-1.78 1.19-2.86-.12-.66-.59-1.14-1.24-1.42-.65-.28-1.37-.21-1.92.11z"/>
              </svg>
              Asesoría WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}