'use client';

import { useEffect, useState } from 'react';
import { X, Plus, Minus, Trash2, MapPin, Phone, Clock, CheckCircle, ArrowRight, Loader2, Shield } from 'lucide-react';
import { useCart } from '@/hooks/useCart';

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
    clearCart 
  } = useCart();
  
  const [isMounted, setIsMounted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const subtotal = getSubtotal();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-VE', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(price);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-40 animate-fade-in"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Cart Sidebar */}
      <aside 
        className="fixed top-0 right-0 h-full w-full max-w-md md:max-w-lg lg:max-w-xl z-50 bg-white shadow-2xl flex flex-col cart-sidebar-enter"
        role="dialog"
        aria-label="Carrito de compras"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-dark-100 sticky top-0 bg-white z-10">
          <h2 className="text-xl font-bold text-dark-900">Mi Carrito</h2>
          <button
            onClick={closeCart}
            className="p-2 rounded-lg hover:bg-dark-100 transition-colors text-dark-500 hover:text-dark-900"
            aria-label="Cerrar carrito"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center">
              <svg className="w-16 h-16 text-dark-200 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <h3 className="text-lg font-medium text-dark-700 mb-2">Tu carrito está vacío</h3>
              <p className="text-dark-500 text-sm mb-6">Agrega productos increíbles a tu carrito</p>
              <button
                onClick={closeCart}
                className="btn-primary"
              >
                Seguir comprando
              </button>
            </div>
          ) : (
            <>
              <ul className="space-y-3" role="list" aria-label="Productos en el carrito">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-3 p-3 bg-dark-50 rounded-xl border border-dark-100">
                    <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-white">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      {!item.inStock && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <span className="text-white text-xs font-medium px-2 py-1 bg-red-500 rounded">Agotado</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <h4 className="font-medium text-dark-900 truncate">{item.name}</h4>
                        <p className="text-primary-600 font-semibold text-sm mt-1">
                          {formatPrice(item.price)}
                        </p>
                        {item.originalPrice && item.originalPrice > item.price && (
                          <p className="text-dark-400 line-through text-xs mt-0.5">
                            {formatPrice(item.originalPrice)}
                          </p>
                        )}
                        <p className="text-dark-500 text-xs mt-1">{item.category}</p>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2 bg-white rounded-lg border border-dark-200">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="p-2 text-dark-500 hover:text-dark-900 disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label={`Disminuir cantidad de ${item.name}`}
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center font-medium text-dark-900">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={!item.inStock}
                            className="p-2 text-dark-500 hover:text-dark-900 disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label={`Aumentar cantidad de ${item.name}`}
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-dark-400 hover:text-red-500 transition-colors"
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
              <div className="border-t border-dark-100 pt-4 mt-2">
                <h3 className="font-semibold text-dark-900 mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary-500" />
                  Selecciona tu sede para WhatsApp
                </h3>
                <p className="text-sm text-dark-500 mb-3">
                  El asesor de la sede seleccionada recibirá tu pedido completo por WhatsApp
                </p>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {branches.map((branch) => (
                    <button
                      key={branch.id}
                      onClick={() => setSelectedBranch(branch)}
                      className={`w-full p-3 rounded-lg border-2 text-left transition-all ${
                        selectedBranch?.id === branch.id
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-dark-200 hover:border-primary-300'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center ${
                          selectedBranch?.id === branch.id
                            ? 'border-primary-500 bg-primary-500'
                            : 'border-dark-300'
                        }`}>
                          {selectedBranch?.id === branch.id && (
                            <CheckCircle className="w-3 h-3 text-white" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-dark-900">{branch.name}</p>
                          <p className="text-dark-500 text-sm mt-0.5">{branch.address}</p>
                          <div className="flex items-center gap-2 mt-1 text-xs text-dark-400">
                            <Phone className="w-3 h-3" />
                            <span>{branch.phone}</span>
                            <Clock className="w-3 h-3" />
                            <span>{branch.hours}</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
                
                {selectedBranch && (
                  <div className="mt-4 p-3 bg-primary-50 rounded-lg border border-primary-200 animate-fade-in">
                    <div className="flex items-center gap-2 text-primary-700 text-sm mb-2">
                      <CheckCircle className="w-4 h-4" />
                      <span className="font-medium">Sede seleccionada: {selectedBranch.name}</span>
                    </div>
                    <p className="text-primary-600 text-sm">
                      Tu asesor en {selectedBranch.name} recibirá el detalle completo de tu pedido
                    </p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Cart Footer */}
        {items.length > 0 && (
          <div className="border-t border-dark-100 p-4 bg-white sticky bottom-0">
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-dark-600">
                <span>Subtotal ({totalItems} items)</span>
                <span className="font-medium text-dark-900">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-dark-600">
                <span>Envío</span>
                <span className="font-medium text-primary-600">
                  {subtotal >= 100 ? 'Gratis' : 'Calcular en sede'}
                </span>
              </div>
              <div className="flex justify-between text-lg font-bold text-dark-900 border-t border-dark-100 pt-3">
                <span>Total estimado</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
            </div>

            {!selectedBranch ? (
              <button
                className="w-full btn-secondary py-4"
                disabled
              >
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
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Abriendo WhatsApp...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17 6c0-2.76-2.24-5-5-5s-5 2.24-5 5c0 1.66.67 3.2 1.77 4.32L2 22l5.67-1.51c1.47.63 3.1.76 4.33.23C10.67 21.32 12 19.79 12 17c0-2.76 2.24-5 5-5zm-1.75 2.11c-.69.53-1.17 1.36-1.29 2.27-.14 1.06.34 2.08 1.04 2.86.4.47.96.79 1.59.85.41.04.78-.12 1.09-.41.24-.23.53-.51.85-.85.84-.76 1.38-1.78 1.19-2.86-.12-.66-.59-1.14-1.24-1.42-.65-.28-1.37-.21-1.92.11z"/>
                    </svg>
                    Enviar pedido a {selectedBranch.name}
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            )}

            <div className="mt-3 flex items-center justify-center gap-2 text-xs text-dark-500">
              <Shield className="w-4 h-4" />
              <span>Pago en tienda | Garantía oficial | Asesoría personalizada</span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}