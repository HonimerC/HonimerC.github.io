import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { categories, getProductsByCategory } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import { CategoryCard } from '@/components/CategoryCard';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const category = categories.find(c => c.id === resolvedParams.slug);
  
  if (!category) {
    return { title: 'Categoría no encontrada' };
  }

  return {
    title: `${category.name} | Tonalisimo`,
    description: `Descubre ${category.count} productos en ${category.name}. Compra online y retira en nuestras sedes en Venezuela.`,
    openGraph: {
      title: `${category.name} | Tonalisimo`,
      description: `Descubre ${category.count} productos en ${category.name}.`,
    },
  };
}

export async function generateStaticParams() {
  return categories.map(cat => ({ slug: cat.id }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const resolvedParams = await params;
  const category = categories.find(c => c.id === resolvedParams.slug);
  
  if (!category) {
    notFound();
  }

  const products = getProductsByCategory(category.name);
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);
  const regularProducts = products.filter(p => !p.featured);

  // Get related categories
  const otherCategories = categories.filter(c => c.id !== category.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      {/* Category Hero */}
      <section className="relative py-16 md:py-24 bg-gradient-to-b from-dark-50 to-white" aria-labelledby="category-title">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-500/10 via-transparent to-transparent" />
        <div className="container mx-auto px-6 relative">
          <nav className="mb-6" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-dark-500">
              <li><a href="/" className="hover:text-primary-600 transition-colors">Inicio</a></li>
              <li className="text-dark-300">/</li>
              <li><a href="/categorias" className="hover:text-primary-600 transition-colors">Categorías</a></li>
              <li className="text-dark-300">/</li>
              <li className="text-dark-900 font-medium" aria-current="page">{category.name}</li>
            </ol>
          </nav>
          
          <header className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-500/10 text-primary-700 rounded-full text-sm font-medium mb-4">
              <span className="text-2xl">{category.icon}</span>
              {category.count} productos
            </span>
            <h1 id="category-title" className="text-4xl md:text-5xl font-bold text-dark-900 mb-4">
              {category.name}
            </h1>
            <p className="text-lg text-dark-500">
              Encuentra los mejores {category.name.toLowerCase()} con garantía oficial y asesoría personalizada
            </p>
          </header>
        </div>
      </section>

      {/* Filters & Products Grid */}
      <section className="py-12 md:py-16" aria-label="Productos">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="lg:w-64 flex-shrink-0 hidden lg:block">
              <div className="sticky top-24 space-y-6">
                {/* Price Range */}
                <div className="bg-white p-6 rounded-xl border border-dark-100">
                  <h3 className="font-semibold text-dark-900 mb-4">Rango de Precio</h3>
                  <div className="space-y-4">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded border-dark-300 text-primary-500 focus:ring-primary-500" />
                      <span className="text-dark-700">Menos de $100</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded border-dark-300 text-primary-500 focus:ring-primary-500" />
                      <span className="text-dark-700">$100 - $500</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded border-dark-300 text-primary-500 focus:ring-primary-500" />
                      <span className="text-dark-700">$500 - $1000</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded border-dark-300 text-primary-500 focus:ring-primary-500" />
                      <span className="text-dark-700">Más de $1000</span>
                    </label>
                  </div>
                </div>

                {/* Brands Filter */}
                <div className="bg-white p-6 rounded-xl border border-dark-100">
                  <h3 className="font-semibold text-dark-900 mb-4">Marcas</h3>
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {['Samsung', 'Apple', 'Xiaomi', 'Sony', 'LG', 'ASUS', 'MSI', 'Logitech', 'Dell', 'HP', 'Lenovo'].map(brand => (
                      <label key={brand} className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 rounded border-dark-300 text-primary-500 focus:ring-primary-500" />
                        <span className="text-dark-700">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Features Filter */}
                <div className="bg-white p-6 rounded-xl border border-dark-100">
                  <h3 className="font-semibold text-dark-900 mb-4">Características</h3>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded border-dark-300 text-primary-500 focus:ring-primary-500" />
                      <span className="text-dark-700 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500" />
                        En stock
                      </span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded border-dark-300 text-primary-500 focus:ring-primary-500" />
                      <span className="text-dark-700 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-500" />
                        En oferta
                      </span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded border-dark-300 text-primary-500 focus:ring-primary-500" />
                      <span className="text-dark-700 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary-500" />
                        Destacados
                      </span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded border-dark-300 text-primary-500 focus:ring-primary-500" />
                      <span className="text-dark-700 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-500" />
                        Envío gratis
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </aside>

            {/* Products Area */}
            <div className="flex-1">
              {/* Mobile Filters Toggle */}
              <button className="lg:hidden btn-secondary w-full justify-center gap-2 mb-6" aria-expanded="false">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Filtros
              </button>

              {/* Sort & View Options */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <label htmlFor="sort" className="text-sm text-dark-500 hidden sm:block">Ordenar:</label>
                  <select id="sort" className="input-field w-auto py-2 text-sm appearance-none bg-white">
                    <option value="featured">Destacados primero</option>
                    <option value="price-asc">Precio: Menor a Mayor</option>
                    <option value="price-desc">Precio: Mayor a Menor</option>
                    <option value="name-asc">Nombre: A-Z</option>
                    <option value="name-desc">Nombre: Z-A</option>
                    <option value="newest">Más nuevos</option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-dark-500">{products.length} productos</span>
                  <button className="p-2 rounded-lg hover:bg-dark-100 transition-colors" aria-label="Vista en cuadrícula">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                  </button>
                  <button className="p-2 rounded-lg hover:bg-dark-100 transition-colors" aria-label="Vista en lista">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                  </button>
                </div>
              </div>

              {/* Featured Products Carousel */}
              {featuredProducts.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-xl font-bold text-dark-900 mb-4 flex items-center gap-2">
                    <span className="w-2 h-6 bg-primary-500 rounded-r" />
                    ⚡ Destacados de la semana
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {featuredProducts.map((product, index) => (
                      <ProductCard key={product.id} product={product} index={index} />
                    ))}
                  </div>
                </div>
              )}

              {/* All Products Grid */}
              <div>
                <h2 className="text-xl font-bold text-dark-900 mb-4">
                  Todos los {category.name} ({products.length})
                </h2>
                
                {products.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                    {products.map((product, index) => (
                      <ProductCard key={product.id} product={product} index={index} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <svg className="w-16 h-16 text-dark-200 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="text-lg font-medium text-dark-700 mb-2">No hay productos en esta categoría</h3>
                    <p className="text-dark-500">Prueba ajustando los filtros o visita otra categoría</p>
                  </div>
                )}

                {/* Pagination */}
                {products.length > 12 && (
                  <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Paginación">
                    <button className="px-4 py-2 rounded-lg border border-dark-200 hover:bg-dark-50 disabled:opacity-50" disabled>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    </button>
                    <button className="w-10 h-10 rounded-lg bg-primary-500 text-white font-medium">1</button>
                    <button className="w-10 h-10 rounded-lg border border-dark-200 hover:bg-dark-50">2</button>
                    <button className="w-10 h-10 rounded-lg border border-dark-200 hover:bg-dark-50">3</button>
                    <span className="text-dark-400 px-2">...</span>
                    <button className="w-10 h-10 rounded-lg border border-dark-200 hover:bg-dark-50">5</button>
                    <button className="px-4 py-2 rounded-lg border border-dark-200 hover:bg-dark-50">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </button>
                  </nav>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Categories */}
      <section className="py-16 bg-dark-50" aria-labelledby="related-categories-heading">
        <div className="container mx-auto px-6">
          <header className="text-center mb-12">
            <h2 id="related-categories-heading" className="text-3xl font-bold text-dark-900 mb-4">
              Otras Categorías Populares
            </h2>
          </header>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherCategories.map((cat, index) => (
              <CategoryCard key={cat.id} category={cat} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-500 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ¿No encontraste lo que buscabas?
          </h2>
          <p className="text-primary-100 mb-8 max-w-xl mx-auto">
            Contáctanos por WhatsApp y un asesor te ayudará a encontrar el producto perfecto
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
            Hablar con un asesor
          </a>
        </div>
      </section>
    </div>
  );
}