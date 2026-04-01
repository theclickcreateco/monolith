'use client';

import { useState, useEffect } from 'react';

export default function AppPopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hasSeen = localStorage.getItem('monolith_seen_popup');
    if (!hasSeen) {
      const timer = setTimeout(() => {
        setShow(true);
        localStorage.setItem('monolith_seen_popup', 'true');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-inverse-surface/40 backdrop-blur-sm p-4 animate-in fade-in duration-500">
      <div className="bg-surface p-10 md:p-12 max-w-lg w-full ambient-shadow relative border border-outline-variant/30 animate-in zoom-in-95 duration-500">
        <button 
          onClick={() => setShow(false)} 
          className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>
        <span className="text-secondary font-manrope text-[10px] tracking-[0.3em] uppercase mb-4 block font-bold">Project Notice</span>
        <h3 className="font-headline text-2xl font-bold text-on-surface mb-6 uppercase tracking-tighter">Archive Sample</h3>
        <p className="text-on-surface-variant leading-relaxed text-sm">
          This is a sample work of the actual project which is delivered successfully, created and developed by <span className="font-bold text-on-surface">The Click & Create Co</span>, a CINORIUM company.
        </p>
        <button 
          onClick={() => setShow(false)} 
          className="mt-8 bg-primary text-on-primary px-8 py-3 w-full font-manrope text-xs font-bold tracking-widest uppercase hover:bg-on-surface transition-colors duration-300 cursor-pointer"
        >
          Acknowledge
        </button>
      </div>
    </div>
  );
}
