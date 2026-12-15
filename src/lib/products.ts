import { Product } from '@/hooks/useCart';
import { slugify } from '@/lib/utils';

// ---------------------------------------------------------------------------
// CATÁLOGO REAL TONALISIMO
// Todos los productos y las imágenes provienen de los posts oficiales de
// Instagram de Tonalisimo (@tonalisimo). No se inventó ningún producto.
//
// ⚠️ PRECIOS DE EJEMPLO: los posts no incluyen precios. Reemplaza los valores
//    de `price` / `originalPrice` por los precios reales antes de publicar.
// ---------------------------------------------------------------------------

const img = (file: string) => `/images/products/${file}`;

export const products: Product[] = [
  // ---------------------------------------------------------------------------
  // PROTECCIÓN ELÉCTRICA
  // ---------------------------------------------------------------------------
  {
    id: 'prot-te-2',
    name: 'Protector de Voltaje TE-2 TONAL',
    price: 12.99,
    originalPrice: 16.99,
    image: img('tonalisimo_870115978_122096803629533150_5474645813600905210_n.jpg'),
    category: 'Protección',
    brand: 'TONAL',
    description:
      'Suprime los picos de voltaje para que no perjudiquen los componentes internos de tus equipos. Enchufe doble con protección para equipos electrónicos.',
    inStock: true,
    featured: true,
  },
  {
    id: 'prot-tn-2',
    name: 'Protector de Voltaje TN-2 TONAL',
    price: 11.99,
    originalPrice: 14.99,
    image: img('tonalisimo_913264413_122109998667533150_2743469272525677624_n.jpg'),
    category: 'Protección',
    brand: 'TONAL',
    description:
      'Protector de voltaje TN-2 de TONAL: la defensa básica y más económica para tus equipos. Ideal para complementar tu combo de protección.',
    inStock: true,
    featured: false,
  },
  {
    id: 'prot-ta-2',
    name: 'Protector de Voltaje TA-2 TONAL',
    price: 13.99,
    originalPrice: 17.99,
    image: img('tonalisimo_929465506_122114243547533150_7408152930259487487_n.jpg'),
    category: 'Protección',
    brand: 'TONAL',
    description:
      'Protector de voltaje TA-2 TONAL. Ideal para neveras, aires acondicionados 220V, lavadoras, TV’s, consolas y más.',
    inStock: true,
    featured: false,
  },
  {
    id: 'reg-rtl-1000',
    name: 'Regulador de Voltaje RTL-1000 TONAL 500VA',
    price: 34.99,
    originalPrice: 42.99,
    image: img('tonalisimo_916364219_122111956413533150_8269845750055880943_n.jpg'),
    category: 'Protección',
    brand: 'TONAL',
    description:
      'Regulador de voltaje RTL-1000 de TONAL: 500VA, 8 tomas, supresor de picos y 2 años de garantía. Seguridad para tu computadora.',
    inStock: true,
    featured: true,
  },
  {
    id: 'reg-rtl-3000',
    name: 'Regulador de Voltaje RTL-3000 TONAL',
    price: 59.99,
    originalPrice: 69.99,
    image: img('tonalisimo_938566974_122118433689533150_7718281736975887430_n.jpg'),
    category: 'Protección',
    brand: 'TONAL',
    description:
      'Va un paso más allá: si el voltaje sube o baja, sus tomas AVR estabilizan y lo entregan a niveles aceptables de 120Vac.',
    inStock: true,
    featured: true,
  },
  {
    id: 'reg-ru-avr604',
    name: 'Regulador de Voltaje RU-AVR604 CDP',
    price: 44.99,
    originalPrice: 52.99,
    image: img('tonalisimo_938189188_122116675173533150_8190876378773374441_n.jpg'),
    category: 'Protección',
    brand: 'CDP',
    description:
      'Regulador de voltaje RU-AVR604 de CDP, ideal para computadoras de escritorio, monitores, cargadores y más.',
    inStock: true,
    featured: false,
  },
  {
    id: 'ups-li-504',
    name: 'UPS Interactivo LI-504 CDP',
    price: 69.99,
    originalPrice: 79.99,
    image: img('tonalisimo_936713014_122116675095533150_469592696614559834_n.jpg'),
    category: 'Protección',
    brand: 'CDP',
    description:
      'UPS interactivo LI-504 CDP: ideal para computadoras, routers y más. Protege tus equipos cuando se va la luz.',
    inStock: true,
    featured: true,
  },
  {
    id: 'ups-li-904',
    name: 'UPS Interactivo LI-904 CDP',
    price: 99.99,
    originalPrice: 119.99,
    image: img('tonalisimo_929802034_122118433701533150_8967474332604735705_n.jpg'),
    category: 'Protección',
    brand: 'CDP',
    description:
      'UPS interactivo LI-904 CDP: te da minutos de energía de respaldo cuando se va la luz, el tiempo justo para guardar tu trabajo o cerrar una venta sin perder nada.',
    inStock: true,
    featured: false,
  },

  // ---------------------------------------------------------------------------
  // GAMING
  // ---------------------------------------------------------------------------
  {
    id: 'ps5-slim-digital',
    name: 'PlayStation 5 Slim Digital Edition 825GB',
    price: 449.99,
    originalPrice: 499.99,
    image: img('tonalisimo_941891217_122117592351533150_3836992955986815130_n.jpg'),
    category: 'Gaming',
    brand: 'Sony',
    description:
      'PlayStation 5 Slim edición Digital de 825GB. Encuéntranos en nuestra sede de Maturín.',
    inStock: true,
    featured: true,
  },
  {
    id: 'ps5-slim-standard',
    name: 'PlayStation 5 Slim Standard 1TB',
    price: 549.99,
    originalPrice: 599.99,
    image: img('tonalisimo_957234028_122117592357533150_8255686097307711526_n.jpg'),
    category: 'Gaming',
    brand: 'Sony',
    description:
      'PlayStation 5 Slim estándar con lector de disco y 1TB de almacenamiento. Encuéntranos en nuestra sede de Maturín.',
    inStock: true,
    featured: true,
  },
  {
    id: 'nintendo-switch-2',
    name: 'Nintendo Switch 2 256GB',
    price: 459.99,
    originalPrice: 499.99,
    image: img('tonalisimo_944247293_122117592345533150_7965505593545289939_n.jpg'),
    category: 'Gaming',
    brand: 'Nintendo',
    description:
      'Nintendo Switch 2 con 256GB de almacenamiento. Encuéntranos en nuestra sede de Maturín.',
    inStock: true,
    featured: true,
  },

  // ---------------------------------------------------------------------------
  // AUDIO / CORNETAS
  // ---------------------------------------------------------------------------
  {
    id: 'corneta-sp-880rbt',
    name: 'Corneta SP-880RBT',
    price: 79.99,
    originalPrice: 99.99,
    image: img('tonalisimo_913216473_122110803339533150_8727922067126837174_n.jpg'),
    category: 'Audio',
    brand: 'ARX',
    description:
      'Energía, luces y bajos potentes para encender cualquier evento. Corneta Bluetooth con luces LED. También disponible en la versión SP-2080RBT.',
    inStock: true,
    featured: true,
  },
  {
    id: 'corneta-bzx-5000',
    name: 'Corneta BZX-5000',
    price: 89.99,
    originalPrice: 109.99,
    image: img('tonalisimo_915147266_122110803135533150_2822784778361230902_n.jpg'),
    category: 'Audio',
    brand: 'ARX',
    description:
      'Lleva el mejor ambiente en tu bolsito y dale play donde sea. Corneta portátil Bluetooth con luces LED y 20% de descuento.',
    inStock: true,
    featured: true,
  },
  {
    id: 'corneta-arq-sp-1068bk',
    name: 'Corneta ARQ-SP-1068BK',
    price: 59.99,
    originalPrice: 74.99,
    image: img('tonalisimo_912822400_122110802949533150_7332616510381662445_n.jpg'),
    category: 'Audio',
    brand: 'ARX',
    description:
      'Diseño compacto y sonido nítido para tu setup. Cornetas con luces LED y 20% de descuento.',
    inStock: true,
    featured: false,
  },
  {
    id: 'corneta-slk-10',
    name: 'Corneta Portátil SLK-10',
    price: 24.99,
    originalPrice: 32.99,
    image: img('tonalisimo_913242751_122110803045533150_6647013206102526127_n.jpg'),
    category: 'Audio',
    brand: 'ARX',
    description:
      'Compacta, ligera y lista para acompañarte a todos lados. Disponible en black, pink y camo, con 20% de descuento.',
    inStock: true,
    featured: false,
  },
  {
    id: 'corneta-sp-80rbt',
    name: 'Corneta SP-80RBT',
    price: 49.99,
    originalPrice: 64.99,
    image: img('tonalisimo_913994859_122110000551533150_1382063500527923389_n.jpg'),
    category: 'Audio',
    brand: 'ARX',
    description:
      '20% OFF en todos los modelos de cornetas. La SP-80RBT es tu opción con buenos bajos y luces LED.',
    inStock: true,
    featured: false,
  },
];

