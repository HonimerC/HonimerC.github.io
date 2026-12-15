'use client';

import { createContext, useContext, useState, useCallback, useMemo, ReactNode } from 'react';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  brand?: string;
  description?: string;
  inStock: boolean;
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  whatsapp: string;
  hours: string;
  mapUrl?: string;
}

export interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
  branches: Branch[];
  selectedBranch: Branch | null;
  setSelectedBranch: (branch: Branch | null) => void;
  generateWhatsAppMessage: () => string;
  openWhatsApp: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// ---------------------------------------------------------------------------
// SEDES REALES TONALISIMO (según los posts oficiales de Instagram)
//
// ⚠️ IMPORTANTE: en los posts no aparecen números de teléfono ni de WhatsApp.
//    Los valores de `phone` y `whatsapp` son PLACEHOLDERS — reemplázalos por
//    los números reales de cada asesor antes de publicar.
// ---------------------------------------------------------------------------

const SCHEDULE = 'Lun a Sáb: 8:30 AM - 12:00 PM | 1:00 PM - 5:30 PM';

const BRANCHES: Branch[] = [
  {
    id: 'maturin',
    name: 'Maturín',
    address: 'Edif. Centro Empresarial Karelvi’s, PB, Local Nro. 2, Maturín, Estado Monagas',
    phone: '+58 414-0000000',
    whatsapp: '584140000000',
    hours: SCHEDULE,
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Centro%20Empresarial%20Karelvis%20Maturin',
  },
  {
    id: 'valencia',
    name: 'Valencia',
    address:
      'C.C. Patio Trigal, entre calles Apolo y Neptuno y avenidas Pacífico y Mañongo, Nro. 91, No. Cívico 157-70, Parroquia San José, Municipio Valencia, Estado Carabobo',
    phone: '+58 414-0000001',
    whatsapp: '58414000001',
    hours: SCHEDULE,
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=C.C.%20Patio%20Trigal%20Valencia',
  },
  {
    id: 'maracay',
    name: 'Maracay',
    address:
      'C.C. Galería Plaza, Local N1-7, Av. Bolívar entre calles Sánchez Carrero y Libertad, Maracay, Estado Aragua',
    phone: '+58 414-0000002',
    whatsapp: '58414000002',
    hours: SCHEDULE,
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=C.C.%20Galeria%20Plaza%20Maracay',
  },
];

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen(prev => !prev), []);

  const addItem = useCallback((product: Product) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems(prevItems => prevItems.filter(item => item.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  }, [removeItem]);

  const clearCart = useCallback(() => {
    setItems([]);
    setSelectedBranch(null);
  }, []);

  const getTotalItems = useCallback(() => {
    return items.reduce((total, item) => total + item.quantity, 0);
  }, [items]);

  const getSubtotal = useCallback(() => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [items]);

  const generateWhatsAppMessage = useCallback(() => {
    if (items.length === 0) return '';
    
    const branchInfo = selectedBranch 
      ? `\n📍 *Sede seleccionada:* ${selectedBranch.name}\n📞 *Contacto:* ${selectedBranch.phone}`
      : '\n📍 *Sede:* Por confirmar';
    
    const itemsList = items.map((item, index) => 
      `${index + 1}. ${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`
    ).join('\n');
    
    const subtotal = getSubtotal();
    
    return `¡Hola! 👋 Vengo desde la web de *Tonalisimo* y quiero consultar disponibilidad y precios para los siguientes productos:

${itemsList}

💰 *Subtotal: $${subtotal.toFixed(2)}*${branchInfo}

¿Me pueden confirmar si tienen stock y coordinar el retiro/entrega?

¡Gracias!`;
  }, [items, selectedBranch, getSubtotal]);

  const openWhatsApp = useCallback(() => {
    if (items.length === 0) return;
    
    const message = generateWhatsAppMessage();
    const phoneNumber = selectedBranch?.whatsapp || BRANCHES[0].whatsapp;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  }, [items, selectedBranch, generateWhatsAppMessage]);

  const value = useMemo(() => ({
    items,
    isOpen,
    openCart,
    closeCart,
    toggleCart,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getTotalItems,
    getSubtotal,
    branches: BRANCHES,
    selectedBranch,
    setSelectedBranch,
    generateWhatsAppMessage,
    openWhatsApp,
  }), [
    items,
    isOpen,
    openCart,
    closeCart,
    toggleCart,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getTotalItems,
    getSubtotal,
    selectedBranch,
    generateWhatsAppMessage,
    openWhatsApp,
  ]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}