'use client';

import { useState, useMemo } from "react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";

export default function CollectionsPage() {
  const [sortOrder, setSortOrder] = useState<'default' | 'price_asc' | 'price_desc'>('default');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const categories = useMemo(() => {
    const cats = new Set(products.map(p => p.category));
    return ['all', ...Array.from(cats)];
  }, []);

  const displayedProducts = useMemo(() => {
    let result = [...products];

    // Filter
    if (filterCategory !== 'all') {
      result = result.filter(p => p.category === filterCategory);
    }

    // Sort
    if (sortOrder === 'price_asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price_desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [sortOrder, filterCategory]);

  return (
    <main className="max-w-7xl mx-auto w-full px-8 mb-48 pt-12 min-h-screen">
      {/* Header section with Filter/Sort */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-6">
        <div>
          <h1 className="font-headline text-5xl font-black tracking-tighter text-on-surface mb-2 uppercase">Archive. / Vol. 01</h1>
          <p className="text-on-surface-variant font-medium tracking-tight uppercase text-xs">Curated architectural pieces.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <div className="relative group/filter">
            <button className="flex items-center gap-2 border border-outline-variant/30 px-4 py-2 hover:bg-surface-container-low transition-colors duration-300 text-on-surface cursor-pointer">
              <span className="text-xs uppercase tracking-widest font-bold">Filter: {filterCategory}</span>
              <span className="material-symbols-outlined text-sm" data-icon="tune">tune</span>
            </button>
            <div className="absolute top-full right-0 mt-2 bg-surface-container-lowest border border-outline-variant/30 py-2 opacity-0 invisible group-hover/filter:opacity-100 group-hover/filter:visible transition-all duration-300 z-50 w-48 ambient-shadow rounded-sm xl:left-0">
               {categories.map(cat => (
                 <button 
                  key={cat} 
                  onClick={() => setFilterCategory(cat)}
                  className={`cursor-pointer w-full text-left px-4 py-2.5 text-xs uppercase tracking-widest hover:bg-surface-container-low transition-colors ${filterCategory === cat ? 'font-bold text-secondary' : 'text-on-surface-variant'}`}
                 >
                   {cat}
                 </button>
               ))}
            </div>
          </div>
          
          <div className="relative group/sort">
            <button className="flex items-center gap-2 border border-outline-variant/30 px-4 py-2 hover:bg-surface-container-low transition-colors duration-300 text-on-surface cursor-pointer">
              <span className="text-xs uppercase tracking-widest font-bold">
                Sort: {sortOrder === 'default' ? 'Default' : sortOrder === 'price_asc' ? 'Low to High' : 'High to Low'}
              </span>
              <span className="material-symbols-outlined text-sm" data-icon="swap_vert">swap_vert</span>
            </button>
            <div className="absolute top-full right-0 mt-2 bg-surface-container-lowest border border-outline-variant/30 py-2 opacity-0 invisible group-hover/sort:opacity-100 group-hover/sort:visible transition-all duration-300 z-50 w-48 ambient-shadow rounded-sm">
               <button 
                  onClick={() => setSortOrder('default')}
                  className={`cursor-pointer w-full text-left px-4 py-2.5 text-xs uppercase tracking-widest hover:bg-surface-container-low transition-colors ${sortOrder === 'default' ? 'font-bold text-secondary' : 'text-on-surface-variant'}`}
                 >
                   Default
                </button>
                <button 
                  onClick={() => setSortOrder('price_asc')}
                  className={`cursor-pointer w-full text-left px-4 py-2.5 text-xs uppercase tracking-widest hover:bg-surface-container-low transition-colors ${sortOrder === 'price_asc' ? 'font-bold text-secondary' : 'text-on-surface-variant'}`}
                 >
                   Price: Low to High
                </button>
                <button 
                  onClick={() => setSortOrder('price_desc')}
                  className={`cursor-pointer w-full text-left px-4 py-2.5 text-xs uppercase tracking-widest hover:bg-surface-container-low transition-colors ${sortOrder === 'price_desc' ? 'font-bold text-secondary' : 'text-on-surface-variant'}`}
                 >
                   Price: High to Low
                </button>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {displayedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-24 gap-x-12">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center">
          <p className="text-on-surface-variant uppercase tracking-widest text-sm mb-4">No pieces found in this archive selection.</p>
          <button onClick={() => setFilterCategory('all')} className="text-secondary text-xs uppercase tracking-widest font-bold border-b border-secondary pb-1">Clear Filters</button>
        </div>
      )}
      
      {/* Load More (Visual only) */}
      {displayedProducts.length > 0 && (
        <div className="mt-32 flex justify-center">
          <button className="text-primary font-manrope text-xs tracking-widest uppercase border-b border-secondary pb-1 inline-block hover:text-secondary transition-colors cursor-pointer">
            Discover More
          </button>
        </div>
      )}
    </main>
  );
}
