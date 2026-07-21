import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { Search, Filter, Sparkles } from 'lucide-react';

export const INITIAL_PRODUCTS = [
  {
    id: 'toy-1',
    name: 'Blockworks Racer',
    price: 42.00,
    category: 'Rolling Wheels',
    age: 'Ages 3+ yrs',
    tag: 'BEST SELLER',
    image: '/images/racer.png',
    description: 'Smooth-rolling handcrafted wooden racer car built with non-toxic water-based paints and solid beechwood.',
    specs: ['100% Solid Beechwood', 'Non-toxic paint', 'Smooth rubber wheels', 'ASTM F963 Safety Certified']
  },
  {
    id: 'toy-2',
    name: 'Herd of Elephants',
    price: 28.00,
    category: 'Learn & Build',
    age: 'Ages 1+ yrs',
    tag: 'NEW',
    image: '/images/elephants.png',
    description: 'Vibrant wooden elephant stacking blocks designed to foster spatial reasoning and hand-eye coordination.',
    specs: ['Set of 5 nesting elephants', 'Organic maple finish', 'Rounded child-safe edges', 'Plastic-free packaging']
  },
  {
    id: 'toy-3',
    name: 'Cuddle Crew Plushies',
    price: 34.00,
    category: 'Plush & Soft',
    age: 'Ages 0+ yrs',
    tag: 'SOFT & SAFE',
    image: '/images/plush.png',
    description: 'Ultra-soft hypoallergenic plush bear stuffed with 100% recycled organic cotton fiber.',
    specs: ['Hypoallergenic fabric', 'Machine washable', 'Stitched safety eyes', 'Sustainable fill']
  },
  {
    id: 'toy-4',
    name: 'Cobalt Cruiser',
    price: 39.00,
    category: 'Rolling Wheels',
    age: 'Ages 4+ yrs',
    tag: 'RETRO',
    image: '/images/racer.png',
    description: 'Classic vintage-inspired race car model crafted with durable aluminum trim and solid timber.',
    specs: ['Vintage design', 'Real rubber tires', 'Hand-polished varnish', 'Heirloom quality']
  },
  {
    id: 'toy-5',
    name: 'Rainbow Arch Stacker',
    price: 32.00,
    category: 'Wooden Toys',
    age: 'Ages 2+ yrs',
    tag: 'CREATIVE',
    image: '/images/elephants.png',
    description: 'Open-ended rainbow arches for building bridges, tunnels, and imaginative structures.',
    specs: ['7 Arches', 'Linden wood', 'Non-toxic stain', 'Open-ended play']
  },
  {
    id: 'toy-6',
    name: 'Cozy Forest Bear',
    price: 29.00,
    category: 'Plush & Soft',
    age: 'Ages 0+ yrs',
    tag: 'FAVORITE',
    image: '/images/plush.png',
    description: 'Adorable pocket-sized plush bear companion for toddlers and bedtime stories.',
    specs: ['Super soft fleece', 'Embroidered details', '10" tall', 'Handmade quality']
  }
];

export default function ProductGrid({ activeCategory, onSelectCategory, onQuickView, products = INITIAL_PRODUCTS }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('All');

  const categories = ['All', 'Wooden Toys', 'Plush & Soft', 'Rolling Wheels', 'Learn & Build'];

  const filteredProducts = products.filter(product => {
    const matchesCategory = 
      selectedTab === 'All' && activeCategory === 'All' 
        ? true 
        : selectedTab !== 'All' 
          ? product.category === selectedTab 
          : product.category === activeCategory;

    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12" id="shop">
      
      {/* Header & Sub-label */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <span className="text-xs font-black text-[#FF3B30] uppercase tracking-widest block mb-2 font-display">
            THE COLLECTION
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-black tracking-tight font-display">
            Best-loved <span className="text-black">playthings</span>
          </h2>
        </div>

        {/* View all button / Count */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => { setSelectedTab('All'); onSelectCategory('All'); }}
            className="neo-button-outline py-2.5 px-6 text-sm font-bold"
          >
            View all {products.length} toys
          </button>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b-2 border-gray-200">
        
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
          {categories.map((tab) => {
            const isActive = (selectedTab === tab && activeCategory === 'All') || activeCategory === tab;
            return (
              <button
                key={tab}
                onClick={() => {
                  setSelectedTab(tab);
                  onSelectCategory(tab);
                }}
                className={`px-4 py-2 rounded-full border-2 border-black font-extrabold text-sm transition-all cursor-pointer shadow-[2px_2px_0px_#000000] ${
                  isActive 
                    ? 'bg-black text-white' 
                    : 'bg-white text-black hover:bg-[#FAF7F2]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search toys..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border-2 border-black rounded-full text-sm font-bold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black shadow-[2px_2px_0px_#000000]"
          />
        </div>

      </div>

      {/* Product Cards Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
          ))}
        </div>
      ) : (
        <div className="neo-card bg-white p-12 text-center my-8 max-w-lg mx-auto">
          <Sparkles className="w-12 h-12 text-[#FFCC00] mx-auto mb-4" />
          <h3 className="text-2xl font-black text-black font-display mb-2">No toys found</h3>
          <p className="text-gray-600 font-medium mb-6">Try searching for a different term or select another category shelf.</p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedTab('All'); onSelectCategory('All'); }}
            className="neo-button-black text-sm"
          >
            Clear Filters
          </button>
        </div>
      )}

    </section>
  );
}
