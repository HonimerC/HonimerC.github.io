import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { categories, getProductsByCategory } from '@/lib/products';
import { getCategoryIcon } from '@/lib/icons';
import { ProductCard } from '@/components/ProductCard';
import { CategoryCard } from '@/components/CategoryCard';
import { ArrowRight, MessageCircle } from 'lucide-react';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const category = categories.find((c) => c.id === resolvedParams.slug);

  if (!category) {
    return { title: 'Categoría no encontrada' };
  }

  return {
    title: category.name,
    description: `${category.description} ${category.count} productos en el catálogo. Retiro en tienda en Maturín, Valencia y Maracay.`,
  };
}

export async function generateStaticParams() {
  return categories.map((category) => ({ slug: category.id }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const resolvedParams = await params;
  const category = categories.find((c) => c.id === resolvedParams.slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = getProductsByCategory(category.id);
  const otherCategories = categories.filter((c) => c.id !== category.id);
  const Icon = getCategoryIcon(category.id);

  return (
    <div className="min-h-screen">
      {/* Hero de categoría */}
      <section className="relative bg-wine-900 text-cream-200 pt-28 md:pt-36 pb-12 md:pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={category.image}
            alt=""
            fill
            className="object-cover object-top opacity-25"
            sizes="100vw"
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-r from-wine-950 via-wine-950/85 to-wine-950/40" />
        </div>

        <div className="relative container mx-auto px-6">
          <nav aria-label="Migas de pan" className="text-sm text-cream-300 flex items-center gap-2">
            <Link href="/" className="hover:text-gold-400">
              Inicio
            </Link>
            <span aria-hidden>/</span>
            <Link href="/categorias/" className="hover:text-gold-400">
              Catálogo
            </Link>
            <span aria-hidden>/</span>
            <span className="text-white font-medium">{category.name}</span>
          </nav>

          <span className="mt-6 inline-flex items-center gap-2 bg-gold-400 text-wine-900 font-black text-xs px-3 py-1.5 rounded-full uppercase tracking-wide">
            <Icon className="w-4 h-4" aria-hidden />
            {category.tagline}
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl font-black text-white">{category.name}</h1>
          <p className="mt-3 text-cream-300 max-w-2xl">{category.description}</p>
          <p className="mt-4 text-sm text-gold-400 font-bold">
            {categoryProducts.length} {categoryProducts.length === 1 ? 'producto' : 'productos'}{' '}
            en el catálogo
          </p>
        </div>
      </section>

      {/* Productos */}
      <section className="py-12 md:py-16 bg-cream-200" aria-labelledby="products-heading">
        <div className="container mx-auto px-6">
          <h2 id="products-heading" className="sr-only">
            Productos de {category.name}
          </h2>

          {categoryProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {categoryProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl border-2 border-dark-900">
              <h3 className="text-lg font-bold text-dark-900 mb-2">
                Aún no hay productos en esta categoría
              </h3>
              <p className="text-dark-500 mb-6">
                Escríbenos y te contamos qué tenemos disponible.
              </p>
              <Link href="/categorias/" className="btn-primary inline-flex items-center gap-2">
                Ver otras categorías
                <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
            </div>
          )}

          {/* Otras categorías */}
          <div className="mt-14">
            <h2 className="text-2xl md:text-3xl font-black text-dark-900 mb-6">
              Explora otras categorías
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {otherCategories.map((cat, index) => (
                <CategoryCard key={cat.id} category={cat} index={index} />
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-14 rounded-2xl border-2 border-dark-900 bg-wine-900 text-cream-200 p-8 md:p-10 shadow-[8px_8px_0_#ed821e] text-center">
            <h2 className="text-2xl md:text-3xl font-black text-white">
              ¿Tienes dudas con {category.name}?
            </h2>
            <p className="mt-3 text-cream-300 max-w-xl mx-auto">
              Cuéntanos qué necesitas y un asesor te recomienda la opción exacta. También puedes
              armar tu pedido aquí y enviarlo por WhatsApp a la sede que elijas.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/sedes/" className="btn-primary inline-flex items-center gap-2">
                <MessageCircle className="w-5 h-5" aria-hidden />
                Ver sedes y contactos
              </Link>
              <Link href="/ofertas/" className="btn-outline inline-flex items-center gap-2">
                Ver promociones
                <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
