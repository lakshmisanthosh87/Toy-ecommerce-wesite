import React, { useState } from 'react';
import { Grid, ArrowRight, Heart } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-black text-white mt-20 border-t-4 border-black pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Top Footer Banner / Newsletter */}
        <div className="neo-card bg-[#FFCC00] text-black p-8 sm:p-12 mb-16 border-[2.5px] border-black shadow-[6px_6px_0px_#FFFFFF] rounded-[32px] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-3xl sm:text-4xl font-black font-display tracking-tight">
              Get 15% off your first order
            </h3>
            <p className="font-bold text-gray-800 text-sm sm:text-base">
              Join the Bloom&amp;Blocks family for new toy drops &amp; play ideas!
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full md:w-auto flex flex-col sm:flex-row gap-3">
            {subscribed ? (
              <div className="bg-white text-black font-black px-6 py-3 rounded-full border-2 border-black">
                🎉 Thanks for subscribing!
              </div>
            ) : (
              <>
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-5 py-3 rounded-full border-2 border-black bg-white text-black text-sm font-bold placeholder-gray-400 focus:outline-none shadow-[2px_2px_0px_#000000]"
                />
                <button
                  type="submit"
                  className="neo-button-black py-3 px-6 text-sm shrink-0"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
          </form>
        </div>

        {/* Links & Brand Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-neutral-800">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-[#FF3B30] border border-white rounded-lg flex items-center justify-center text-white">
                <Grid className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-xl tracking-tight font-display text-white">
                Bloom<span className="text-[#FF3B30]">&amp;</span>Blocks
              </span>
            </div>
            <p className="text-gray-400 text-sm font-medium leading-relaxed">
              Beautifully designed wooden &amp; plush toys built to spark big imaginations.
            </p>
          </div>

          <div>
            <h4 className="font-black text-[#FFCC00] text-sm uppercase tracking-wider mb-4 font-display">
              Shop Collections
            </h4>
            <ul className="space-y-2 text-sm font-bold text-gray-300">
              <li><a href="#shop" className="hover:text-white transition-colors">Wooden Toys</a></li>
              <li><a href="#shop" className="hover:text-white transition-colors">Plush &amp; Soft</a></li>
              <li><a href="#shop" className="hover:text-white transition-colors">Rolling Wheels</a></li>
              <li><a href="#shop" className="hover:text-white transition-colors">Learn &amp; Build</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-[#30D158] text-sm uppercase tracking-wider mb-4 font-display">
              About Us
            </h4>
            <ul className="space-y-2 text-sm font-bold text-gray-300">
              <li><a href="#story" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#story" className="hover:text-white transition-colors">Sustainability</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Parent Reviews</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Safety Standard</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-[#0A84FF] text-sm uppercase tracking-wider mb-4 font-display">
              Help &amp; Support
            </h4>
            <ul className="space-y-2 text-sm font-bold text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Shipping &amp; Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Care Instructions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Support</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold text-gray-500">
          <p>© {new Date().getFullYear()} Bloom&amp;Blocks Inc. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-[#FF3B30] fill-current" />
            <span>for little dreamers</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
