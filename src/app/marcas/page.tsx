import { Metadata } from 'next';
import { categories, products } from '@/lib/products';
import { CategoryCard } from '@/components/CategoryCard';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Marcas Oficiales | Tonalisimo',
  description: 'Distribuidores autorizados de Samsung, Apple, Sony, LG, ASUS, MSI y más. Garantía oficial en todos los productos.',
};

const brands = [
  { name: 'Samsung', icon: '📱', color: '#1428A0', count: 12, categories: ['Celulares', 'TV y Video', 'Audio', 'Accesorios', 'Computación'] },
  { name: 'Apple', icon: '🍎', color: '#000000', count: 15, categories: ['Celulares', 'Laptops', 'Audio', 'Accesorios', 'Protección'] },
  { name: 'Sony', icon: '🎮', color: '#000000', count: 8, categories: ['Audio', 'TV y Video', 'Gaming', 'Cámaras'] },
  { name: 'LG', icon: '📺', color: '#D00000', count: 6, categories: ['TV y Video', 'Audio', 'Laptops', 'Monitores'] },
  { name: 'ASUS', icon: '💻', color: '#0078D7', count: 10, categories: ['Laptops', 'Gaming', 'Monitores', 'Componentes', 'Accesorios'] },
  { name: 'MSI', icon: '🎮', color: '#ED1C24', count: 7, categories: ['Laptops', 'Gaming', 'Componentes', 'Monitores'] },
  { name: 'Logitech', icon: '🎧', color: '#00A3E0', count: 9, categories: ['Audio', 'Gaming', 'Accesorios', 'Video'] },
  { name: 'Xiaomi', icon: '📱', color: '#FF6900', count: 11, categories: ['Celulares', 'TV y Video', 'Audio', 'Accesorios', 'Hogar Inteligente'] },
  { name: 'Dell', icon: '💻', color: '#007DB8', count: 8, categories: ['Laptops', 'Monitores', 'Accesorios'] },
  { name: 'HP', icon: '💻', color: '#0096D6', count: 7, categories: ['Laptops', 'Impresoras', 'Monitores', 'Accesorios'] },
  { name: 'Lenovo', icon: '💻', color: '#E2231A', count: 8, categories: ['Laptops', 'Monitores', 'Accesorios', 'Tablets'] },
  { name: 'Nintendo', icon: '🎮', color: '#E60012', count: 5, categories: ['Gaming', 'Accesorios'] },
  { name: 'Bose', icon: '🎧', color: '#000000', count: 4, categories: ['Audio'] },
  { name: 'JBL', icon: '🎧', color: '#FF6600', count: 6, categories: ['Audio', 'Portátil'] },
  { name: 'Anker', icon: '🔌', color: '#00B8D9', count: 8, categories: ['Accesorios', 'Carga', 'Audio'] },
  { name: 'SanDisk', icon: '💾', color: '#E60012', count: 5, categories: ['Computación', 'Accesorios', 'Almacenamiento'] },
];

export default function MarcasPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-dark-50 to-white" aria-labelledby="brands-title">
        <div className="container mx-auto px-6 text-center">
          <h1 id="brands-title" className="text-4xl md:text-5xl font-bold text-dark-900 mb-6">
            Marcas <span className="text-primary-500">Oficiales</span>
          </h1>
          <p className="text-lg md:text-xl text-dark-500 max-w-3xl mx-auto mb-10">
            Somos distribuidores autorizados de las mejores marcas tecnológicas mundiales. 
            Todos nuestros productos cuentan con garantía oficial del fabricante.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-dark-600">
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500" /> Garantía Oficial</span>
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-500" /> Soporte Técnico</span>
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-purple-500" /> Precios Competitivos</span>
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-orange-500" /> Stock Inmediato</span>
          </div>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="py-16 md:py-24 bg-white" aria-labelledby="brands-grid-heading">
        <div className="container mx-auto px-6">
          <header className="text-center mb-12">
            <h2 id="brands-grid-heading" className="text-3xl font-bold text-dark-900 mb-4">
              Explora por Marca
            </h2>
            <p className="text-dark-500">Encuentra todos los productos de tu marca favorita</p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {brands.map((brand, index) => (
              <Link
                key={brand.name}
                href={`/marca/${brand.name.toLowerCase()}`}
                className="group relative bg-white rounded-2xl border border-dark-100 overflow-hidden hover:border-primary-500/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="p-6">
                  <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${brand.color}15` }}>
                    <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{brand.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold text-dark-900 mb-2 group-hover:text-primary-600 transition-colors">{brand.name}</h3>
                  <p className="text-dark-500 text-sm mb-3">{brand.count} productos disponibles</p>
                  <div className="flex flex-wrap gap-1.5">
                    {brand.categories.map((cat, i) => (
                      <span key={cat} className="px-2 py-1 bg-dark-50 text-dark-600 text-xs rounded-full border border-dark-100">
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="/categorias" className="btn-outline inline-flex items-center gap-2">
              Ver por Categorías
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Featured Brands Sections */}
      <section className="py-16 bg-dark-50" aria-labelledby="featured-brands-heading">
        <div className="container mx-auto px-6">
          <header className="text-center mb-12">
            <h2 id="featured-brands-heading" className="text-3xl font-bold text-dark-900 mb-4">
              Marcas Destacadas por Categoría
            </h2>
          </header>

          <div className="space-y-16">
            {[
              { title: '📱 Smartphones', brands: ['Samsung', 'Apple', 'Xiaomi', 'Motorola', 'Infinix', 'Tecno', 'Google', 'OnePlus'] },
              { title: '💻 Laptops', brands: ['Apple', 'ASUS', 'Dell', 'Lenovo', 'HP', 'MSI', 'Acer'] },
              { title: '🎮 Gaming', brands: ['ASUS', 'MSI', 'Sony', 'Microsoft', 'Nintendo', 'Valve', 'Logitech', 'Razer'] },
              { title: '🎧 Audio', brands: ['Sony', 'Apple', 'Bose', 'Sennheiser', 'JBL', 'Marshall', 'Shure'] },
              { title: '📺 TV y Video', brands: ['LG', 'Samsung', 'Sony', 'TCL', 'Hisense', 'Xiaomi'] },
              { title: '🔌 Accesorios', brands: ['Anker', 'Belkin', 'Logitech', 'Keychron', 'SanDisk', 'Samsung'] },
            ].map((section, index) => (
              <div key={section.title} className="animate-slide-up" style={{ animationDelay: `${index * 150}ms` }}>
                <h3 className="text-2xl font-bold text-dark-900 mb-6">{section.title}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
                  {section.brands.map((brandName) => {
                    const brand = brands.find(b => b.name === brandName);
                    return (
                      <Link
                        key={brandName}
                        href={`/marca/${brandName.toLowerCase()}`}
                        className="group flex flex-col items-center justify-center p-4 rounded-xl bg-white border border-dark-100 hover:border-primary-500/50 hover:bg-primary-50 transition-all"
                      >
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: brand ? `${brand.color}15` : '#f1f5f9' }}>
                          <span className="text-2xl">{brand?.icon || '🏷️'}</span>
                        </div>
                        <span className="font-medium text-dark-900 text-sm text-center group-hover:text-primary-600 transition-colors">{brandName}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-500 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ¿Buscas una marca específica?
          </h2>
          <p className="text-primary-100 mb-8 max-w-xl mx-auto">
            Contáctanos y verificamos disponibilidad, precios y garantía oficial de cualquier marca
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