'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, X, ChevronDown, ChevronUp } from 'lucide-react';
import { useCart } from '@/hooks/useCart';

// ⚠️ PLACEHOLDER: en los posts de Tonalisimo no aparece un número de WhatsApp.
//    Reemplázalo por el número real del asesor antes de publicar.
const WHATSAPP_NUMBER = '584140000000';
const DEFAULT_MESSAGE =
  '¡Hola! Vengo desde la web de Tonalisimo y quiero más información sobre sus productos.';

export function WhatsAppFloat() {
  const { items, getSubtotal } = useCart();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY < 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openWhatsApp = (customMessage?: string) => {
    const message = customMessage || (items.length > 0 
      ? `¡Hola! 👋 Vengo desde la web de *Tonalisimo* y quiero consultar disponibilidad para:\n\n${items.map((item, i) => `${i+1}. ${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`).join('\n')}\n\n💰 *Subtotal: $${getSubtotal().toFixed(2)}*\n\n¿Me pueden confirmar stock y precios?`
      : DEFAULT_MESSAGE
    );
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
    setIsExpanded(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Expanded Options */}
      {isExpanded && (
        <div className="absolute bottom-16 right-0 w-72 bg-white rounded-xl shadow-xl border border-dark-100 p-4 animate-slide-up mb-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-dark-900">Contactar por WhatsApp</h3>
            <button
              onClick={() => setIsExpanded(false)}
              className="p-1 rounded-lg hover:bg-dark-100 text-dark-500"
              aria-label="Cerrar opciones"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-2">
            <button
              onClick={() => openWhatsApp()}
              className="w-full flex items-center gap-3 p-3 rounded-lg bg-green-50 text-green-700 hover:bg-green-100 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="font-medium">Consulta General</span>
            </button>

            {items.length > 0 && (
              <button
                onClick={() => openWhatsApp()}
                className="w-full flex items-center gap-3 p-3 rounded-lg bg-primary-50 text-primary-700 hover:bg-primary-100 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17 6c0-2.76-2.24-5-5-5s-5 2.24-5 5c0 1.66.67 3.2 1.77 4.32L2 22l5.67-1.51c1.47.63 3.1.76 4.33.23C10.67 21.32 12 19.79 12 17c0-2.76 2.24-5 5-5zm-1.75 2.11c-.69.53-1.17 1.36-1.29 2.27-.14 1.06.34 2.08 1.04 2.86.4.47.96.79 1.59.85.41.04.78-.12 1.09-.41.24-.23.53-.51.85-.85.84-.76 1.38-1.78 1.19-2.86-.12-.66-.59-1.14-1.24-1.42-.65-.28-1.37-.21-1.92.11z"/>
                </svg>
                <span className="font-medium">Enviar mi carrito ({totalItems} items)</span>
              </button>
            )}

            <button
              onClick={() => openWhatsApp('¡Hola! Quiero saber sobre garantías y soporte técnico de sus productos.')}
              className="w-full flex items-center gap-3 p-3 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span className="font-medium">Garantías y Soporte</span>
            </button>

            <button
              onClick={() =>
                openWhatsApp(
                  '¡Hola! Quiero información sobre sus sedes, horarios y formas de pago.'
                )
              }
              className="w-full flex items-center gap-3 p-3 rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 2 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 12a7.975 7.975 0 01-2.343 6.657z" />
              </svg>
              <span className="font-medium">Sedes y formas de pago</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`relative w-14 h-14 rounded-full bg-green-500 flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 ${isExpanded ? 'rotate-45 bg-green-600' : ''}`}
        aria-label={isExpanded ? 'Cerrar opciones de WhatsApp' : 'Abrir WhatsApp'}
        aria-expanded={isExpanded}
      >
        <MessageCircle className="w-7 h-7 text-white" />
        
        {/* Badge */}
        {(totalItems > 0 || isExpanded) && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-bounce">
            {totalItems > 0 ? totalItems : ''}
          </span>
        )}

        {/* Pulse Animation */}
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75" aria-hidden="true" />
      </button>

      {/* Tooltip */}
      <div className="absolute bottom-16 right-0 mb-2 whitespace-nowrap">
        <div className="bg-dark-900 text-white text-sm px-3 py-2 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in">
          <MessageCircle className="w-4 h-4 text-green-400" />
          <span>WhatsApp - Asesoría Personalizada</span>
          {isExpanded && <ChevronUp className="w-4 h-4" />}
          {!isExpanded && <ChevronDown className="w-4 h-4" />}
        </div>
      </div>
    </div>
  );
}