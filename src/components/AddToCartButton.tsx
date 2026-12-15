'use client';

import { useState } from 'react';
import { ShoppingCart, Check, MessageCircle } from 'lucide-react';
import { Product, useCart } from '@/hooks/useCart';
import { formatPrice } from '@/lib/utils';

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    addItem(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={handleAdd}
        className="w-full flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-bold py-4 px-6 rounded-xl transition-colors active:scale-[0.99]"
      >
        {isAdded ? (
          <>
            <Check className="w-5 h-5" aria-hidden />
            Agregado al carrito
          </>
        ) : (
          <>
            <ShoppingCart className="w-5 h-5" aria-hidden />
            Agregar al carrito · {formatPrice(product.price)}
          </>
        )}
      </button>

      <a
        href="https://www.instagram.com/tonalisimo/"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full flex items-center justify-center gap-2 border-2 border-dark-900 hover:bg-dark-900 hover:text-cream-200 font-bold py-4 px-6 rounded-xl transition-colors"
      >
        <MessageCircle className="w-5 h-5" aria-hidden />
        Consultar por WhatsApp
      </a>
    </div>
  );
}
