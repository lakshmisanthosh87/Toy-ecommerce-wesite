import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function CategoryShelves({ activeCategory, onSelectCategory }) {
  const categories = [
    {
      id: 'wooden',
      title: 'Wooden Toys',
      count: '48 TOYS',
      color: 'bg-[#FFCC00]',
      textColor: 'text-black',
      hoverBorder: 'hover:border-[#FFCC00]'
    },
    {
      id: 'plush',
      title: 'Plush & Soft',
      count: '32 TOYS',
      color: 'bg-[#FF3B30]',
      textColor: 'text-white',
      hoverBorder: 'hover:border-[#FF3B30]'
    },
    {
      id: 'wheels',
      title: 'Rolling Wheels',
      count: '24 TOYS',
      color: 'bg-[#0A84FF]',
      textColor: 'text-white',
      hoverBorder: 'hover:border-[#0A84FF]'
    },
    {
      id: 'learn',
      title: 'Learn & Build',
      count: '56 TOYS',
      color: 'bg-[#30D158]',
      textColor: 'text-black',
      hoverBorder: 'hover:border-[#30D158]'
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-10" id="categories">
      {/* Title */}
      <h2 className="text-4xl sm:text-5xl font-black text-black tracking-tight mb-8 font-display">
        Shop by <span className="text-[#0A84FF]">shelf</span>
      </h2>

      {/* Grid of Shelves */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => {
          const isSelected = activeCategory === cat.title;
          return (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.title)}
              className={`neo-card bg-white p-7 relative cursor-pointer overflow-hidden flex flex-col justify-between min-h-[220px] transition-all duration-200 ${
                isSelected 
                  ? 'ring-4 ring-black transform -translate-y-1 shadow-[8px_8px_0px_#000000]' 
                  : 'hover:-translate-y-1 hover:shadow-[6px_6px_0px_#000000]'
              }`}
            >
              {/* Top Row: Toy count & Colored Corner Badge */}
              <div className="flex items-start justify-between z-10">
                <span className="text-xs font-black text-gray-500 tracking-wider uppercase">
                  {cat.count}
                </span>

                {/* Corner Badge */}
                <div className={`w-14 h-14 ${cat.color} ${cat.textColor} rounded-full border-2 border-black flex items-center justify-center -mr-2 -mt-2 shadow-[2px_2px_0px_#000000] transition-transform duration-300 hover:rotate-12`}>
                  <ArrowUpRight className="w-6 h-6 stroke-[3]" />
                </div>
              </div>

              {/* Bottom Row: Category Name */}
              <div className="pt-8 z-10">
                <h3 className="text-2xl font-black text-black tracking-tight group-hover:underline">
                  {cat.title}
                </h3>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
