import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getProductById, products, categories } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import { AddToCartButton } from '@/components/AddToCartButton';
import { formatPrice } from '@/lib/utils';
import {
  ChevronRight,
  ShieldCheck,
  MapPin,
  Headphones,
  CreditCard,
  Tag,
} from 'lucide-react';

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
    title: product.name,
    description: `${product.description || `Compra ${product.name} en Tonalisimo.`} Precio: ${formatPrice(
      product.price
    )}. Retiro en tienda en Maturín, Valencia y Maracay.`,
    openGraph: {
      title: `${product.name} | Tonalisimo`,
      description: product.description,
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export async function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Garantía y respaldo',
    text: 'Productos originales con el respaldo del grupo TONAL',
    bg: 'bg-cream-100',
    color: 'text-wine-900',
  },
  {
    icon: MapPin,
    title: 'Retiro en tienda',
    text: 'Maturín, Valencia y Maracay',
    bg: 'bg-cream-100',
    color: 'text-primary-600',
  },
  {
    icon: Headphones,
    title: 'Asesoría personalizada',
    text: 'Un asesor te acompaña antes y después de la compra',
    bg: 'bg-cream-100',
    color: 'text-wine-900',
  },
  {
    icon: CreditCard,
    title: 'Pago en tienda',
    text: 'Punto de venta, pago móvil, Zelle y divisas',
    bg: 'bg-cream-100',
    color: 'text-primary-600',
  },
];

export default async function ProductPage({ params }: ProductPageProps) {
  const resolvedParams = await params;
  const product = getProductById(resolvedParams.id);

  if (!product) {
    notFound();
  }

  const category = categories.find((c) => c.name === product.category);
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <nav
        aria-label="Migas de pan"
        className="bg-cream-100 border-b border-dark-200 pt-24 md:pt-32"
      >
        <div className="container mx-auto px-6 py-3 flex items-center gap-2 text-sm text-dark-500 overflow-x-auto">
          <Link href="/" className="hover:text-primary-600 whitespace-nowrap">
            Inicio
          </Link>
          <ChevronRight className="w-4 h-4 shrink-0" aria-hidden />
          <Link href="/categorias/" className="hover:text-primary-600 whitespace-nowrap">
            Catálogo
          </Link>
          {category && (
            <>
              <ChevronRight className="w-4 h-4 shrink-0" aria-hidden />
              <Link
                href={`/categoria/${category.id}/`}
                className="hover:text-primary-600 whitespace-nowrap"
              >
                {category.name}
              </Link>
            </>
          )}
          <ChevronRight className="w-4 h-4 shrink-0" aria-hidden />
          <span className="text-dark-900 font-medium truncate">{product.name}</span>
        </div>
      </nav>

      {/* Producto */}
      <section className="py-10 md:py-14 bg-cream-200" aria-labelledby="product-title">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Imagen */}
            <div className="relative">
              <div className="relative aspect-[4/5] sm:aspect-[4/4] lg:aspect-[4/5] max-w-lg mx-auto lg:mx-0 rounded-2xl overflow-hidden border-2 border-dark-900 shadow-[8px_8px_0_#241815] bg-cream-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 90vw, 560px"
                />
                {discount > 0 && (
                  <span className="absolute top-4 left-4 bg-primary-500 text-white font-black px-3 py-1.5 rounded-lg border-2 border-dark-900">
                    -{discount}%
                  </span>
                )}
              </div>
            </div>

            {/* Info */}
            <div className="max-w-xl">
              <div className="flex flex-wrap items-center gap-2">
                {product.brand && (
                  <span className="flex items-center gap-1.5 bg-wine-900 text-cream-200 text-xs font-black uppercase tracking-wide px-3 py-1.5 rounded-lg">
                    <Tag className="w-3 h-3" aria-hidden />
                    {product.brand}
                  </span>
                )}
                <span className="text-xs font-bold uppercase tracking-wide text-dark-500 bg-cream-100 border border-dark-200 px-3 py-1.5 rounded-lg">
                  {product.category}
                </span>
                {product.inStock && (
                  <span className="text-xs font-bold uppercase tracking-wide text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg">
                    Disponible
                  </span>
                )}
              </div>

              <h1
                id="product-title"
                className="mt-4 text-3xl md:text-4xl font-black text-dark-900 leading-tight"
              >
                {product.name}
              </h1>

              <div className="mt-4 flex items-baseline gap-3 flex-wrap">
                <span className="text-4xl font-black text-wine-900">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-xl text-dark-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-dark-500">
                Precio de referencia. Confirma disponibilidad y valor final con tu asesor.
              </p>

              {product.description && (
                <p className="mt-5 text-dark-600 leading-relaxed border-t border-dark-200 pt-5">
                  {product.description}
                </p>
              )}

              <div className="mt-6">
                <AddToCartButton product={product} />
              </div>

              {/* Beneficios */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {benefits.map((benefit) => (
                  <div
                    key={benefit.title}
                    className={`flex items-start gap-3 p-4 rounded-xl border border-dark-200 ${benefit.bg}`}
                  >
                    <benefit.icon
                      className={`w-5 h-5 shrink-0 mt-0.5 ${benefit.color}`}
                      aria-hidden
                    />
                    <div>
                      <p className="font-bold text-dark-900 text-sm">{benefit.title}</p>
                      <p className="text-dark-500 text-xs mt-0.5 leading-snug">{benefit.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Relacionados */}
      {related.length > 0 && (
        <section className="py-12 md:py-16 bg-white border-t-2 border-dark-90" aria-labelledby="related-heading">
          <div className="container mx-auto px-6">
            <h2 id="related-heading" className="text-2xl md:text-3xl font-black text-dark-900 mb-6">
              También te puede interesar
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {related.map((item, index) => (
                <ProductCard key={item.id} product={item} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
