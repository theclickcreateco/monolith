import Image from "next/image";
import Link from "next/link";
import { getProducts } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export default async function Home() {
  const allProducts = await getProducts();
  const newArrivals = allProducts.filter((p) => p.tags.includes("New Arrival")).slice(0, 3);

  return (
    <main className="max-w-7xl mx-auto w-full">
      {/* Hero Section */}
      <section className="relative h-[921px] w-full px-8 mb-24 max-w-7xl mx-auto">
        <div className="w-full h-full overflow-hidden relative">
          <Image
            src="/images/leather-sneakers.jpg"
            alt="Minimalist high-end leather sneakers displayed on a sleek marble plinth"
            fill
            className="object-cover grayscale brightness-95"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
          <div className="absolute bottom-16 left-8 md:left-12 max-w-2xl z-10">
            <h1 className="font-headline text-5xl md:text-7xl font-black tracking-tighter text-white mb-8 leading-[0.9] drop-shadow-md">
              THE SILENT <br />COLLECTION
            </h1>
            <p className="text-white/80 text-base md:text-lg mb-10 max-w-md font-light leading-relaxed drop-shadow-sm">
              Architectural silhouettes crafted for the modern monolith. A study in materiality and form.
            </p>
            <Link
              href="/collections"
              className="inline-flex bg-secondary text-on-secondary px-10 py-4 font-manrope text-xs tracking-widest uppercase rounded-sm hover:bg-secondary-dim transition-all duration-500 ambient-shadow"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Editorial Narrative Section */}
      <section className="px-8 mb-48 flex flex-col md:flex-row gap-24 items-center">
        <div className="w-full md:w-5/12 aspect-[4/5] bg-surface-container-low overflow-hidden relative shadow-[0_20px_40px_rgba(50,50,50,0.04)]">
          <Image
            src="/images/silk-garment.jpg"
            alt="Abstract fashion photography of a draped beige silk garment"
            fill
            className="object-cover"
          />
        </div>
        <div className="w-full md:w-5/12">
          <span className="text-secondary font-manrope text-xs tracking-[0.3em] uppercase mb-6 block">Our Philosophy</span>
          <h2 className="font-headline text-4xl font-bold text-on-surface mb-8 tracking-tight">The Art of Reduction.</h2>
          <p className="text-on-surface-variant leading-loose mb-8">
            We believe in the power of the understated. Every piece in our archive is selected through a rigorous lens of sustainability and timelessness. Our mission is to move away from the noise of seasonal trends.
          </p>
          <Link href="/about" className="text-primary font-manrope text-xs tracking-widest uppercase border-b border-secondary pb-1 inline-block hover:text-secondary transition-colors">
            Learn More
          </Link>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="px-8 mb-48">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="font-headline text-3xl font-bold text-on-surface tracking-tight">New Arrivals</h2>
            <p className="text-on-surface-variant text-sm mt-2">Curated selections for the current season.</p>
          </div>
          <Link href="/collections" className="text-on-surface-variant text-xs tracking-widest uppercase hover:text-secondary transition-colors">
            View All Archive
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {newArrivals.map((product, idx) => (
            <div key={product.id} className={idx === 1 ? "translate-y-12" : ""}>
               <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* Feature Bento Grid */}
      <section className="px-8 mb-48">
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[800px]">
          <div className="md:col-span-2 md:row-span-2 bg-surface-container-low relative overflow-hidden group">
            <Image
              src="/images/boutique-interior.jpg"
              alt="Wide shot of a minimalist boutique interior"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-black/10 flex flex-col justify-end p-12">
              <h3 className="text-white font-headline text-4xl font-bold tracking-tighter">The flagship experience</h3>
              <p className="text-white/80 text-sm mt-4 max-w-xs">Visit our architectural space in the heart of the design district.</p>
            </div>
          </div>
          
          <div className="md:col-span-2 bg-surface-container relative overflow-hidden group">
            <Image
              src="/images/accessories-archive.jpg"
              alt="Top down view of premium leather accessories"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-1000"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="bg-white/90 backdrop-blur px-8 py-3 font-manrope text-xs tracking-widest uppercase font-bold text-on-surface">Accessories Archive</span>
            </div>
          </div>
          
          <div className="md:col-span-1 bg-surface-container-high relative overflow-hidden group">
            <Image
              src="/images/white-dress.jpg"
              alt="Editorial fashion portrait of a model"
              fill
              className="object-cover grayscale opacity-80 group-hover:opacity-100 transition-all duration-700"
            />
          </div>
          
          <div className="md:col-span-1 bg-surface-container-highest flex flex-col justify-center items-center text-center p-8">
            <p className="font-manrope text-xs tracking-widest uppercase text-secondary mb-4">Sustainability</p>
            <p className="text-on-surface font-medium text-sm leading-relaxed">Our 2024 transparency report is now live.</p>
            <Link href="#" className="mt-6 text-xs text-on-surface underline underline-offset-4 font-bold uppercase hover:text-secondary transition-colors">
              Read Report
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-surface-container-low px-8 py-32 flex flex-col items-center text-center mx-8 mb-24 rounded-sm">
        <span className="material-symbols-outlined text-4xl mb-8 text-primary/30" data-icon="auto_awesome">auto_awesome</span>
        <h2 className="font-headline text-4xl font-bold text-on-surface mb-6 tracking-tight">The Monolith Dispatch.</h2>
        <p className="text-on-surface-variant max-w-md mb-12 font-light">Join our collective to receive early access to new collections and exclusive editorial content.</p>
        <form className="w-full max-w-lg flex flex-col md:flex-row gap-4">
          <input 
            type="email" 
            placeholder="YOUR EMAIL ADDRESS"
            className="flex-grow bg-transparent border-b border-outline-variant py-4 font-manrope text-xs tracking-widest focus:ring-0 focus:border-secondary transition-colors outline-none text-on-surface placeholder:text-on-surface-variant/50" 
          />
          <button type="button" className="bg-primary text-on-primary px-12 py-4 font-manrope text-xs tracking-widest uppercase hover:bg-on-surface transition-colors duration-300">
            Subscribe
          </button>
        </form>
      </section>
    </main>
  );
}
