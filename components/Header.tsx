'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';

export default function Header() {
  const { cartCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/60 backdrop-blur-xl transition-colors duration-300">
      <div className="flex justify-between items-center px-6 md:px-8 py-4 md:py-6 w-full max-w-full mx-auto">
        <div className="flex items-center gap-12">
          <Link href="/" className="text-2xl font-bold tracking-tighter text-on-surface font-headline uppercase leading-none">
            MONOLITH
          </Link>
          <div className="hidden md:flex gap-8 items-center">
            <Link 
              href="/collections" 
              className="font-manrope tracking-tight text-sm font-medium uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-300"
            >
              Collections
            </Link>
            <Link 
              href="#" 
              className="font-manrope tracking-tight text-sm font-medium uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-300"
            >
              Curation
            </Link>
            <Link 
              href="#" 
              className="font-manrope tracking-tight text-sm font-medium uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-300"
            >
              Archive
            </Link>
            <Link 
              href="#" 
              className="font-manrope tracking-tight text-sm font-medium uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-300"
            >
              About
            </Link>
          </div>
        </div>
        
        <div className="flex items-center gap-4 md:gap-6 text-on-surface-variant">
          <button className="flex items-center justify-center hover:text-on-surface duration-300 transition-colors">
            <span className="material-symbols-outlined leading-none" data-icon="account_circle">account_circle</span>
          </button>
          
          <Link href="/selection" className="relative flex items-center justify-center text-secondary hover:text-secondary-dim transition-colors duration-300">
            <span className="material-symbols-outlined leading-none" data-icon="shopping_bag" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-[4px] -right-[6px] bg-secondary text-on-secondary text-[9px] w-[14px] h-[14px] rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Link>
          
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden flex items-center justify-center hover:text-on-surface duration-300 transition-colors"
          >
             <span className="material-symbols-outlined leading-none" data-icon="menu">menu</span>
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-surface flex flex-col items-center justify-center space-y-8 animate-in slide-in-from-top-10 fade-in duration-300">
          <button 
            onClick={() => setIsMobileMenuOpen(false)} 
            className="absolute top-6 right-6 md:right-8 text-on-surface-variant hover:text-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-3xl leading-none" data-icon="close">close</span>
          </button>
          <Link href="/collections" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-manrope font-light uppercase tracking-widest text-on-surface hover:text-secondary transition-colors">Collections</Link>
          <Link href="#" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-manrope font-light uppercase tracking-widest text-on-surface hover:text-secondary transition-colors">Curation</Link>
          <Link href="#" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-manrope font-light uppercase tracking-widest text-on-surface hover:text-secondary transition-colors">Archive</Link>
          <Link href="#" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-manrope font-light uppercase tracking-widest text-on-surface hover:text-secondary transition-colors">About</Link>
        </div>
      )}
    </nav>
  );
}
