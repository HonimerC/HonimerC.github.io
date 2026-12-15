'use client';

import Image from 'next/image';
import Link from 'next/link';
import { categories } from '@/lib/products';

interface CategoryCardProps {
  category: typeof categories[0];
  index?: number;
}

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  return (
    <Link
      href={`/categoria/${category.id}`}
      className="group relative block aspect-[4/3] rounded-2xl overflow-hidden bg-dark-100 animate-slide-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={category.image}
          alt={category.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 absolute inset-0 flex flex-col items-start justify-end p-6">
        <span className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-3">
          <span className="text-2xl">{category.icon}</span>
        </span>
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">{category.name}</h3>
        <p className="text-white/80 text-sm font-medium">{category.count} productos</p>
      </div>

      {/* Arrow indicator */}
      <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-primary-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </Link>
  );
}

export function CategoriesSection() {
  return (
    <section className="py-16 md:py-24 bg-white" aria-labelledby="categories-heading">
      <div className="container mx-auto px-6">
        <header className="text-center mb-12">
          <h2 id="categories-heading" className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">
            Explora por Categoría
          </h2>
          <p className="text-lg text-dark-500 max-w-2xl mx-auto">
            Encuentra exactamente lo que necesitas en nuestras 8 categorías principales
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-4">
          {categories.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/categorias"
            className="inline-flex items-center gap-2 btn-outline"
          >
            Ver todas las categorías
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}