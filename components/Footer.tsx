import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full mt-24 bg-surface-container-low">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 py-20 w-full max-w-7xl mx-auto">
        <div className="col-span-1">
          <Link href="/" className="text-lg font-bold tracking-tighter text-on-surface font-headline mb-6 block uppercase">
            MONOLITH
          </Link>
          <p className="font-manrope text-xs leading-relaxed text-on-surface-variant uppercase tracking-wider">
            Curating the intersection of architectural form and sustainable luxury since 2018.
          </p>
        </div>
        
        <div className="col-span-1 space-y-4">
          <h4 className="font-manrope text-xs tracking-widest uppercase font-bold text-on-surface">Company</h4>
          <div className="flex flex-col space-y-3">
            <Link href="#" className="font-manrope text-xs tracking-widest uppercase text-on-surface-variant hover:text-secondary transition-all justify-start inline-block w-max">Sustainability</Link>
            <Link href="#" className="font-manrope text-xs tracking-widest uppercase text-on-surface-variant hover:text-secondary transition-all justify-start inline-block w-max">Contact</Link>
            <Link href="#" className="font-manrope text-xs tracking-widest uppercase text-on-surface-variant hover:text-secondary transition-all justify-start inline-block w-max">Privacy</Link>
          </div>
        </div>
        
        <div className="col-span-1 space-y-4">
          <h4 className="font-manrope text-xs tracking-widest uppercase font-bold text-on-surface">Support</h4>
          <div className="flex flex-col space-y-3">
            <Link href="#" className="font-manrope text-xs tracking-widest uppercase text-on-surface-variant hover:text-secondary transition-all justify-start inline-block w-max">Shipping</Link>
            <Link href="#" className="font-manrope text-xs tracking-widest uppercase text-on-surface-variant hover:text-secondary transition-all justify-start inline-block w-max">Returns</Link>
          </div>
        </div>
        
        <div className="col-span-1 space-y-4">
          <h4 className="font-manrope text-xs tracking-widest uppercase font-bold text-on-surface">Follow</h4>
          <div className="flex flex-col space-y-3">
             <Link href="#" className="font-manrope text-xs tracking-widest uppercase text-on-surface-variant hover:text-secondary transition-all justify-start inline-block w-max">Instagram</Link>
             <Link href="#" className="font-manrope text-xs tracking-widest uppercase text-on-surface-variant hover:text-secondary transition-all justify-start inline-block w-max">Vimeo</Link>
             <Link href="#" className="font-manrope text-xs tracking-widest uppercase text-on-surface-variant hover:text-secondary transition-all justify-start inline-block w-max">Editorial</Link>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-12 py-8 border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-manrope text-[10px] tracking-widest uppercase text-on-surface-variant">© {new Date().getFullYear()} MONOLITH EDITORIAL. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-6">
          <span className="material-symbols-outlined text-sm text-on-surface-variant" data-icon="public">public</span>
        </div>
      </div>
    </footer>
  );
}
