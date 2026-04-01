'use client';

import { use } from 'react';
import Image from 'next/image';
import { getProductBySlug } from '@/lib/data';
import { useCart } from '@/context/CartContext';
import { notFound } from 'next/navigation';
import { useState, useEffect, useMemo } from 'react';
import { Product } from '@/lib/data';

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [isAdding, setIsAdding] = useState(false);
  
  const { addItem } = useCart();

  useEffect(() => {
    async function loadProduct() {
      const p = await getProductBySlug(resolvedParams.slug);
      if (!p) {
        notFound();
      } else {
        setProduct(p);
        if (p.sizes && p.sizes.length > 0) {
          setSelectedSize(p.sizes[0]);
        }
      }
    }
    loadProduct();
  }, [resolvedParams.slug]);

  if (!product) return null; // Loading state could go here

  const handleAddToCart = () => {
    setIsAdding(true);
    addItem(product, selectedSize || 'One Size');
    
    // reset button state after a short delay for visual feedback
    setTimeout(() => {
      setIsAdding(false);
    }, 500);
  };

  return (
    <main className="max-w-7xl mx-auto px-8 py-16">
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 relative">
        {/* Left Column: Image Stack */}
        <div className="w-full lg:w-7/12 flex flex-col gap-8">
          {product.images.map((img, idx) => (
            <div key={idx} className="w-full aspect-[3/4] lg:aspect-auto lg:h-[90vh] bg-surface-container-low overflow-hidden relative shadow-[0_20px_40px_rgba(50,50,50,0.04)]">
              <Image 
                src={img}
                alt={`${product.name} - view ${idx + 1}`}
                fill
                className="object-cover"
                priority={idx === 0}
              />
            </div>
          ))}
        </div>

        {/* Right Column: Sticky Details */}
        <div className="w-full lg:w-5/12 h-fit lg:sticky lg:top-32 flex flex-col space-y-8">
          <div>
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-4xl font-black font-headline tracking-tighter uppercase text-on-surface">
                {product.name}
              </h1>
            </div>
            <p className="text-2xl font-light text-on-surface mb-6">
              ${product.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <p className="text-on-surface-variant leading-relaxed text-sm mb-8">
              {product.description}
            </p>
          </div>

          <div className="space-y-6">
            {/* Color Details */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant block mb-3">Color</span>
                <p className="text-sm">{product.colors.join(' / ')}</p>
              </div>
            )}

            {/* Sizing */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <div className="flex justify-between items-end mb-3">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">Size</span>
                  <button className="text-[10px] uppercase tracking-widest text-secondary hover:text-secondary-dim transition-colors underline underline-offset-4">Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border text-xs uppercase tracking-widest transition-all
                        ${selectedSize === size 
                          ? 'border-on-surface bg-on-surface text-surface font-bold' 
                          : 'border-outline-variant/30 hover:border-outline-variant'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="pt-8">
              <button 
                onClick={handleAddToCart}
                className="w-full mb-4 bg-secondary text-on-secondary py-5 font-manrope text-xs font-bold tracking-widest uppercase hover:bg-secondary-dim transition-all duration-300 ambient-shadow disabled:opacity-75 relative overflow-hidden"
              >
                {isAdding ? 'Added to Archive' : 'Add to Archive'}
              </button>
              <div className="flex gap-4 text-[10px] uppercase tracking-widest font-bold text-on-surface-variant justify-center mt-6">
                 <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">local_shipping</span> Complimentary Shipping</span>
                 <span>|</span>
                 <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">verified</span> Authenticity Guarantee</span>
              </div>
            </div>

            {/* Accordion Detailing (Static for aesthetic) */}
            <div className="mt-12 border-t border-outline-variant/30 divide-y divide-outline-variant/30">
              <details className="group py-4" open>
                <summary className="cursor-pointer flex justify-between items-center text-xs font-bold uppercase tracking-widest text-on-surface">
                  Details & Care
                  <span className="material-symbols-outlined transition duration-300 group-open:rotate-180">expand_more</span>
                </summary>
                <div className="text-on-surface-variant text-sm pt-4 leading-relaxed font-light">
                  Dry clean only. Store on a contoured hanger to preserve architectural shape. Keep away from direct sunlight for extended periods.
                </div>
              </details>
              <details className="group py-4">
                <summary className="cursor-pointer flex justify-between items-center text-xs font-bold uppercase tracking-widest text-on-surface">
                  Sustainability
                  <span className="material-symbols-outlined transition duration-300 group-open:rotate-180">expand_more</span>
                </summary>
                <div className="text-on-surface-variant text-sm pt-4 leading-relaxed font-light">
                  Constructed from heavily audited deadstock fabrics. Designed for cyclical usage and passing down through generations.
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
