'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Check, Zap } from 'lucide-react';
import { Product, useCart } from '@/hooks/useCart';
import { formatPrice } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  index?: number;
  variant?: 'default' | 'compact' | 'featured';
}

export function ProductCard({ product, index = 0, variant = 'default' }: ProductCardProps) {
  const { addItem } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    setIsAdding(true);
    setTimeout(() => setIsAdding(false), 1200);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const isCompact = variant === 'compact';

  return (
    <Link
      href={`/producto/${product.id}/`}
      className="group relative flex flex-col h-full bg-white rounded-2xl border-2 border-dark-900 overflow-hidden shadow-[4px_4px_0_#241815] hover:shadow-[8px_8px_0_#241815] hover:-translate-y-1 transition-all duration-300 animate-slide-up"
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
    >
      {/* Imagen */}
      <div
        className={`relative w-full overflow-hidden bg-cream-100 ${isCompact ? 'aspect-square' : 'aspect-[4/5]'}`}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />

        <div className="absolute top-3 left-3 flex flex-col gap-2 items-start">
          {discount > 0 && (
            <span className="bg-primary-500 text-white text-xs font-black px-2.5 py-1 rounded-md border-2 border-dark-900">
              -{discount}%
            </span>
          )}
          {product.featured && (
            <span className="flex items-center gap-1 bg-gold-400 text-wine-900 text-[11px] font-black px-2.5 py-1 rounded-md border-2 border-dark-900 uppercase">
              <Zap className="w-3 h-3" aria-hidden />
              Destacado
            </span>
          )}
        </div>
      </div>

      {/* Contenido */}
      <div className="flex flex-col flex-1 p-4">
        <div className="flex items-center gap-2 mb-2">
          {product.brand && (
            <span className="text-[11px] font-black uppercase tracking-wide text-wine-900 bg-cream-200 border border-dark-200 px-2 py-0.5 rounded">
              {product.brand}
            </span>
          )}
          <span className="text-[11px] font-medium text-dark-500 uppercase">{product.category}</span>
        </div>

        <h3 className="font-bold text-dark-900 leading-snug text-sm md:text-base line-clamp-2 group-hover:text-primary-600 transition-colors">
          {product.name}
        </h3>

        <div className="mt-auto pt-3 flex items-end justify-between gap-2">
          <div>
            {product.originalPrice && (
              <span className="block text-xs text-dark-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <span className="block text-lg font-black text-wine-900">
              {formatPrice(product.price)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            aria-label={`Agregar ${product.name} al carrito`}
            className={`shrink-0 w-11 h-11 rounded-xl flex items-center justify-center border-2 border-dark-900 transition-all ${
              isAdding
                ? 'bg-green-500 text-white border-green-600'
                : 'bg-primary-500 text-white hover:bg-primary-600 active:scale-95'
            }`}
          >
            {isAdding ? (
              <Check className="w-5 h-5" aria-hidden />
            ) : (
              <ShoppingCart className="w-5 h-5" aria-hidden />
            )}
          </button>
        </div>
      </div>
    </Link>
  );
}