export const categories = [
  {
    id: 'proteccion',
    name: 'Protección',
    image: '/images/categories/proteccion.jpg',
    tagline: 'Protección eléctrica',
    description:
      'Protectores de voltaje, reguladores y UPS para tu computadora, nevera, aire acondicionado, TV y consolas.',
  },
  {
    id: 'gaming',
    name: 'Gaming',
    image: '/images/categories/gaming.jpg',
    tagline: 'Consolas y videojuegos',
    description:
      'PlayStation 5 Slim, Nintendo Switch 2 y todo lo que necesitas para jugar.',
  },
  {
    id: 'audio',
    name: 'Audio',
    image: '/images/categories/audio.jpg',
    tagline: 'Cornetas y parlantes',
    description:
      'Cornetas Bluetooth con luces LED: para tu setup, tu evento o llevártelas a donde vayas.',
  },
].map((c) => ({
  ...c,
  count: products.filter((p) => p.category.toLowerCase() === c.id).length,
}));

// Marcas reales presentes en los posts de Instagram, agrupadas por rubro.
export const brands = [
  // Protección eléctrica
  { name: 'TONAL', description: 'Protectores y reguladores de voltaje', group: 'proteccion' },
  { name: 'CDP', description: 'Chicago Digital Power: UPS y reguladores', group: 'proteccion' },
  { name: 'APC', description: 'Soluciones de respaldo de energía', group: 'proteccion' },
  { name: 'Powertek', description: 'Protección eléctrica', group: 'proteccion' },
  { name: 'PQ Global', description: 'Protección eléctrica', group: 'proteccion' },
  // Gaming / consolas
  { name: 'Sony', description: 'PlayStation 5 Slim: edición Digital y estándar', group: 'gaming' },
  { name: 'Nintendo', description: 'Nintendo Switch 2', group: 'gaming' },
  // Audio
  { name: 'ARX', description: 'Cornetas Bluetooth con luces LED', group: 'audio' },
];

export const getProductsByCategory = (category: string) => {
  const slug = slugify(category);
  return products.filter((p) => slugify(p.category) === slug);
};

export const getFeaturedProducts = () => {
  return products.filter((p) => p.featured && p.inStock);
};

export const getProductById = (id: string) => {
  return products.find((p) => p.id === id);
};

export const searchProducts = (query: string) => {
  const lowerQuery = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.brand?.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery) ||
      p.description?.toLowerCase().includes(lowerQuery)
  );
};
