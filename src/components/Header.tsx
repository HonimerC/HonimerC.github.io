'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 ${isScrolled ? 'bg-white/95' : 'bg-white'}`}>
      <div className="container mx-auto px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-primary-600">
          Tonalisimo
        </Link>
      </div>
    </header>
  );
}