import React from 'react';
import { Plus, Check, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, onQuickView }) {
  const { addToCart, cartItems } = useCart();
  const isInCart = cartItems.some(item => item.id === product.id);

  return (
    <div className="neo-card bg-white overflow-hidden flex flex-col justify-between group shadow-[5px_5px_0px_#000000] border-[2.5px] border-black rounded-[28px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[7px_7px_0px_#000000]">
      {/* Top Media Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F5F2EC] border-b-[2.5px] border-black">
        {/* Status Tag Pill Top Left */}
        {product.tag && (
          <div className="absolute top-4 left-4 z-10 bg-white text-black px-3 py-1 rounded-full border-2 border-black font-black text-xs uppercase tracking-wider shadow-[2px_2px_0px_#000000]">
            {product.tag}
          </div>
        )}

        {/* Quick View Button on Hover */}
        <button
          onClick={() => onQuickView(product)}
          className="absolute top-4 right-4 z-10 bg-white hover:bg-black hover:text-white text-black w-9 h-9 rounded-full border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_#000000] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
          title="Quick View"
        >
          <Eye className="w-4 h-4" />
        </button>

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Product Information */}
      <div className="p-6 flex items-center justify-between gap-4 bg-white">
        <div>
          <h3 
            onClick={() => onQuickView(product)}
            className="text-xl font-black text-black tracking-tight font-display hover:text-[#FF3B30] cursor-pointer transition-colors"
          >
            {product.name}
          </h3>
          <p className="text-sm font-bold text-gray-600 mt-1">
            ${product.price.toFixed(2)} <span className="font-medium text-gray-400">· {product.age}</span>
          </p>
        </div>

        {/* Black Add to Bag Circular Plus Button */}
        <button
          onClick={() => addToCart(product)}
          className={`w-12 h-12 rounded-full border-2 border-black flex items-center justify-center shrink-0 transition-all cursor-pointer shadow-[2px_2px_0px_#000000] ${
            isInCart 
              ? 'bg-[#30D158] text-black hover:bg-[#28b84d]' 
              : 'bg-black text-white hover:bg-[#FF3B30] hover:border-black'
          }`}
          title="Add to Bag"
        >
          {isInCart ? <Check className="w-5 h-5 stroke-[3]" /> : <Plus className="w-6 h-6 stroke-[3]" />}
        </button>
      </div>
    </div>
  );
}
