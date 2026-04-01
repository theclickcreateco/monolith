'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function SelectionPage() {
  const { items, removeItem, updateQuantity, cartTotal } = useCart();

  const taxEstimate = cartTotal * 0.08;
  const shipping = items.length > 0 ? 45 : 0;
  const finalTotal = cartTotal + taxEstimate + shipping;

  return (
    <main className="pt-16 pb-24 px-8 md:px-12 max-w-7xl mx-auto min-h-screen">
      <header className="mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter font-headline mb-4 text-on-surface uppercase border-b border-transparent">Your Selection</h1>
        <p className="text-on-surface-variant font-medium tracking-tight uppercase text-xs">Monolith Editorial Archive / Cart Vol. 01</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Cart Items List */}
        <section className="lg:col-span-8">
          <div className="space-y-12">
            {items.length === 0 ? (
              <div className="py-20 text-center border-y border-outline-variant/15">
                <p className="text-on-surface-variant mb-6 uppercase tracking-widest text-sm">Your archive is currently empty.</p>
                <Link href="/collections" className="text-secondary uppercase tracking-widest text-xs font-bold underline underline-offset-4 hover:text-secondary-dim">
                  Return to Collections
                </Link>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="group flex flex-col md:flex-row gap-8 pb-12 border-b border-outline-variant/15 last:border-0 hover:bg-surface-container-lowest/50 transition-colors p-4 -mx-4 rounded-sm">
                  <div className="w-full md:w-48 aspect-[3/4] bg-surface-container-low overflow-hidden relative shadow-[0_20px_40px_rgba(50,50,50,0.04)]">
                    <Image 
                      src={item.product.images[0]} 
                      alt={item.product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-2">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <Link href={`/product/${item.product.slug}`} className="text-xl font-bold tracking-tight text-on-surface uppercase font-headline hover:text-secondary transition-colors">
                          {item.product.name}
                        </Link>
                        <span className="text-lg font-medium text-on-surface">${item.product.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                      </div>
                      <p className="text-on-surface-variant text-sm tracking-wide mb-6 max-w-md line-clamp-2">{item.product.description}</p>
                      
                      <div className="flex gap-4 text-[10px] uppercase tracking-widest text-on-primary-fixed-variant">
                        {item.size && <span className="px-2 py-1 bg-surface-container-high font-bold border-l-2 border-secondary">Size: {item.size}</span>}
                        {item.product.colors?.[0] && <span className="px-2 py-1 bg-surface-container-high font-bold">Color: {item.product.colors[0]}</span>}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-8">
                      <div className="flex items-center border border-outline-variant/30 rounded-sm">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-2 hover:bg-surface-container-low transition-colors"
                        >
                          <span className="material-symbols-outlined text-sm">remove</span>
                        </button>
                        <span className="px-4 py-2 text-sm font-bold border-x border-outline-variant/30">{item.quantity.toString().padStart(2, '0')}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-2 hover:bg-surface-container-low transition-colors"
                        >
                          <span className="material-symbols-outlined text-sm">add</span>
                        </button>
                      </div>
                      
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-on-surface-variant text-xs uppercase tracking-widest font-bold border-b border-transparent hover:border-secondary hover:text-secondary transition-all flex items-center gap-2 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-sm">close</span>
                        Remove Item
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Order Summary Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-32">
          <div className="bg-surface-container-low p-10 ambient-shadow border border-outline-variant/10">
            <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-on-surface-variant mb-10">Order Summary</h2>
            
            <div className="space-y-6 mb-10">
              <div className="flex justify-between items-center">
                <span className="text-sm text-on-surface-variant uppercase tracking-widest">Subtotal</span>
                <span className="font-bold text-on-surface">${cartTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-on-surface-variant uppercase tracking-widest">Express Shipping</span>
                <span className="font-bold text-on-surface">${shipping.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-on-surface-variant uppercase tracking-widest">Tax Estimate</span>
                <span className="font-bold text-on-surface">${taxEstimate.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
            </div>

            <div className="border-t border-outline-variant/30 pt-8 mb-12">
              <div className="flex justify-between items-center mb-2">
                <span className="text-lg font-extrabold uppercase tracking-tighter">Total</span>
                <span className="text-2xl font-extrabold text-on-surface">${finalTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Import duties included for your region.</p>
            </div>

            <div className="space-y-4">
              <button 
                disabled={items.length === 0}
                className="w-full py-5 bg-secondary text-on-secondary text-sm font-extrabold uppercase tracking-[0.2em] hover:bg-secondary-dim transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                Proceed to Checkout
              </button>
              <button 
                disabled={items.length === 0}
                className="w-full py-5 bg-primary text-on-primary text-sm font-extrabold uppercase tracking-[0.2em] hover:opacity-90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                PayPal Checkout
              </button>
            </div>

            <div className="mt-12 space-y-4">
              <div className="flex items-center gap-3 text-on-surface-variant">
                <span className="material-symbols-outlined text-lg">verified_user</span>
                <span className="text-[10px] uppercase tracking-widest font-bold">Secure Editorial Transaction</span>
              </div>
              <div className="flex items-center gap-3 text-on-surface-variant">
                <span className="material-symbols-outlined text-lg">local_shipping</span>
                <span className="text-[10px] uppercase tracking-widest font-bold">Complimentary Global Returns</span>
              </div>
            </div>
          </div>

          {/* Promo Code */}
          <div className="mt-8 px-4">
            <button className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant flex items-center justify-between w-full hover:text-secondary transition-colors cursor-pointer">
              <span>Have a curator code?</span>
              <span className="material-symbols-outlined text-sm">keyboard_arrow_right</span>
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}
