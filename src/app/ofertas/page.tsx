import { Metadata } from 'next';
import { products } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';

export const metadata: Metadata = {
  title: 'Ofertas y Descuentos | Tonalisimo',
  description: 'Las mejores ofertas en tecnología: smartphones, laptops, gaming, audio y más. Descuentos hasta 50%, garantía oficial y retiro gratis en 6 sedes.',
};

const discountedProducts = products.filter(p => p.originalPrice && p.originalPrice > p.price && p.inStock);
const flashDeals = discountedProducts.filter(p => p.featured).slice(0, 4);
const otherDeals = discountedProducts.filter(p => !p.featured);

export default function OfertasPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero with Countdown */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-red-600 via-red-700 to-red-900 overflow-hidden" aria-labelledby="ofertas-title">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-400/20 via-transparent to-transparent" />
        <div className="absolute inset-0">
          {[1,2,3,4,5].map(i => (
            <div key={i} className="absolute rounded-full bg-yellow-300/10 blur-3xl" style={{
              width: `${80 + i * 60}px`,
              height: `${80 + i * 60}px`,
              top: `${10 + i * 15}%`,
              left: `${5 + i * 18}%`,
            }} />
          ))}
        </div>
        
        <div className="relative container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400/20 border border-yellow-400/50 rounded-full text-yellow-300 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
            ¡OFERTAS ESPECIALES HASTA 50% OFF!
          </div>
          
          <h1 id="ofertas-title" className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Ofertas <span className="text-yellow-300">Especiales</span>
          </h1>
          <p className="text-lg md:text-xl text-red-100 mb-10 max-w-2xl mx-auto">
            Descuentos increíbles en tecnología. Stock limitado, garantía oficial y retiro gratis en tienda.
          </p>

          {/* Countdown Timer */}
          <div className="grid grid-cols-4 gap-4 max-w-md mx-auto mb-10" id="countdown">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="text-3xl md:text-4xl font-bold text-yellow-300 font-mono" id="days">02</div>
              <div className="text-xs text-red-200 uppercase tracking-wider">Días</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="text-3xl md:text-4xl font-bold text-yellow-300 font-mono" id="hours">14</div>
              <div className="text-xs text-red-200 uppercase tracking-wider">Horas</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="text-3xl md:text-4xl font-bold text-yellow-300 font-mono" id="minutes">32</div>
              <div className="text-xs text-red-200 uppercase tracking-wider">Minutos</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="text-3xl md:text-4xl font-bold text-yellow-300 font-mono" id="seconds">15</div>
              <div className="text-xs text-red-200 uppercase tracking-wider">Segundos</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#ofertas-grid" className="bg-yellow-400 text-red-900 hover:bg-yellow-300 px-8 py-4 rounded-lg font-bold text-lg transition-colors">
              Ver Todas las Ofertas
            </a>
            <a 
              href="https://wa.me/584141234567"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-yellow-400 text-yellow-300 hover:bg-yellow-400 hover:text-red-900 px-8 py-4 rounded-lg font-bold text-lg transition-colors"
            >
              Consultar Stock por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Flash Deals */}
      <section className="py-12 bg-white border-b border-dark-100" aria-labelledby="flash-heading">
        <div className="container mx-auto px-6">
          <header className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-500 flex items-center justify-center animate-pulse">
                <span className="text-white font-bold text-sm">⚡</span>
              </div>
              <div>
                <h2 id="flash-heading" className="text-2xl font-bold text-dark-900">Ofertas Flash</h2>
                <p className="text-dark-500 text-sm">Solo por tiempo limitado - Stock muy limitado</p>
              </div>
            </div>
            <a href="#ofertas-grid" className="text-primary-600 hover:underline font-medium text-sm">Ver todas →</a>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {flashDeals.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} variant="featured" />
            ))}
          </div>
        </div>
      </section>

      {/* All Deals Grid */}
      <section id="ofertas-grid" className="py-16 md:py-24 bg-dark-50" aria-labelledby="all-deals-heading">
        <div className="container mx-auto px-6">
          <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
              <h2 id="all-deals-heading" className="text-3xl font-bold text-dark-900 mb-2">
                Todas las Ofertas ({discountedProducts.length} productos)
              </h2>
              <p className="text-dark-500">Descuentos en todas las categorías</p>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <select className="input-field w-auto py-2 text-sm appearance-none bg-white">
                <option value="discount">Mayor descuento</option>
                <option value="price-asc">Precio: Menor a Mayor</option>
                <option value="price-desc">Precio: Mayor a Menor</option>
                <option value="newest">Más recientes</option>
              </select>
              <select className="input-field w-auto py-2 text-sm appearance-none bg-white">
                <option value="all">Todas las categorías</option>
                <option value="celulares">Celulares</option>
                <option value="laptops">Laptops</option>
                <option value="gaming">Gaming</option>
                <option value="audio">Audio</option>
                <option value="tv-video">TV y Video</option>
                <option value="accesorios">Accesorios</option>
                <option value="computacion">Computación</option>
                <option value="proteccion">Protección</option>
              </select>
            </div>
          </header>

          {discountedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {discountedProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <svg className="w-16 h-16 text-dark-200 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <h3 className="text-lg font-medium text-dark-700 mb-2">No hay ofertas activas</h3>
              <p className="text-dark-500">Vuelve pronto para ver nuestras promociones</p>
            </div>
          )}

          {/* Pagination */}
          {discountedProducts.length > 12 && (
            <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Paginación">
              <button className="px-4 py-2 rounded-lg border border-dark-200 hover:bg-dark-100 disabled:opacity-50" disabled>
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
      </section>

      {/* Savings Calculator */}
      <section className="py-16 bg-white border-y border-dark-100" aria-labelledby="savings-heading">
        <div className="container mx-auto px-6">
          <header className="text-center mb-12">
            <h2 id="savings-heading" className="text-3xl font-bold text-dark-900 mb-4">
              Tu Ahorro en Tonalisimo
            </h2>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="text-center p-8 bg-green-50 rounded-2xl">
              <div className="text-5xl font-bold text-green-600 mb-2">Hasta 50%</div>
              <div className="text-dark-500">Descuento en productos seleccionados</div>
            </div>
            <div className="text-center p-8 bg-blue-50 rounded-2xl">
              <div className="text-5xl font-bold text-blue-600 mb-2">$0</div>
              <div className="text-dark-500">Envío gratis en compras +$100</div>
            </div>
            <div className="text-center p-8 bg-purple-50 rounded-2xl">
              <div className="text-5xl font-bold text-purple-600 mb-2">$0</div>
              <div className="text-dark-500">Retiro en tienda gratis</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-red-600 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ¡No Te Pierdas Estas Ofertas!
          </h2>
          <p className="text-red-100 mb-8 max-w-xl mx-auto">
            El stock es limitado. Arma tu carrito ahora y coordina el retiro en tu sede favorita por WhatsApp
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/categorias" className="bg-white text-red-600 hover:bg-red-50 px-10 py-4 rounded-lg font-bold text-lg transition-colors">
              Ver Todas las Ofertas
            </a>
            <a 
              href="https://wa.me/584141234567"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white hover:bg-white/10 px-10 py-4 rounded-lg font-bold text-lg transition-colors"
            >
              WhatsApp para Reservar
            </a>
          </div>
        </div>
      </section>

      {/* Countdown Script */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              // Set countdown to 2 days 14 hours from now
              const targetDate = new Date();
              targetDate.setDate(targetDate.getDate() + 2);
              targetDate.setHours(23, 59, 59, 0);
              
              function updateCountdown() {
                const now = new Date().getTime();
                const distance = targetDate.getTime() - now;
                
                if (distance < 0) {
                  document.getElementById('days').textContent = '00';
                  document.getElementById('hours').textContent = '00';
                  document.getElementById('minutes').textContent = '00';
                  document.getElementById('seconds').textContent = '00';
                  return;
                }
                
                const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);
                
                document.getElementById('days').textContent = String(days).padStart(2, '0');
                document.getElementById('hours').textContent = String(hours).padStart(2, '0');
                document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
                document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
              }
              
              updateCountdown();
              setInterval(updateCountdown, 1000);
            })();
          `,
        }}
      />
    </div>
  );
}