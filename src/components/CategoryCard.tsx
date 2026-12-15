'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { categories } from '@/lib/products';
import { getCategoryIcon } from '@/lib/icons';

interface CategoryCardProps {
  category: (typeof categories)[number];
  index?: number;
}

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  const Icon = getCategoryIcon(category.id);
  return (
    <Link
      href={`/categoria/${category.id}/`}
      className="group relative block aspect-[4/5] rounded-2xl overflow-hidden bg-wine-900 border-2 border-dark-900 shadow-[6px_6px_0_#241815] hover:shadow-[10px_10px_0_#241815] hover:-translate-y-1 transition-all duration-300 animate-slide-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="absolute inset-0 z-0">
        <Image
          src={category.image}
          alt={category.name}
          fill
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-wine-950/95 via-wine-950/35 to-transparent" />
      </div>

      <div className="relative z-10 h-full flex flex-col justify-end p-5">
        <span className="inline-flex items-center gap-2 self-start bg-gold-400 text-wine-900 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wide mb-3">
          <Icon className="w-4 h-4" aria-hidden />
          {category.tagline}
        </span>
        <h3 className="text-2xl font-black text-white leading-tight">{category.name}</h3>
        <p className="text-cream-300 text-sm mt-1.5 line-clamp-2">{category.description}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-primary-400 font-bold text-sm">
          {category.count} {category.count === 1 ? 'producto' : 'productos'}
          <ArrowRight
            className="w-4 h-4 transition-transform group-hover:translate-x-1"
            aria-hidden
          />
        </span>
      </div>
    </Link>
  );
}

export function CategoriesSection() {
  return (
    <section className="py-14 md:py-20 bg-cream-200" aria-labelledby="categories-heading">
      <div className="container mx-auto px-6">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
          <div>
            <span className="text-primary-600 font-bold text-sm uppercase tracking-widest">
              Nuestro catálogo
            </span>
            <h2 id="categories-heading" className="text-3xl md:text-4xl font-black text-dark-900 mt-1">
              Compra por categoría
            </h2>
          </div>
          <Link
            href="/categorias/"
            className="inline-flex items-center gap-2 font-semibold text-dark-900 hover:text-primary-600 transition-colors"
          >
            Ver todas
            <ArrowRight className="w-4 h-4" aria-hidden />
          </Link>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
