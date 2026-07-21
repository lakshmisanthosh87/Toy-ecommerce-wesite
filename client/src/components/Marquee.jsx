import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Marquee() {
  const items = [
    "Sustainably sourced",
    "Built to last",
    "Loved by kids",
    "Handcrafted with care",
    "Screen-free play",
    "Non-toxic materials",
    "Free shipping over $75"
  ];

  return (
    <div className="w-full bg-black text-white py-5 my-12 border-y-2 border-black overflow-hidden select-none">
      <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
        {/* Render twice for seamless loop */}
        {[...items, ...items, ...items].map((text, idx) => (
          <div key={idx} className="flex items-center gap-8 text-xl sm:text-2xl font-black tracking-tight font-display">
            <span>{text}</span>
            <Sparkles className="w-6 h-6 text-[#FFCC00] fill-[#FFCC00] shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
