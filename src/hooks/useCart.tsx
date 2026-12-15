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

const BRANCHES: Branch[] = [
  {
    id: 'maturin',
    name: 'Maturín - Centro Comercial',
    address: 'CC. Centro Mayor, Local 15, Av. Bolívar, Maturín',
    phone: '+58 414-1234567',
    whatsapp: '584141234567',
    hours: 'Lun - Sáb: 9:00 AM - 7:00 PM | Dom: 10:00 AM - 5:00 PM',
    mapUrl: 'https://maps.app.goo.gl/maturin-tonalisimo',
  },
  {
    id: 'caracas-sambil',
    name: 'Caracas - Sambil',
    address: 'CC. Sambil, Nivel Autopista, Local A-45, Caracas',
    phone: '+58 414-2345678',
    whatsapp: '584142345678',
    hours: 'Lun - Dom: 10:00 AM - 8:00 PM',
    mapUrl: 'https://maps.app.goo.gl/caracas-sambil-tonalisimo',
  },
  {
    id: 'caracas-ccct',
    name: 'Caracas - CCCT',
    address: 'CC. CT, Nivel Terraza, Local T-12, Caracas',
    phone: '+58 414-3456789',
    whatsapp: '584143456789',
    hours: 'Lun - Sáb: 10:00 AM - 7:00 PM | Dom: Cerrado',
    mapUrl: 'https://maps.app.goo.gl/caracas-ccct-tonalisimo',
  },
  {
    id: 'lecheria',
    name: 'Lechería - CC. Plaza Mayor',
    address: 'CC. Plaza Mayor, Local 23, Av. Principal, Lechería',
    phone: '+58 414-4567890',
    whatsapp: '584144567890',
    hours: 'Lun - Dom: 10:00 AM - 8:00 PM',
    mapUrl: 'https://maps.app.goo.gl/lecheria-tonalisimo',
  },
  {
    id: 'valencia',
    name: 'Valencia - CC. Metrópolis',
    address: 'CC. Metrópolis, Nivel 1, Local 108, Valencia',
    phone: '+58 414-5678901',
    whatsapp: '584145678901',
    hours: 'Lun - Sáb: 10:00 AM - 7:00 PM | Dom: 11:00 AM - 5:00 PM',
    mapUrl: 'https://maps.app.goo.gl/valencia-tonalisimo',
  },
  {
    id: 'maracay',
    name: 'Maracay - CC. Hyperjumbo',
    address: 'CC. Hyperjumbo, Local 56, Av. Las Delicias, Maracay',
    phone: '+58 414-6789012',
    whatsapp: '584146789012',
    hours: 'Lun - Dom: 9:00 AM - 7:00 PM',
    mapUrl: 'https://maps.app.goo.gl/maracay-tonalisimo',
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