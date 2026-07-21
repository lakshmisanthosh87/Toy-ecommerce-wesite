import React from 'react';
import { ArrowRight, Star, ShieldCheck, Truck, Sparkles } from 'lucide-react';

export default function Hero({ onShopClick, onStoryClick }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-6 md:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Headline & Action Controls */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Handcrafted Badge */}
          <div className="inline-flex items-center gap-2 bg-[#FFCC00] text-black px-4 py-1.5 rounded-full border-2 border-black font-black text-xs sm:text-sm tracking-wider uppercase shadow-[3px_3px_0px_#000000]">
            <Star className="w-4 h-4 fill-black text-black" />
            <span>Handcrafted Since 2014</span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[76px] font-black text-black tracking-tight leading-[1.02] font-display">
            Toys that <br />
            <span className="text-[#FF3B30] relative inline-block">
              spark big
            </span> <br />
            imaginations
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-gray-700 font-medium max-w-xl leading-relaxed">
            Beautifully made wooden and plush toys designed to be played with, passed down, and loved for generations. Screen-free, worry-free.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button 
              onClick={onShopClick}
              className="neo-button-black text-base px-8 py-4 cursor-pointer"
            >
              <span>Shop the collection</span>
              <ArrowRight className="w-5 h-5 ml-1" />
            </button>

            <button 
              onClick={onStoryClick}
              className="neo-button-outline text-base px-8 py-4 cursor-pointer"
            >
              Our story
            </button>
          </div>

          {/* Customer Rating Proof */}
          <div className="flex items-center gap-3 pt-4 border-t border-gray-300 max-w-md">
            <div className="flex text-[#FFCC00]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current text-[#FFCC00]" />
              ))}
            </div>
            <div className="text-sm font-extrabold text-black">
              4.9/5 <span className="font-medium text-gray-600">· 12,000+ happy families</span>
            </div>
          </div>

        </div>

        {/* Right Column: Hero Visual Container */}
        <div className="lg:col-span-5 relative">
          
          {/* Floating Tag: FREE SHIPPING Top Right */}
          <div className="absolute -top-4 -right-2 z-20 bg-[#FFCC00] text-black px-4 py-2 rounded-full border-2 border-black font-extrabold text-xs tracking-wider shadow-[3px_3px_0px_#000000] rotate-3 hover:rotate-0 transition-transform">
            FREE SHIPPING
          </div>

          {/* Main Hero Card Container */}
          <div className="neo-card overflow-hidden bg-white relative rounded-[32px] border-[2.5px] border-black shadow-[6px_6px_0px_#000000]">
            <img 
              src="/images/hero.png" 
              alt="Child playing with wooden toys"
              className="w-full h-[380px] sm:h-[450px] object-cover hover:scale-105 transition-transform duration-500" 
            />

            {/* Floating Tag: 100% NON-TOXIC WOOD Bottom Left */}
            <div className="absolute bottom-6 left-6 z-20 bg-[#30D158] text-black px-5 py-2.5 rounded-2xl border-2 border-black font-black text-xs tracking-wider shadow-[3px_3px_0px_#000000]">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-black" />
                <span>100% NON-TOXIC WOOD</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
