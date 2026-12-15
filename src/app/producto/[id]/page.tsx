import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductById, products, categories } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import Image from 'next/image';
import { ShoppingCart, Heart, Share2, Truck, Shield, RotateCcw, Package, MapPin, Phone, Star } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const product = getProductById(resolvedParams.id);
  
  if (!product) {
    return { title: 'Producto no encontrado' };
  }

  return {
    title: `${product.name} | Tonalisimo`,
    description: `${product.description || `Compra ${product.name} al mejor precio.`} Precio: ${formatPrice(product.price)}. Garantía oficial y retiro en tienda.`,
    openGraph: {
      title: `${product.name} | Tonalisimo`,
      description: `${product.description || `Compra ${product.name} al mejor precio.`}`,
      images: [{ url: product.image, width: 800, height: 800, alt: product.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.name} | Tonalisimo`,
      description: `${product.description || `Compra ${product.name} al mejor precio.`}`,
      images: [product.image],
    },
  };
}

export async function generateStaticParams() {
  return products.slice(0, 50).map(p => ({ id: p.id }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const resolvedParams = await params;
  const product = getProductById(resolvedParams.id);
  
  if (!product) {
    notFound();
  }

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const category = categories.find(c => c.name === product.category);
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const breadcrumbs = [
    { name: 'Inicio', href: '/' },
    { name: 'Categorías', href: '/categorias' },
    { name: category?.name || product.category, href: category ? `/categoria/${category.id}` : '#' },
    { name: product.name, href: '#' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <nav className="px-6 py-4 bg-dark-50 border-b border-dark-100" aria-label="Breadcrumb">
        <div className="container mx-auto">
          <ol className="flex items-center gap-2 text-sm text-dark-500 flex-wrap">
            {breadcrumbs.map((crumb, index) => (
              <li key={crumb.name} className="flex items-center gap-2">
                {index > 0 && <span className="text-dark-300">/</span>}
                {index === breadcrumbs.length - 1 ? (
                  <span className="text-dark-900 font-medium truncate max-w-xs" aria-current="page">{crumb.name}</span>
                ) : (
                  <a href={crumb.href} className="hover:text-primary-600 transition-colors">{crumb.name}</a>
                )}
              </li>
            ))}
          </ol>
        </div>
      </nav>

      {/* Product Main */}
      <section className="py-8 md:py-12" aria-labelledby="product-title">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-dark-50">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {discount > 0 && (
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-red-500 text-white text-sm font-bold rounded">
                      -{discount}%
                    </span>
                  </div>
                )}
                {product.featured && (
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-primary-500 text-white text-sm font-bold rounded flex items-center gap-1">
                      <span>⚡</span> Destacado
                    </span>
                  </div>
                )}
              </div>

              {/* Thumbnails - placeholder for now */}
              <div className="flex gap-3 overflow-x-auto pb-2">
                {[1,2,3,4].map((i) => (
                  <button
                    key={i}
                    className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 border-dark-200 hover:border-primary-500 transition-colors"
                    aria-label={`Ver imagen ${i}`}
                  >
                    <div className="w-full h-full bg-dark-100 flex items-center justify-center">
                      <span className="text-dark-400 text-xs">Imagen {i}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Category & Brand */}
              <div className="flex items-center gap-3 flex-wrap">
                {product.brand && (
                  <span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
                    {product.brand}
                  </span>
                )}
                <span className="px-3 py-1 bg-dark-100 text-dark-700 rounded-full text-sm">
                  {product.category}
                </span>
                {product.inStock && (
                  <span className="flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm">
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                    Disponible
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 id="product-title" className="text-3xl md:text-4xl font-bold text-dark-900 leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-dark-500 text-sm">4.8 (127 reseñas)</span>
                <a href="#reviews" className="text-primary-600 hover:underline text-sm">Ver reseñas</a>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-4 flex-wrap">
                <span className="text-3xl md:text-4xl font-bold text-primary-600">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-2xl text-dark-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>

              {/* Description */}
              {product.description && (
                <div className="prose prose-dark max-w-none text-dark-600 border-t border-dark-100 pt-6">
                  <p>{product.description}</p>
                </div>
              )}

              {/* Benefits */}
              <div className="grid grid-cols-2 gap-3 border-t border-dark-100 pt-6">
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                  <Truck className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-green-800 text-sm">Envío Gratis</p>
                    <p className="text-green-700 text-xs">En compras mayores a $100</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                  <Shield className="w-6 h-6 text-blue-600 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-blue-800 text-sm">Garantía Oficial</p>
                    <p className="text-blue-700 text-xs">En todos nuestros productos</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl">
                  <RotateCcw className="w-6 h-6 text-purple-600 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-purple-800 text-sm">30 Días Devolución</p>
                    <p className="text-purple-700 text-xs">Fácil y sin complicaciones</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl">
                  <MapPin className="w-6 h-6 text-orange-600 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-orange-800 text-sm">Retiro en Tienda</p>
                    <p className="text-orange-700 text-xs">6 sedes en Venezuela</p>
                  </div>
                </div>
              </div>

              {/* Add to Cart */}
              <div className="border-t border-dark-100 pt-6 space-y-4">
                <ProductCard product={product} variant="default" />
                
                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="flex-1 btn-secondary flex items-center justify-center gap-2">
                    <Heart className="w-5 h-5" />
                    Guardar
                  </button>
                  <button className="flex-1 btn-secondary flex items-center justify-center gap-2">
                    <Share2 className="w-5 h-5" />
                    Compartir
                  </button>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="bg-primary-50 border border-primary-200 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-500 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17 6c0-2.76-2.24-5-5-5s-5 2.24-5 5c0 1.66.67 3.2 1.77 4.32L2 22l5.67-1.51c1.47.63 3.1.76 4.33.23C10.67 21.32 12 19.79 12 17c0-2.76 2.24-5 5-5zm-1.75 2.11c-.69.53-1.17 1.36-1.29 2.27-.14 1.06.34 2.08 1.04 2.86.4.47.96.79 1.59.85.41.04.78-.12 1.09-.41.24-.23.53-.51.85-.85.84-.76 1.38-1.78 1.19-2.86-.12-.66-.59-1.14-1.24-1.42-.65-.28-1.37-.21-1.92.11z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark-900 mb-1">¿Necesitas asesoría personalizada?</h3>
                    <p className="text-dark-600 text-sm mb-3">
                      Habla directo con un asesor en tu sede preferida por WhatsApp. 
                      Te ayudamos a elegir el mejor producto para ti.
                    </p>
                    <a 
                      href="https://wa.me/584141234567"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 btn-primary text-sm"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17 6c0-2.76-2.24-5-5-5s-5 2.24-5 5c0 1.66.67 3.2 1.77 4.32L2 22l5.67-1.51c1.47.63 3.1.76 4.33.23C10.67 21.32 12 19.79 12 17c0-2.76 2.24-5 5-5zm-1.75 2.11c-.69.53-1.17 1.36-1.29 2.27-.14 1.06.34 2.08 1.04 2.86.4.47.96.79 1.59.85.41.04.78-.12 1.09-.41.24-.23.53-.51.85-.85.84-.76 1.38-1.78 1.19-2.86-.12-.66-.59-1.14-1.24-1.42-.65-.28-1.37-.21-1.92.11z"/>
                      </svg>
                      Contactar por WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specs Tabs */}
      <section className="py-12 bg-dark-50" aria-labelledby="specs-heading">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="border border-dark-200 rounded-xl overflow-hidden bg-white">
              <nav className="flex border-b border-dark-200" aria-label="Tabs">
                {['Especificaciones', 'Detalles', 'Garantía', 'Reseñas'].map((tab, index) => (
                  <button
                    key={tab}
                    className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                      index === 0 
                        ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50' 
                        : 'text-dark-500 hover:text-dark-900'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </nav>
              
              <div className="p-6 md:p-8">
                {/* Specs Content */}
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-dark-900 mb-4 flex items-center gap-2">
                        <Package className="w-5 h-5 text-primary-500" />
                        Información General
                      </h4>
                      <dl className="space-y-3 text-sm">
                        <div className="flex justify-between py-2 border-b border-dark-100">
                          <dt className="text-dark-500">Marca</dt>
                          <dd className="font-medium text-dark-900">{product.brand || 'N/A'}</dd>
                        </div>
                        <div className="flex justify-between py-2 border-b border-dark-100">
                          <dt className="text-dark-500">Categoría</dt>
                          <dd className="font-medium text-dark-900">{product.category}</dd>
                        </div>
                        <div className="flex justify-between py-2 border-b border-dark-100">
                          <dt className="text-dark-500">SKU</dt>
                          <dd className="font-medium text-dark-900 font-mono">{product.id.toUpperCase()}</dd>
                        </div>
                        <div className="flex justify-between py-2 border-b border-dark-100">
                          <dt className="text-dark-500">Disponibilidad</dt>
                          <dd className="font-medium text-green-600 flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-green-500" />
                            En stock
                          </dd>
                        </div>
                        <div className="flex justify-between py-2">
                          <dt className="text-dark-500">Garantía</dt>
                          <dd className="font-medium text-dark-900">1 año oficial del fabricante</dd>
                        </div>
                      </dl>
                    </div>
                    <div>
                      <h4 className="font-semibold text-dark-900 mb-4 flex items-center gap-2">
                        <Shield className="w-5 h-5 text-primary-500" />
                        Servicios Incluidos
                      </h4>
                      <ul className="space-y-3 text-sm">
                        <li className="flex items-center gap-2 text-dark-600">
                          <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                            <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                          </span>
                          Garantía oficial del fabricante
                        </li>
                        <li className="flex items-center gap-2 text-dark-600">
                          <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                            <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                          </span>
                          Soporte técnico por WhatsApp
                        </li>
                        <li className="flex items-center gap-2 text-dark-600">
                          <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                            <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                          </span>
                          Asesoría pre-venta gratuita
                        </li>
                        <li className="flex items-center gap-2 text-dark-600">
                          <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                            <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                          </span>
                          Configuración inicial asistida
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-white" aria-labelledby="related-heading">
          <div className="container mx-auto px-6">
            <header className="mb-10">
              <h2 id="related-heading" className="text-3xl font-bold text-dark-900 mb-2">
                Productos Relacionados
              </h2>
              <p className="text-dark-500">Más opciones en {product.category}</p>
            </header>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((p, index) => (
                <ProductCard key={p.id} product={p} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}