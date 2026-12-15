'use client';

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Truck, Shield, RotateCcw } from 'lucide-react';
import Link from 'next/link';

const slides = [
  {
    id: 1,
    title: 'Nuevos Galaxy S24 Series',
    subtitle: 'La IA llega a tu bolsillo. Descubre Circle to Search, Live Translate y más.',
    badge: 'NUEVO',
    badgeColor: 'bg-primary-500',
    cta: 'Ver Galaxy S24',
    href: '/categoria/celulares?brand=samsung',
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    accentColor: 'text-primary-400',
  },
  {
    id: 2,
    title: 'MacBook Pro con M3',
    subtitle: 'Chips M3, M3 Pro y M3 Max. El mayor salto de rendimiento en la historia de Mac.',
    badge: 'DESTACADO',
    badgeColor: 'bg-purple-500',
    cta: 'Ver MacBook Pro',
    href: '/categoria/laptops?brand=apple',
    background: 'linear-gradient(135deg, #1e1e24 0%, #2d1b3d 50%, #1a1a2e 100%)',
    accentColor: 'text-purple-400',
  },
  {
    id: 3,
    title: 'Setup Gaming Completo',
    subtitle: 'RTX 40 Series, monitores 240Hz, periféricos Pro. Arma tu estación definitiva.',
    badge: 'OFERTA',
    badgeColor: 'bg-red-500',
    cta: 'Ver Gaming',
    href: '/categoria/gaming',
    background: 'linear-gradient(135deg, #0f0f1a 0%, #1a0a2e 50%, #2d0a1a 100%)',
    accentColor: 'text-green-400',
  },
  {
    id: 4,
    title: 'Audio Audiófilo Premium',
    subtitle: 'Sony WH-1000XM5, AirPods Pro 2, Bose QC Ultra. Sonido sin compromisos.',
    badge: 'TOP VENTAS',
    badgeColor: 'bg-blue-500',
    cta: 'Ver Audio',
    href: '/categoria/audio',
    background: 'linear-gradient(135deg, #1a1a2e 0%, #0d1b2a 50%, #1b263b 100%)',
    accentColor: 'text-blue-400',
  },
  {
    id: 5,
    title: 'TV OLED y Mini LED 2024',
    subtitle: 'LG C4, Samsung QN90C, Sony A95L. Cine en casa con 144Hz gaming.',
    badge: 'NUEVO',
    badgeColor: 'bg-orange-500',
    cta: 'Ver TVs',
    href: '/categoria/tv-video',
    background: 'linear-gradient(135deg, #16213e 0%, #1a1a2e 50%, #0f3460 100%)',
    accentColor: 'text-orange-400',
  },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide(prev => (prev + 1) % slides.length);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  const prevSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  // Auto-play
  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  const slide = slides[currentSlide];

  return (
    <section className="relative w-full overflow-hidden" aria-label="Banner principal">
      {/* Background */}
      <div 
        className="absolute inset-0 transition-all duration-1000 ease-in-out"
        style={{ background: slide.background }}
        role="img"
        aria-label={slide.title}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-500/10 via-transparent to-transparent" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="absolute rounded-full bg-primary-500/5 blur-3xl animate-float"
            style={{
              width: `${60 + i * 40}px`,
              height: `${60 + i * 40}px`,
              top: `${10 + i * 15}%`,
              left: `${5 + i * 18}%`,
              animationDelay: `${i * 2}s`,
              animationDuration: `${15 + i * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-6 py-20 md:py-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <span 
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold ${slide.badgeColor} text-white mb-6 animate-slide-up`}
            style={{ animationDelay: '100ms' }}
          >
            <Sparkles className="w-4 h-4" />
            {slide.badge}
          </span>

          {/* Title */}
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-slide-up"
            style={{ animationDelay: '200ms' }}
          >
            {slide.title}
          </h1>

          {/* Subtitle */}
          <p 
            className="text-lg md:text-xl text-white/90 leading-relaxed mb-8 max-w-2xl animate-slide-up"
            style={{ animationDelay: '300ms' }}
          >
            {slide.subtitle}
          </p>

          {/* CTA */}
          <Link
            href={slide.href}
            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-dark-900 font-semibold rounded-lg hover:bg-primary-50 transition-all duration-200 shadow-lg hover:shadow-xl animate-slide-up"
            style={{ animationDelay: '400ms' }}
          >
            {slide.cta}
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        disabled={isAnimating}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all disabled:opacity-50"
        aria-label="Slide anterior"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        disabled={isAnimating}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all disabled:opacity-50"
        aria-label="Siguiente slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (!isAnimating) {
                setIsAnimating(true);
                setCurrentSlide(index);
                setTimeout(() => setIsAnimating(false), 500);
              }
            }}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              index === currentSlide
                ? 'bg-white w-8'
                : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Ir al slide ${index + 1}`}
            aria-current={index === currentSlide ? 'true' : 'false'}
          />
        ))}
      </div>
    </section>
  );
}

/* Trust indicators bar */
export function TrustBar() {
  const features = [
    { icon: Truck, title: 'Envío Gratis', desc: 'En compras +$100', color: 'text-primary-500' },
    { icon: Shield, title: 'Garantía Oficial', desc: 'En todos los productos', color: 'text-green-500' },
    { icon: RotateCcw, title: 'Devoluciones 30 días', desc: 'Fácil y sin complicaciones', color: 'text-blue-500' },
    { icon: Truck, title: 'Retiro en Tienda', desc: '6 sedes en Venezuela', color: 'text-purple-500' },
  ];

  return (
    <div className="bg-white border-y border-dark-100 py-6">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="flex items-center gap-4 p-4 rounded-xl hover:bg-primary-50 transition-colors group"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${feature.color} bg-opacity-10 group-hover:bg-opacity-20 transition-colors`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-dark-900">{feature.title}</h3>
                <p className="text-sm text-dark-500">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}