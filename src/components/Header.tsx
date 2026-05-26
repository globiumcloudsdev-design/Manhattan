'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Menu, X, ArrowRight } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md border-b border-gray-200 py-3 shadow-sm' : 'bg-transparent py-6'
    }`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">

          {/* Logo Section */}
          <Link href="/" className="flex items-center space-x-3 group">
            <Image
              src="/logo.png"
              alt="MANHATTAN Logo"
              width={200}
              height={60}
              className="h-9 w-auto sm:h-10 md:h-12"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/85 backdrop-blur-sm p-1.5 rounded-full border border-gray-200 shadow-sm">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-blue-600 rounded-full hover:bg-slate-50 transition-all duration-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Actions */}
            <div className="hidden md:flex items-center gap-3">
              <Link href="/cart" className="relative rounded-full p-2 text-slate-600 hover:text-blue-600 transition-colors">
                <ShoppingCart size={20} />
                <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-red-500 border border-white opacity-0 transition-opacity group-hover:opacity-100"></span>
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700">
                Get Quote <ArrowRight size={16} />
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              className="lg:hidden rounded-full p-2 text-slate-700 transition-colors hover:bg-slate-100 hover:text-blue-600"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`absolute top-full left-0 w-full bg-white border-b border-gray-200 shadow-lg lg:hidden transition-all duration-300 ease-in-out ${
        isMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-4'
      }`}>
        <nav className="px-4 py-6 space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="block rounded-2xl px-4 py-3 text-base font-medium text-slate-900 hover:bg-slate-50 hover:text-blue-600 transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-4 rounded-3xl border-t border-gray-200 pt-4">
            <Link
              href="/cart"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors"
            >
              <ShoppingCart size={20} /> My Cart
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 block rounded-2xl bg-blue-600 px-4 py-3 text-center text-sm font-medium text-white hover:bg-blue-700 transition-colors"
            >
              Get Quote
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;