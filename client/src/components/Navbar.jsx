import React from 'react';
import { ShoppingBag, Grid, Sparkles, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar({ activeSection, onNavigate }) {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <header className="sticky top-4 z-40 px-4 sm:px-8 mb-8 max-w-7xl mx-auto">
      <nav 
        className="neo-card bg-white px-5 py-3 flex items-center justify-between shadow-[4px_4px_0px_#000000] border-[2.5px] border-black rounded-full"
        style={{ borderRadius: '9999px' }}
      >
        {/* Brand Logo */}
        <a 
          href="#"
          onClick={(e) => { e.preventDefault(); onNavigate('hero'); }}
          className="flex items-center gap-2.5 font-extrabold text-xl tracking-tight hover:opacity-90 transition-opacity"
        >
          <div className="w-9 h-9 bg-[#FF3B30] border-2 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0px_#000000] text-white">
            <Grid className="w-5 h-5 fill-current" />
          </div>
          <span className="font-extrabold text-gray-900 text-lg sm:text-xl font-display">
            Bloom<span className="text-[#FF3B30]">&amp;</span>Blocks
          </span>
        </a>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 font-bold text-sm tracking-wide text-gray-800">
          <button 
            onClick={() => onNavigate('products')}
            className={`hover:text-[#FF3B30] transition-colors py-1 cursor-pointer ${activeSection === 'products' ? 'text-[#FF3B30] border-b-2 border-black' : ''}`}
          >
            Shop
          </button>
          <button 
            onClick={() => onNavigate('categories')}
            className="hover:text-[#0A84FF] transition-colors py-1 cursor-pointer"
          >
            Collections
          </button>
          <button 
            onClick={() => onNavigate('story')}
            className="hover:text-[#30D158] transition-colors py-1 cursor-pointer"
          >
            Our Story
          </button>
          <button 
            onClick={() => onNavigate('reviews')}
            className="hover:text-[#FFCC00] transition-colors py-1 cursor-pointer"
          >
            Reviews
          </button>
        </div>

        {/* Right Action: Bag Button */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="bg-black text-white px-4 py-2 rounded-full border-2 border-black font-extrabold flex items-center gap-2 hover:bg-neutral-800 transition-all shadow-[2px_2px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span className="text-sm font-semibold">Bag</span>
          <span className="bg-[#FFCC00] text-black w-6 h-6 rounded-full flex items-center justify-center text-xs font-black border border-black ml-0.5">
            {totalItems}
          </span>
        </button>
      </nav>
    </header>
  );
}
