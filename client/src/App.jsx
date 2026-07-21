import React, { useState, useEffect } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import CategoryShelves from './components/CategoryShelves';
import ProductGrid, { INITIAL_PRODUCTS } from './components/ProductGrid';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import OurStory from './components/OurStory';
import Reviews from './components/Reviews';
import Footer from './components/Footer';

function MainApp() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeSection, setActiveSection] = useState('hero');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const { toastMessage } = useCart();

  // Fetch products from Express backend API if available, fallback to mock data
  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          setProducts(data);
        }
      })
      .catch(err => {
        console.log('Backend API not active, using embedded seed products');
      });
  }, []);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-black font-sans antialiased relative selection:bg-[#FFCC00] selection:text-black">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 neo-card bg-[#FFCC00] text-black px-6 py-3 border-2 border-black shadow-[4px_4px_0px_#000000] font-black text-sm rounded-2xl flex items-center gap-2 animate-bounce">
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Floating Navbar */}
      <Navbar 
        activeSection={activeSection} 
        onNavigate={scrollToSection} 
      />

      {/* Hero Banner */}
      <Hero 
        onShopClick={() => scrollToSection('shop')} 
        onStoryClick={() => scrollToSection('story')} 
      />

      {/* Marquee Ticker */}
      <Marquee />

      {/* Shop by Shelf Category Grid */}
      <CategoryShelves 
        activeCategory={activeCategory} 
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          scrollToSection('shop');
        }} 
      />

      {/* Product Showcase */}
      <ProductGrid 
        products={products}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onQuickView={(prod) => setQuickViewProduct(prod)}
      />

      {/* Our Story & Values */}
      <OurStory />

      {/* Reviews & Testimonials */}
      <Reviews />

      {/* Footer */}
      <Footer />

      {/* Quick View Product Modal */}
      {quickViewProduct && (
        <ProductModal 
          product={quickViewProduct} 
          onClose={() => setQuickViewProduct(null)} 
        />
      )}

      {/* Shopping Bag Cart Drawer */}
      <CartDrawer />

    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <MainApp />
    </CartProvider>
  );
}
