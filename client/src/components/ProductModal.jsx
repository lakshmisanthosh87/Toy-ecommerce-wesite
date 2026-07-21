import React, { useState } from 'react';
import { X, Check, ShieldCheck, Truck, Star, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductModal({ product, onClose }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleAdd = () => {
    addToCart(product, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      
      {/* Modal Backdrop click */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Modal Content Card */}
      <div className="neo-card bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto z-10 relative p-6 sm:p-8 rounded-[32px] border-[2.5px] border-black shadow-[10px_10px_0px_#000000]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-10 h-10 bg-white hover:bg-black hover:text-white text-black border-2 border-black rounded-full flex items-center justify-center font-bold shadow-[2px_2px_0px_#000000] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Product Image */}
          <div className="relative aspect-square bg-[#FAF7F2] rounded-2xl border-2 border-black overflow-hidden shadow-[4px_4px_0px_#000000]">
            {product.tag && (
              <span className="absolute top-4 left-4 z-10 bg-[#FFCC00] text-black px-3 py-1 rounded-full border-2 border-black font-black text-xs">
                {product.tag}
              </span>
            )}
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover" 
            />
          </div>

          {/* Details */}
          <div className="space-y-4">
            
            <div className="inline-block bg-[#FAF7F2] text-black px-3 py-1 rounded-full border border-black text-xs font-black uppercase tracking-wider">
              {product.category}
            </div>

            <h2 className="text-3xl font-black text-black font-display tracking-tight">
              {product.name}
            </h2>

            <div className="flex items-center gap-3">
              <span className="text-2xl font-black text-[#FF3B30]">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-sm font-bold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full border border-gray-300">
                {product.age}
              </span>
            </div>

            <p className="text-gray-700 text-sm font-medium leading-relaxed">
              {product.description || 'Thoughtfully crafted with eco-friendly non-toxic materials for hours of open-ended creative play.'}
            </p>

            {/* Feature Specs */}
            {product.specs && (
              <div className="bg-[#FAF7F2] p-4 rounded-xl border-2 border-black space-y-2">
                <span className="text-xs font-black text-black uppercase tracking-wider block mb-1">
                  Highlights &amp; Safety:
                </span>
                <ul className="grid grid-cols-1 gap-1.5 text-xs font-bold text-gray-800">
                  {product.specs.map((spec, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#30D158] shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Quantity & Add Button */}
            <div className="pt-2 flex items-center gap-4">
              
              {/* Quantity Selector */}
              <div className="flex items-center border-2 border-black rounded-full bg-white shadow-[2px_2px_0px_#000000] p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 font-bold"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-black text-base">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 font-bold"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Add to Bag CTA */}
              <button
                onClick={handleAdd}
                className="flex-1 neo-button-black py-3 px-6 text-base"
              >
                Add to Bag • ${(product.price * quantity).toFixed(2)}
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
