import { Metadata } from 'next';
import { MapPin, Phone, Clock, Navigation, MessageCircle, CheckCircle, Truck, Shield } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Nuestras Sedes | Tonalisimo',
  description: 'Visita nuestras 6 sedes en Venezuela: Maturín, Caracas (Sambil y CCCT), Lechería, Valencia y Maracay. Retiro gratis y asesoría personalizada.',
};

const branches = [
  {
    id: 'maturin',
    name: 'Maturín - Centro Mayor',
    slug: 'maturin-centro-mayor',
    address: 'CC. Centro Mayor, Local 15, Av. Bolívar',
    city: 'Maturín',
    state: 'Monagas',
    phone: '+58 414-1234567',
    whatsapp: '584141234567',
    hours: {
      weekdays: 'Lun - Sáb: 9:00 AM - 7:00 PM',
      sunday: 'Domingo: 10:00 AM - 5:00 PM',
    },
    services: ['Retiro en tienda', 'Asesoría personalizada', 'Configuración de dispositivos', 'Garantía y soporte', 'Pago en efectivo/transferencia'],
    specialties: ['Celulares', 'Laptops', 'Accesorios', 'Audio'],
    image: '/images/branches/maturin.jpg',
    mapUrl: 'https://maps.app.goo.gl/maturin-tonalisimo',
    coordinates: { lat: 9.7489, lng: -63.1872 },
  },
  {
    id: 'caracas-sambil',
    name: 'Caracas - Sambil',
    slug: 'caracas-sambil',
    address: 'CC. Sambil, Nivel Autopista, Local A-45',
    city: 'Caracas',
    state: 'Distrito Capital',
    phone: '+58 414-2345678',
    whatsapp: '584142345678',
    hours: {
      weekdays: 'Lun - Dom: 10:00 AM - 8:00 PM',
      sunday: '',
    },
    services: ['Retiro en tienda', 'Asesoría personalizada', 'Configuración de dispositivos', 'Garantía y soporte', 'Pago en efectivo/transferencia', 'Demo gaming'],
    specialties: ['Gaming', 'Laptops', 'Componentes', 'Monitores', 'Periféricos'],
    image: '/images/branches/caracas-sambil.jpg',
    mapUrl: 'https://maps.app.goo.gl/caracas-sambil-tonalisimo',
    coordinates: { lat: 10.4806, lng: -66.8708 },
  },
  {
    id: 'caracas-ccct',
    name: 'Caracas - CCCT',
    slug: 'caracas-ccct',
    address: 'CC. CT, Nivel Terraza, Local T-12',
    city: 'Caracas',
    state: 'Distrito Capital',
    phone: '+58 414-3456789',
    whatsapp: '584143456789',
    hours: {
      weekdays: 'Lun - Sáb: 10:00 AM - 7:00 PM',
      sunday: 'Domingo: Cerrado',
    },
    services: ['Retiro en tienda', 'Asesoría personalizada', 'Configuración de dispositivos', 'Garantía y soporte', 'Pago en efectivo/transferencia'],
    specialties: ['Celulares', 'Audio', 'TV', 'Accesorios', 'Protección'],
    image: '/images/branches/caracas-ccct.jpg',
    mapUrl: 'https://maps.app.goo.gl/caracas-ccct-tonalisimo',
    coordinates: { lat: 10.4961, lng: -66.8522 },
  },
  {
    id: 'lecheria',
    name: 'Lechería - Plaza Mayor',
    slug: 'lecheria-plaza-mayor',
    address: 'CC. Plaza Mayor, Local 23, Av. Principal',
    city: 'Lechería',
    state: 'Anzoátegui',
    phone: '+58 414-4567890',
    whatsapp: '584144567890',
    hours: {
      weekdays: 'Lun - Dom: 10:00 AM - 8:00 PM',
      sunday: '',
    },
    services: ['Retiro en tienda', 'Asesoría personalizada', 'Configuración de dispositivos', 'Garantía y soporte', 'Pago en efectivo/transferencia'],
    specialties: ['Celulares', 'Laptops', 'TV', 'Audio', 'Accesorios'],
    image: '/images/branches/lecheria.jpg',
    mapUrl: 'https://maps.app.goo.gl/lecheria-tonalisimo',
    coordinates: { lat: 10.1897, lng: -64.6878 },
  },
  {
    id: 'valencia',
    name: 'Valencia - Metrópolis',
    slug: 'valencia-metropolis',
    address: 'CC. Metrópolis, Nivel 1, Local 108',
    city: 'Valencia',
    state: 'Carabobo',
    phone: '+58 414-5678901',
    whatsapp: '584145678901',
    hours: {
      weekdays: 'Lun - Sáb: 10:00 AM - 7:00 PM',
      sunday: 'Domingo: 11:00 AM - 5:00 PM',
    },
    services: ['Retiro en tienda', 'Asesoría personalizada', 'Configuración de dispositivos', 'Garantía y soporte', 'Pago en efectivo/transferencia'],
    specialties: ['Celulares', 'Laptops', 'Gaming', 'Componentes', 'Accesorios'],
    image: '/images/branches/valencia.jpg',
    mapUrl: 'https://maps.app.goo.gl/valencia-tonalisimo',
    coordinates: { lat: 10.1898, lng: -68.0021 },
  },
  {
    id: 'maracay',
    name: 'Maracay - Hyperjumbo',
    slug: 'maracay-hyperjumbo',
    address: 'CC. Hyperjumbo, Local 56, Av. Las Delicias',
    city: 'Maracay',
    state: 'Aragua',
    phone: '+58 414-6789012',
    whatsapp: '584146789012',
    hours: {
      weekdays: 'Lun - Dom: 9:00 AM - 7:00 PM',
      sunday: '',
    },
    services: ['Retiro en tienda', 'Asesoría personalizada', 'Configuración de dispositivos', 'Garantía y soporte', 'Pago en efectivo/transferencia'],
    specialties: ['Celulares', 'Laptops', 'Audio', 'TV', 'Protección', 'Accesorios'],
    image: '/images/branches/maracay.jpg',
    mapUrl: 'https://maps.app.goo.gl/maracay-tonalisimo',
    coordinates: { lat: 10.2469, lng: -67.5958 },
  },
];

