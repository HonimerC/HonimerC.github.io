import { Hero, TrustBar } from '@/components/Hero';
import { CategoriesSection } from '@/components/CategoryCard';
import { ProductCard } from '@/components/ProductCard';
import { getFeaturedProducts, getProductsByCategory, categories } from '@/lib/products';
import Link from 'next/link';

export default function HomePage() {
  const featuredProducts = getFeaturedProducts().slice(0, 8);
  
  // Get 4 products per category for preview
  const categoryPreviews = categories.map(cat => ({
    ...cat,
    products: getProductsByCategory(cat.name).slice(0, 4),
  })).filter(cat => cat.products.length > 0);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />
      <TrustBar />

      {/* Categories Section */}
      <CategoriesSection />

      {/* Featured Products */}
      <section className="py-16 md:py-24 bg-dark-50" aria-labelledby="featured-heading">
        <div className="container mx-auto px-6">
          <header className="flex items-center justify-between mb-10">
            <div>
              <h2 id="featured-heading" className="text-3xl md:text-4xl font-bold text-dark-900 mb-2">
                Productos Destacados
              </h2>
              <p className="text-dark-500">Los favoritos de nuestros clientes esta semana</p>
            </div>
            <Link
              href="/destacados"
              className="hidden md:inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
            >
              Ver todos
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <div className="text-center mt-10 md:hidden">
            <Link href="/destacados" className="btn-outline">
              Ver todos los destacados
            </Link>
          </div>
        </div>
      </section>

      {/* Category Previews */}
      <section className="py-16 md:py-24 bg-white" aria-labelledby="categories-preview-heading">
        <div className="container mx-auto px-6">
          <header className="text-center mb-12">
            <h2 id="categories-preview-heading" className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">
              Lo Nuevo por Categoría
            </h2>
            <p className="text-lg text-dark-500 max-w-2xl mx-auto">
              Descubre los últimos lanzamientos en cada departamento
            </p>
          </header>

          <div className="space-y-16">
            {categoryPreviews.map((cat, catIndex) => (
              <section key={cat.id} className="animate-slide-up" style={{ animationDelay: `${catIndex * 150}ms` }}>
                <header className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{cat.icon}</span>
                    <div>
                      <h3 className="text-2xl font-bold text-dark-900">{cat.name}</h3>
                      <p className="text-dark-500">{cat.count} productos disponibles</p>
                    </div>
                  </div>
                  <Link
                    href={`/categoria/${cat.id}`}
                    className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition-colors hidden sm:flex"
                  >
                    Ver todo
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {cat.products.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </div>

                <div className="text-center mt-6 sm:hidden">
                  <Link href={`/categoria/${cat.id}`} className="btn-outline">
                    Ver todo {cat.name}
                  </Link>
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16 md:py-24 bg-dark-900" aria-labelledby="brands-heading">
        <div className="container mx-auto px-6">
          <header className="text-center mb-12">
            <h2 id="brands-heading" className="text-3xl md:text-4xl font-bold text-white mb-4">
              Marcas Oficiales
            </h2>
            <p className="text-lg text-dark-400 max-w-2xl mx-auto">
              Distribuidores autorizados de las mejores marcas tecnológicas mundiales
            </p>
          </header>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-6 md:gap-8">
            {[
              { name: 'Samsung', logo: '📱', color: '#1428A0' },
              { name: 'Apple', logo: '🍎', color: '#000000' },
              { name: 'Sony', logo: '🎮', color: '#000000' },
              { name: 'LG', logo: '📺', color: '#D00000' },
              { name: 'ASUS', logo: '💻', color: '#0078D7' },
              { name: 'MSI', logo: '🎮', color: '#ED1C24' },
              { name: 'Logitech', logo: '🎧', color: '#00A3E0' },
              { name: 'Xiaomi', logo: '📱', color: '#FF6900' },
              { name: 'Dell', logo: '💻', color: '#007DB8' },
              { name: 'HP', logo: '💻', color: '#0096D6' },
              { name: 'Lenovo', logo: '💻', color: '#E2231A' },
              { name: 'Nintendo', logo: '🎮', color: '#E60012' },
              { name: 'Bose', logo: '🎧', color: '#000000' },
              { name: 'JBL', logo: '🎧', color: '#FF6600' },
              { name: 'Anker', logo: '🔌', color: '#00B8D9' },
              { name: 'SanDisk', logo: '💾', color: '#E60012' },
            ].map((brand, index) => (
              <Link
                key={brand.name}
                href={`/marca/${brand.name.toLowerCase()}`}
                className="group flex flex-col items-center justify-center p-6 rounded-xl bg-dark-800 border border-dark-700 hover:border-primary-500/50 hover:bg-dark-700 transition-all duration-300"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${brand.color}20` }}>
                  <span className="text-3xl md:text-4xl group-hover:scale-110 transition-transform">{brand.logo}</span>
                </div>
                <span className="font-semibold text-white text-center group-hover:text-primary-400 transition-colors">{brand.name}</span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/marcas" className="inline-flex items-center gap-2 border-2 border-dark-600 text-dark-300 hover:border-primary-500 hover:text-primary-400 font-medium px-6 py-3 rounded-lg transition-colors">
              Ver todas las marcas
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary-500 relative overflow-hidden" aria-labelledby="cta-heading">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-400/20 via-transparent to-transparent" />
        <div className="absolute inset-0">
          {[1,2,3,4].map(i => (
            <div key={i} className="absolute rounded-full bg-white/5 blur-3xl" style={{
              width: `${100 + i * 80}px`,
              height: `${100 + i * 80}px`,
              top: `${10 + i * 20}%`,
              left: `${5 + i * 22}%`,
            }} />
          ))}
        </div>
        
        <div className="relative container mx-auto px-6 text-center">
          <h2 id="cta-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            ¿Listo para tu próxima compra tech?
          </h2>
          <p className="text-lg md:text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
            Arma tu carrito, elige tu sede favorita y recibe asesoría personalizada por WhatsApp. 
            Sin pagos automáticos, solo la mejor atención.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/categorias" className="btn-primary bg-white text-primary-600 hover:bg-primary-50 px-10 py-4 text-lg">
              Explorar Productos
            </Link>
            <Link href="/sedes" className="btn-outline border-white text-white hover:bg-white/10 px-10 py-4 text-lg">
              Ver Nuestras Sedes
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 md:py-24 bg-dark-900" aria-labelledby="newsletter-heading">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 id="newsletter-heading" className="text-3xl md:text-4xl font-bold text-white mb-4">
              Suscríbete a nuestro Newsletter
            </h2>
            <p className="text-dark-400 mb-8">
              Recibe ofertas exclusivas, lanzamientos y tips tech directo en tu correo
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" action="/newsletter" method="POST">
              <label htmlFor="email" className="sr-only">Correo electrónico</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="tu@email.com"
                required
                className="flex-1 px-4 py-4 bg-dark-800 border border-dark-700 rounded-lg text-white placeholder-dark-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Suscribirme
              </button>
            </form>
            <p className="text-dark-500 text-sm mt-4">
              Sin spam, solo lo mejor. Cancela cuando quieras.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}