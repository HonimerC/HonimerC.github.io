'use client';

import Image from 'next/image';
import { ShoppingCart, Heart, Tag, Zap, Package, Truck } from 'lucide-react';
import { Product } from '@/hooks/useCart';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  index?: number;
  variant?: 'default' | 'compact' | 'featured';
}

export function ProductCard({ product, index = 0, variant = 'default' }: ProductCardProps) {
  const { addItem } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    addItem(product);
    setTimeout(() => setIsAdding(false), 300);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  if (variant === 'compact') {
    return (
      <article className="flex gap-4 p-3 bg-white rounded-xl border border-dark-100 hover:border-primary-200 hover:shadow-md transition-all">
        <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-dark-50">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="96px"
          />
        </div>
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <h4 className="font-medium text-dark-900 truncate text-sm">{product.name}</h4>
            <p className="text-primary-600 font-semibold text-sm mt-1">{formatPrice(product.price)}</p>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={isAdding || !product.inStock}
            className="mt-2 btn-primary text-sm py-2 w-full"
          >
            {isAdding ? 'Agregado ✓' : 'Agregar'}
          </button>
        </div>
      </article>
    );
  }

  return (
    <article 
      className={`product-card group animate-slide-up ${variant === 'featured' ? 'lg:col-span-2' : ''}`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-dark-50">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="px-2.5 py-1 bg-red-500 text-white text-xs font-bold rounded">
              -{discount}%
            </span>
          )}
          {product.featured && (
            <span className="px-2.5 py-1 bg-primary-500 text-white text-xs font-bold rounded flex items-center gap-1">
              <Zap className="w-3 h-3" />
              Destacado
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-primary-50 hover:text-primary-500"
          aria-label={isWishlisted ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          <Heart 
            className={`w-5 h-5 transition-colors ${isWishlisted ? 'fill-current text-red-500' : 'text-dark-500'}`}
            fill={isWishlisted ? 'currentColor' : 'none'}
          />
        </button>

        {/* Stock indicator */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
            <span className="px-4 py-2 bg-red-500 text-white font-semibold rounded-lg">
              Agotado
            </span>
          </div>
        )}

        {/* Quick add button on hover */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <button
            onClick={handleAddToCart}
            disabled={isAdding || !product.inStock}
            className="btn-primary px-6 py-2.5 text-sm shadow-lg"
          >
            {isAdding ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Agregando...
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4 mr-2" />
                Agregar al carrito
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-2">
        {/* Brand & Category */}
        <div className="flex items-center gap-2 text-xs text-dark-500">
          {product.brand && (
            <span className="font-medium text-dark-700">{product.brand}</span>
          )}
          {product.brand && <span className="text-dark-300">·</span>}
          <span>{product.category}</span>
        </div>

        {/* Name */}
        <h3 className="font-semibold text-dark-900 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {product.name}
        </h3>

        {/* Price */}
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold text-primary-600">{formatPrice(product.price)}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-dark-400 line-through text-sm">{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-dark-100">
          <span className="inline-flex items-center gap-1 text-xs text-dark-500 bg-dark-50 px-2 py-1 rounded">
            <Truck className="w-3 h-3" />
            Envío gratis +$100
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-dark-500 bg-dark-50 px-2 py-1 rounded">
            <Package className="w-3 h-3" />
            Garantía oficial
          </span>
          {product.inStock && (
            <span className="inline-flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
              <Package className="w-3 h-3" />
              En stock
            </span>
          )}
        </div>

        {/* Full width add button */}
        <button
          onClick={handleAddToCart}
          disabled={isAdding || !product.inStock}
          className="w-full btn-primary py-2.5 mt-2"
        >
          {isAdding ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Agregando...
            </>
          ) : product.inStock ? (
            <>
              <ShoppingCart className="w-4 h-4 mr-2" />
              Agregar al carrito
            </>
          ) : (
            'Producto agotado'
          )}
        </button>
      </div>
    </article>
  );
}

// Need to import useState
import { useState } from 'react';