export default function SedesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-dark-50 to-white" aria-labelledby="sedes-title">
        <div className="container mx-auto px-6 text-center">
          <h1 id="sedes-title" className="text-4xl md:text-5xl font-bold text-dark-900 mb-6">
            Nuestras <span className="text-primary-500">Sedes</span> en Venezuela
          </h1>
          <p className="text-lg md:text-xl text-dark-500 max-w-3xl mx-auto mb-10">
            6 ubicaciones estratégicas para servirte mejor. Retiro gratis, asesoría personalizada 
            y atención especializada en cada tienda.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-dark-600">
            <span className="flex items-center gap-2"><Truck className="w-4 h-4" /> Retiro Gratis</span>
            <span className="flex items-center gap-2"><Shield className="w-4 h-4" /> Garantía Oficial</span>
            <span className="flex items-center gap-2"><MessageCircle className="w-4 h-4" /> WhatsApp Directo</span>
            <span className="flex items-center gap-2"><Navigation className="w-4 h-4" /> Fácil Llegada</span>
          </div>
        </div>
      </section>

      {/* Branches Grid */}
      <section className="py-16 md:py-24 bg-white" aria-labelledby="branches-heading">
        <div className="container mx-auto px-6">
          <header className="text-center mb-12">
            <h2 id="branches-heading" className="text-3xl font-bold text-dark-900 mb-4">
              Encuentra tu Tienda Más Cercana
            </h2>
            <p className="text-dark-500">Cada sede cuenta con asesores especializados listos para ayudarte</p>
          </header>

          <div className="space-y-8">
            {branches.map((branch, index) => (
              <article 
                key={branch.id} 
                className="grid lg:grid-cols-3 gap-8 bg-white rounded-2xl border border-dark-100 overflow-hidden shadow-sm hover:shadow-lg transition-shadow animate-slide-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Image/Map Placeholder */}
                <div className="lg:col-span-1 relative bg-dark-100 min-h-[300px] lg:min-h-auto">
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-500/10 to-primary-600/10">
                    <div className="text-center p-8">
                      <MapPin className="w-16 h-16 text-primary-500/50 mx-auto mb-4" />
                      <p className="text-dark-500">Imagen de la sede</p>
                      <p className="text-dark-400 text-sm mt-1">{branch.name}</p>
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <a
                      href={branch.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg hover:bg-white transition-colors"
                      aria-label={`Ver ${branch.name} en Google Maps`}
                    >
                      <Navigation className="w-5 h-5 text-primary-600" />
                    </a>
                    <a
                      href={`https://wa.me/${branch.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-green-500 rounded-xl shadow-lg hover:bg-green-600 transition-colors"
                      aria-label={`Contactar ${branch.name} por WhatsApp`}
                    >
                      <MessageCircle className="w-5 h-5 text-white" />
                    </a>
                  </div>
                </div>

                {/* Info */}
                <div className="lg:col-span-2 p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-primary-600" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-dark-900">{branch.name}</h3>
                        <p className="text-dark-500">{branch.city}, {branch.state}</p>
                      </div>
                    </div>

                    <div className="mb-6 p-4 bg-dark-50 rounded-xl">
                      <p className="font-medium text-dark-900 mb-2 flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-dark-400" />
                        Dirección:
                      </p>
                      <p className="text-dark-600">{branch.address}</p>
                    </div>

                    {/* Hours */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-dark-900 mb-3 flex items-center gap-2">
                        <Clock className="w-5 h-5 text-primary-500" />
                        Horario de Atención
                      </h4>
                      <div className="space-y-1 text-dark-600">
                        <p>{branch.hours.weekdays}</p>
                        {branch.hours.sunday && <p>{branch.hours.sunday}</p>}
                      </div>
                    </div>

                    {/* Contact */}
                    <div className="mb-6 flex flex-wrap gap-4">
                      <a
                        href={`tel:${branch.phone.replace(/\s/g, '')}`}
                        className="flex items-center gap-2 text-dark-600 hover:text-primary-600 transition-colors"
                      >
                        <Phone className="w-5 h-5" />
                        <span>{branch.phone}</span>
                      </a>
                      <a
                        href={`https://wa.me/${branch.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 btn-primary text-sm"
                      >
                        <MessageCircle className="w-4 h-4" />
                        WhatsApp
                      </a>
                    </div>
                  </div>

                  {/* Services & Specialties */}
                  <div className="pt-6 border-t border-dark-100">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-dark-900 mb-3 flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-green-500" />
                          Servicios Disponibles
                        </h4>
                        <ul className="space-y-2 text-sm text-dark-600">
                          {branch.services.map((service) => (
                            <li key={service} className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                              {service}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-dark-900 mb-3 flex items-center gap-2">
                          <Shield className="w-5 h-5 text-primary-500" />
                          Especialidades
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {branch.specialties.map((spec) => (
                            <span key={spec} className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium border border-primary-100">
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-dark-50" aria-labelledby="how-it-works-heading">
        <div className="container mx-auto px-6">
          <header className="text-center mb-12">
            <h2 id="how-it-works-heading" className="text-3xl font-bold text-dark-900 mb-4">
              ¿Cómo Funciona el Retiro en Tienda?
            </h2>
            <p className="text-dark-500">Simple, rápido y sin complicaciones</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { step: 1, title: 'Arma tu Carrito', desc: 'Navega por nuestra web, elige tus productos y agrégalos al carrito', icon: '🛒' },
              { step: 2, title: 'Elige tu Sede', desc: 'Selecciona la tienda más conveniente para ti (Maturín, Caracas, Lechería, Valencia, Maracay)', icon: '📍' },
              { step: 3, title: 'WhatsApp Directo', desc: 'Se abre WhatsApp con tu pedido listo. El asesor te confirma stock y coordina todo', icon: '💬' },
            ].map((step) => (
              <div key={step.step} className="text-center p-6 bg-white rounded-2xl border border-dark-100">
                <div className="w-16 h-16 rounded-2xl bg-primary-500/10 flex items-center justify-center mx-auto mb-4 text-3xl">
                  {step.icon}
                </div>
                <div className="text-4xl font-bold text-primary-500 mb-2">{step.step}</div>
                <h3 className="text-xl font-semibold text-dark-900 mb-2">{step.title}</h3>
                <p className="text-dark-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-500 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ¿Listo para Visitarnos?
          </h2>
          <p className="text-primary-100 mb-8 max-w-xl mx-auto">
            Elige tu sede favorita y habla con un asesor ahora mismo por WhatsApp
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://wa.me/584141234567"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-primary-600 hover:bg-primary-50 px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
            >
              <MessageCircle className="w-6 h-6" />
              WhatsApp Principal
            </a>
            <Link href="/categorias" className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
              Ver Productos
              <Navigation className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}