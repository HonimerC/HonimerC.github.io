'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  X,
  Plus,
  Minus,
  Trash2,
  MapPin,
  Phone,
  Clock,
  CheckCircle,
  ArrowRight,
  Loader2,
  Shield,
  ShoppingBag,
} from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/lib/utils';

export function CartSidebar() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    getSubtotal,
    branches,
    selectedBranch,
    setSelectedBranch,
    openWhatsApp,
  } = useCart();

  const [isMounted, setIsMounted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const subtotal = getSubtotal();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-wine-950/60 backdrop-blur-sm z-40 animate-fade-in"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Cart Sidebar */}
      <aside
        className="fixed top-0 right-0 h-full w-full max-w-md md:max-w-lg lg:max-w-xl z-50 bg-cream-200 border-l-4 border-dark-900 shadow-2xl flex flex-col cart-sidebar-enter"
        role="dialog"
        aria-label="Carrito de compras"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b-2 border-dark-900 bg-wine-900 text-white sticky top-0 z-10">
          <h2 className="text-lg font-black flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-gold-400" aria-hidden />
            Mi pedido
            {totalItems > 0 && (
              <span className="text-xs font-bold bg-primary-500 px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            )}
          </h2>
          <button
            onClick={closeCart}
            className="p-2 rounded-lg hover:bg-wine-800 transition-colors"
            aria-label="Cerrar carrito"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center px-6">
              <div className="rotate-[-2deg] mb-5 w-36 rounded-xl overflow-hidden border-2 border-dark-900 shadow-[5px_5px_0_#241815]">
                <Image
                  src="/images/tonalito/carrito.jpg"
                  alt="Tonalito, la mascota de Tonalisimo"
                  width={144}
                  height={180}
                  className="w-full h-auto"
                />
              </div>
              <h3 className="text-lg font-bold text-dark-900 mb-2">Tu carrito está vacío</h3>
              <p className="text-dark-500 text-sm mb-6">
                Agrega productos y envía tu pedido al asesor de la sede que elijas.
              </p>
              <button onClick={closeCart} className="btn-primary">
                Explorar catálogo
              </button>
            </div>
          ) : (
            <>
              <ul className="space-y-3" role="list" aria-label="Productos en el carrito">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex gap-3 p-3 bg-white rounded-xl border-2 border-dark-900 shadow-[3px_3px_0_#241815]"
                  >
                    <div className="relative w-20 h-20 shrink-0 rounded-lg overflow-hidden bg-cream-100 border border-dark-200">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <h4 className="font-semibold text-dark-900 text-sm leading-snug line-clamp-2">
                          {item.name}
                        </h4>
                        <p className="text-wine-900 font-black text-sm mt-1">
                          {formatPrice(item.price)}
                        </p>
                        {item.originalPrice && item.originalPrice > item.price && (
                          <p className="text-dark-400 line-through text-xs mt-0.5">
                            {formatPrice(item.originalPrice)}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1 bg-cream-100 rounded-lg border border-dark-300">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="p-1.5 text-dark-600 hover:text-dark-900 disabled:opacity-40"
                            aria-label={`Disminuir cantidad de ${item.name}`}
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-7 text-center font-bold text-dark-900 text-sm">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={!item.inStock}
                            className="p-1.5 text-dark-600 hover:text-dark-900 disabled:opacity-40"
                            aria-label={`Aumentar cantidad de ${item.name}`}
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-dark-400 hover:text-red-600 transition-colors"
                          aria-label={`Eliminar ${item.name} del carrito`}
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Branch Selector */}
              <div className="border-t-2 border-dark-200 pt-4 mt-2">
                <h3 className="font-bold text-dark-900 mb-1 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary-500" aria-hidden />
                  Elige tu sede
                </h3>
                <p className="text-sm text-dark-500 mb-3">
                  El asesor de la sede elegida recibirá tu pedido completo por WhatsApp.
                </p>
                <div className="space-y-2">
                  {branches.map((branch) => (
                    <button
                      key={branch.id}
                      onClick={() => setSelectedBranch(branch)}
                      className={`w-full p-3 rounded-xl border-2 text-left transition-all ${
                        selectedBranch?.id === branch.id
                          ? 'border-primary-500 bg-primary-50 shadow-[3px_3px_0_#ed821e]'
                          : 'border-dark-200 bg-white hover:border-primary-400'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-5 h-5 rounded-full border-2 shrink-0 mt-0.5 flex items-center justify-center ${
                            selectedBranch?.id === branch.id
                              ? 'border-primary-500 bg-primary-500'
                              : 'border-dark-300'
                          }`}
                        >
                          {selectedBranch?.id === branch.id && (
                            <CheckCircle className="w-3 h-3 text-white" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-dark-900">{branch.name}</p>
                          <p className="text-dark-500 text-xs mt-0.5 leading-snug">
                            {branch.address}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-xs text-dark-400">
                            <span className="flex items-center gap-1">
                              <Phone className="w-3 h-3" aria-hidden />
                              {branch.phone}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" aria-hidden />
                              Lun a Sáb
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {selectedBranch && (
                  <div className="mt-4 p-3 bg-gold-100 rounded-xl border-2 border-gold-500 animate-fade-in">
                    <div className="flex items-center gap-2 text-wine-900 text-sm mb-1">
                      <CheckCircle className="w-4 h-4 text-primary-600" aria-hidden />
                      <span className="font-bold">Sede seleccionada: {selectedBranch.name}</span>
                    </div>
                    <p className="text-dark-600 text-sm">
                      Tu asesor en {selectedBranch.name} recibirá el detalle completo de tu pedido.
                    </p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Cart Footer */}
        {items.length > 0 && (
          <div className="border-t-2 border-dark-900 p-4 bg-cream-100 sticky bottom-0">
            <div className="space-y-2 mb-4 text-sm">
              <div className="flex justify-between text-dark-600">
                <span>Productos ({totalItems})</span>
                <span className="font-semibold text-dark-900">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-dark-600">
                <span>Retiro en tienda</span>
                <span className="font-semibold text-primary-600">Coordinado con tu asesor</span>
              </div>
              <div className="flex justify-between text-lg font-black text-dark-900 border-t border-dark-200 pt-2">
                <span>Total estimado</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
            </div>

            {!selectedBranch ? (
              <button className="w-full btn-secondary py-4" disabled>
                Selecciona una sede para continuar
              </button>
            ) : (
              <button
                onClick={() => {
                  setIsSending(true);
                  openWhatsApp();
                  setTimeout(() => setIsSending(false), 1000);
                }}
                disabled={isSending}
                className="w-full btn-primary py-4 flex items-center justify-center gap-2"
              >
                {isSending ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" aria-hidden />
                    Abriendo WhatsApp…
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                      <path d="M17 6c0-2.76-2.24-5-5-5s-5 2.24-5 5c0 1.66.67 3.2 1.77 4.32L2 22l5.67-1.51c1.47.63 3.1.76 4.33.23C10.67 21.32 12 19.79 12 17c0-2.76 2.24-5 5-5zm-1.75 2.11c-.69.53-1.17 1.36-1.29 2.27-.14 1.06.34 2.08 1.04 2.86.4.47.96.79 1.59.85.41.04.78-.12 1.09-.41.24-.23.53-.51.85-.85.84-.76 1.38-1.78 1.19-2.86-.12-.66-.59-1.14-1.24-1.42-.65-.28-1.37-.21-1.92.11z" />
                    </svg>
                    Enviar pedido a {selectedBranch.name}
                    <ArrowRight className="w-5 h-5" aria-hidden />
                  </>
                )}
              </button>
            )}

            <div className="mt-3 flex items-center justify-center gap-2 text-xs text-dark-500">
              <Shield className="w-4 h-4" aria-hidden />
              <span>Pago en tienda · Garantía oficial · Asesoría personalizada</span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
