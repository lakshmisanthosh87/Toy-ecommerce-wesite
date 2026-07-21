import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, Truck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import confetti from 'canvas-confetti';

export default function CartDrawer() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    subtotal,
    freeShippingThreshold,
    shippingRemaining,
    isFreeShipping,
    isCartOpen,
    setIsCartOpen
  } = useCart();

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutSuccess(true);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 }
      });
      setTimeout(() => {
        clearCart();
        setCheckoutSuccess(false);
        setIsCartOpen(false);
      }, 3000);
    }, 1200);
  };

  const shippingCost = isFreeShipping ? 0 : 5.99;
  const finalTotal = subtotal + shippingCost;
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={() => setIsCartOpen(false)}></div>

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l-[3px] border-black shadow-[20px_0px_0px_rgba(0,0,0,0.1)] flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 border-b-2 border-black flex items-center justify-between bg-[#FAF7F2]">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-6 h-6 text-black" />
              <h2 className="text-2xl font-black text-black font-display tracking-tight">
                Your Bag
              </h2>
              <span className="bg-[#FFCC00] text-black px-2.5 py-0.5 rounded-full border border-black text-xs font-black">
                {totalItems}
              </span>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="w-9 h-9 bg-white border-2 border-black rounded-full flex items-center justify-center font-black hover:bg-black hover:text-white transition-colors cursor-pointer shadow-[2px_2px_0px_#000000]"
            >
              <X className="w-5 h-5 stroke-[3]" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="bg-[#FFCC00] p-4 border-b-2 border-black">
            <div className="flex items-center justify-between text-xs font-black text-black uppercase tracking-wider mb-2">
              <div className="flex items-center gap-1.5">
                <Truck className="w-4 h-4" />
                <span>
                  {isFreeShipping 
                    ? "🎉 You've unlocked FREE Shipping!" 
                    : `Add $${shippingRemaining.toFixed(2)} more for FREE Shipping`}
                </span>
              </div>
              <span>{Math.round(progressPercent)}%</span>
            </div>
            <div className="w-full bg-white h-3 rounded-full border border-black overflow-hidden">
              <div 
                className="bg-[#30D158] h-full transition-all duration-300" 
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>

          {/* Cart Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {checkoutSuccess ? (
              <div className="py-16 text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-[#30D158] mx-auto animate-bounce" />
                <h3 className="text-3xl font-black font-display">Order Confirmed!</h3>
                <p className="text-gray-600 font-bold text-sm">
                  Thank you for shopping at Bloom&amp;Blocks. Your toys will be crafted &amp; shipped shortly!
                </p>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 bg-[#FAF7F2] border-2 border-black rounded-full flex items-center justify-center mx-auto shadow-[3px_3px_0px_#000000]">
                  <ShoppingBag className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-black font-display">Your bag is empty</h3>
                <p className="text-gray-500 font-medium text-sm">
                  Looks like you haven't added any handcrafted toys yet!
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="neo-button-black text-sm"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="neo-card bg-white p-4 flex gap-4 items-center justify-between border-2 border-black shadow-[3px_3px_0px_#000000] rounded-2xl"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-xl border border-black bg-[#FAF7F2] shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="font-black text-black text-base truncate font-display">
                      {item.name}
                    </h4>
                    <p className="text-xs font-bold text-gray-500">
                      ${item.price.toFixed(2)}
                    </p>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center border border-black rounded-full bg-white p-0.5 text-xs font-bold">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-5 h-5 rounded-full flex items-center justify-center hover:bg-gray-200"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center font-black">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-5 h-5 rounded-full flex items-center justify-center hover:bg-gray-200"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <span className="font-black text-black text-base">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-[#FF3B30] transition-colors p-1"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary */}
          {!checkoutSuccess && cartItems.length > 0 && (
            <div className="p-6 border-t-2 border-black bg-[#FAF7F2] space-y-4">
              <div className="space-y-2 text-sm font-bold">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="text-black font-black">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="text-black font-black">
                    {isFreeShipping ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-black text-black pt-2 border-t border-gray-300">
                  <span>Total</span>
                  <span className="text-[#FF3B30] font-display text-xl">${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full neo-button-black py-4 text-base font-extrabold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isCheckingOut ? (
                  <span>Processing Order...</span>
                ) : (
                  <>
                    <span>Checkout Now</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
