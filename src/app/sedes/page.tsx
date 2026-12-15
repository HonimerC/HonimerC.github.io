import { Metadata } from 'next';
import { MapPin, Clock, CreditCard, Instagram, ArrowRight, Navigation } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Nuestras Sedes | Tonalisimo',
  description:
    'Visita nuestras sedes en Maturín, Valencia y Maracay. Asesoría personalizada, retiro en tienda y formas de pago: punto de venta, pago móvil, Zelle y divisas.',
};

const branches = [
  {
    id: 'maturin',
    name: 'Maturín',
    state: 'Estado Monagas',
    address: 'Edif. Centro Empresarial Karelvi’s, PB, Local Nro. 2, Maturín',
    highlight: 'Nuestra sede en Monagas',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Centro%20Empresarial%20Karelvis%20Maturin',
    featured: true,
  },
  {
    id: 'valencia',
    name: 'Valencia',
    state: 'Estado Carabobo',
    address:
      'C.C. Patio Trigal, entre calles Apolo y Neptuno y avenidas Pacífico y Mañongo, Nro. 91, No. Cívico 157-70, Parroquia San José, Municipio Valencia',
    highlight: 'Sede en el C.C. Patio Trigal',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=C.C.%20Patio%20Trigal%20Valencia',
    featured: false,
  },
  {
    id: 'maracay',
    name: 'Maracay',
    state: 'Estado Aragua',
    address:
      'C.C. Galería Plaza, Local N1-7, Av. Bolívar entre calles Sánchez Carrero y Libertad, Maracay',
    highlight: 'Sede en el C.C. Galería Plaza',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=C.C.%20Galeria%20Plaza%20Maracay',
    featured: false,
  },
];

const services = [
  'Retiro en tienda',
  'Asesoría personalizada',
  'Garantía y soporte',
  'Pago en efectivo / transferencia',
];

const payments = ['Punto de venta', 'Pago móvil', 'Zelle', 'Divisas'];

export default function SedesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-wine-900 text-cream-200 pt-28 md:pt-36 pb-14 md:pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 30%, #ed821e 0, transparent 45%), radial-gradient(circle at 85% 70%, #f1bc4b 0, transparent 40%)',
          }}
          aria-hidden
        />
        <div className="relative container mx-auto px-6 text-center">
          <span className="inline-flex items-center gap-2 bg-gold-400 text-wine-900 font-bold text-xs px-4 py-2 rounded-full uppercase tracking-wide">
            <MapPin className="w-4 h-4" aria-hidden />
            Visítanos
          </span>
          <h1 className="mt-5 text-4xl md:text-5xl font-black text-white">
            Nuestras <span className="text-primary-500">sedes</span>
          </h1>
          <p className="mt-4 text-lg text-cream-300 max-w-2xl mx-auto">
            Te esperamos en Maturín, Valencia y Maracay con asesoría personalizada y retiro en
            tienda.
          </p>
        </div>
      </section>

      {/* Sedes */}
      <section className="py-14 md:py-20 bg-cream-200" aria-labelledby="branches-heading">
        <div className="container mx-auto px-6">
          <h2 id="branches-heading" className="sr-only">
            Sedes de Tonalisimo
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {branches.map((branch, index) => (
              <article
                key={branch.id}
                className={`flex flex-col rounded-2xl border-2 border-dark-900 overflow-hidden shadow-[6px_6px_0_#241815] animate-slide-up ${
                  branch.featured ? 'bg-white' : 'bg-cream-100'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-wine-900 text-white px-6 py-5 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-2xl font-black">{branch.name}</h3>
                    <p className="text-cream-300 text-sm">{branch.state}</p>
                  </div>
                  <MapPin className="w-8 h-8 text-primary-500" aria-hidden />
                </div>

                <div className="flex-1 p-6">
                  <p className="text-primary-600 font-bold text-sm uppercase tracking-wide">
                    {branch.highlight}
                  </p>
                  <p className="mt-3 text-dark-800 leading-relaxed">{branch.address}</p>

                  <div className="mt-5 flex items-start gap-2 text-sm text-dark-600 bg-cream-200 border border-dark-200 rounded-xl p-3">
                    <Clock className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" aria-hidden />
                    <span>
                      <strong className="text-dark-900">Horario:</strong> lunes a sábados
                      8:30 AM – 12:00 PM y 1:00 PM – 5:30 PM
                    </span>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {services.map((service) => (
                      <li
                        key={service}
                        className="text-xs font-medium bg-white border border-dark-200 text-dark-600 px-3 py-1.5 rounded-lg"
                      >
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="px-6 pb-6">
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    <Navigation className="w-4 h-4" aria-hidden />
                    Cómo llegar
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pagos + horario */}
      <section className="py-14 md:py-20 bg-white border-t-2 border-dark-900" aria-labelledby="info-heading">
        <div className="container mx-auto px-6">
          <h2 id="info-heading" className="text-3xl md:text-4xl font-black text-dark-900 mb-8">
            Información de la tienda
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border-2 border-dark-900 bg-cream-100 p-6 shadow-[5px_5px_0_#241815]">
              <div className="w-12 h-12 rounded-xl bg-wine-900 text-gold-400 flex items-center justify-center mb-4">
                <Clock className="w-6 h-6" aria-hidden />
              </div>
              <h3 className="font-black text-dark-900 text-lg">Atención al cliente</h3>
              <p className="mt-2 text-dark-600 text-sm leading-relaxed">
                Lunes a sábados
                <br />
                8:30 AM – 12:00 PM
                <br />
                1:00 PM – 5:30 PM
              </p>
            </div>

            <div className="rounded-2xl border-2 border-dark-900 bg-cream-100 p-6 shadow-[5px_5px_0_#241815]">
              <div className="w-12 h-12 rounded-xl bg-wine-900 text-gold-400 flex items-center justify-center mb-4">
                <CreditCard className="w-6 h-6" aria-hidden />
              </div>
              <h3 className="font-black text-dark-900 text-lg">Formas de pago</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {payments.map((method) => (
                  <li
                    key={method}
                    className="text-sm bg-white border border-dark-200 text-dark-700 px-3 py-1.5 rounded-lg"
                  >
                    {method}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-dark-900 bg-wine-900 text-cream-200 p-6 shadow-[5px_5px_0_#ed821e]">
              <div className="w-12 h-12 rounded-xl bg-primary-500 text-white flex items-center justify-center mb-4">
                <Instagram className="w-6 h-6" aria-hidden />
              </div>
              <h3 className="font-black text-white text-lg">Síguenos</h3>
              <p className="mt-2 text-cream-300 text-sm leading-relaxed">
                Publicamos novedades, promociones y lo que llega a cada sede.
              </p>
              <a
                href="https://www.instagram.com/tonalisimo/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 bg-gold-400 text-wine-900 font-bold text-sm px-4 py-2.5 rounded-xl hover:bg-primary-500 hover:text-white transition-colors"
              >
                @tonalisimo
                <ArrowRight className="w-4 h-4" aria-hidden />
              </a>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-dark-600 mb-5 max-w-2xl mx-auto">
              ¿No puedes acercarte? Arma tu pedido en la web y coordina la entrega con el asesor de
              tu sede por WhatsApp.
            </p>
            <Link
              href="/categorias/"
              className="inline-flex items-center gap-2 btn-wine"
            >
              Explorar catálogo
              <ArrowRight className="w-5 h-5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
