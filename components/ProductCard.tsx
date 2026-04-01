import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/lib/data';

export default function ProductCard({ product }: { product: Product }) {
  const mainImage = product.images[0];
  const primaryColor = product.colors[0] || '';

  return (
    <Link href={`/product/${product.slug}`} className="group block cursor-pointer">
      <div className="aspect-[3/4] bg-surface-container-low overflow-hidden mb-6 relative group-hover:bg-surface-container-lowest transition-all duration-700 group-hover:ambient-shadow">
        <Image 
          src={mainImage} 
          alt={product.name}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {product.isLimited && (
          <div className="absolute top-4 left-4 bg-surface/80 backdrop-blur px-3 py-1 text-[10px] tracking-widest uppercase text-on-surface">
            Limited
          </div>
        )}
      </div>
      <div className="space-y-1">
        <p className="text-on-surface font-medium text-sm">{product.name}</p>
        <p className="text-on-surface-variant text-xs font-light tracking-wide uppercase">{primaryColor}</p>
        <p className="text-on-surface text-sm mt-4">${product.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
      </div>
    </Link>
  );
}
