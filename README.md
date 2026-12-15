# Tonalisimo - E-commerce de Tecnología

Sitio web de comercio electrónico para **Tonalisimo**, tienda de tecnología en Venezuela con 6 sedes físicas.

## 🚀 Características Principales

- **Catálogo completo** de productos tecnológicos (Celulares, Laptops, Gaming, Audio, TV, Accesorios, Computación, Protección)
- **Carrito de compras inteligente** con derivación a WhatsApp por sede
- **6 sedes en Venezuela**: Maturín, Caracas (Sambil, CCCT), Lechería, Valencia, Maracay
- **Sin pagos automatizados** - Asesoría personalizada por WhatsApp
- **Diseño responsive** mobile-first con Tailwind CSS
- **SEO optimizado** con metadatos completos
- **PWA ready** con manifest.json

## 🛠 Stack Tecnológico

- **Next.js 14** (App Router, Server Components)
- **React 18** con TypeScript
- **Tailwind CSS** para estilos
- **Lucide React** para iconos
- **Next/Image** para optimización de imágenes

## 📦 Estructura del Proyecto

```
tonalisimo-web/
├── public/
│   ├── images/
│   │   ├── logo.jpg
│   │   ├── categories/
│   │   ├── products/
│   │   └── branches/
│   └── manifest.json
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Homepage
│   │   ├── layout.tsx               # Layout principal
│   │   ├── globals.css              # Estilos globales
│   │   ├── categoria/[slug]/        # Páginas de categoría
│   │   ├── producto/[id]/           # Detalle de producto
│   │   ├── marcas/                  # Página de marcas
│   │   ├── sedes/                   # Página de sedes
│   │   ├── categorias/              # Todas las categorías
│   │   ├── destacados/              # Productos destacados
│   │   └── ofertas/                 # Ofertas y descuentos
│   ├── components/
│   │   ├── Header.tsx               # Header con navegación
│   │   ├── Footer.tsx               # Footer completo
│   │   ├── Hero.tsx                 # Hero con slider
│   │   ├── CategoryCard.tsx         # Tarjetas de categoría
│   │   ├── ProductCard.tsx          # Tarjetas de producto
│   │   ├── CartSidebar.tsx          # Carrito lateral
│   │   └── WhatsAppFloat.tsx        # Botón flotante WhatsApp
│   ├── hooks/
│   │   └── useCart.ts               # Hook de carrito + WhatsApp
│   └── lib/
│       ├── products.ts              # Datos de productos
│       └── utils.ts                 # Utilidades
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## 🎯 Funcionalidad del Carrito

1. Usuario navega y agrega productos al carrito
2. Al abrir el carrito, ve el resumen de productos
3. **Selecciona su sede preferida** (Maturín, Caracas, Lechería, etc.)
4. Hace clic en "Enviar pedido a [Sede]"
5. **Se abre WhatsApp** con mensaje formateado:
   ```
   ¡Hola! Vengo desde la web de Tonalisimo y quiero:
   1. iPhone 15 Pro Max x1 - $1,199.99
   2. AirPods Pro 2 x1 - $249.99
   
   💰 Subtotal: $1,449.98
   📍 Sede: Caracas - Sambil
   
   ¿Me confirman stock y coordinamos retiro?
   ```

## 🎨 Paleta de Colores (Basada en Logo)

- **Primary**: `#ed821e` (Naranja Tonalisimo)
- **Dark**: `#0f172a` (Slate 900)
- **Light**: `#f8fafc` (Slate 50)

## 🚀 Instalación y Desarrollo

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview producción
npm run start
```

## 📱 Páginas Incluidas

| Ruta | Descripción |
|------|-------------|
| `/` | Homepage con Hero, Categorías, Destacados, Marcas |
| `/categoria/[slug]` | Productos por categoría con filtros |
| `/producto/[id]` | Detalle completo de producto |
| `/marcas` | Todas las marcas oficiales |
| `/sedes` | 6 sedes con info, horarios, WhatsApp |
| `/categorias` | Vista general de todas las categorías |
| `/destacados` | Productos top vendidos/valorados |
| `/ofertas` | Productos con descuento + countdown |

## 📞 Integración WhatsApp

Cada sede tiene su número de WhatsApp configurado:
- **Maturín**: +58 414-1234567
- **Caracas Sambil**: +58 414-2345678
- **Caracas CCCT**: +58 414-3456789
- **Lechería**: +58 414-4567890
- **Valencia**: +58 414-5678901
- **Maracay**: +58 414-6789012

## 📸 Imágenes

Las imágenes de productos provienen del Instagram de Tonalisimo (44 productos + 3 categorías + logo).

## 🔧 Personalización

### Agregar Nueva Sede
Edita `src/hooks/useCart.ts` → array `BRANCHES`

### Agregar Productos
Edita `src/lib/products.ts` → array `products`

### Cambiar Colores
Edita `tailwind.config.js` → `theme.extend.colors.primary`

## 📄 Licencia

Proyecto privado para Tonalisimo © 2024