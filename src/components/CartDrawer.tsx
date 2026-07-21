import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ShieldCheck, Ticket, Check } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  setCurrentView: (view: string) => void;
  setPromoDiscount: (discount: number) => void;
  promoDiscount: number;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  updateQuantity,
  removeFromCart,
  setCurrentView,
  setPromoDiscount,
  promoDiscount
}: CartDrawerProps) {
  const [couponCode, setCouponCode] = useState('');
  const [couponStatus, setCouponStatus] = useState<'idle' | 'success' | 'error'>('idle');

  if (!isOpen) return null;

  // Pricing calculations
  const subtotal = cart.reduce((acc, item) => acc + item.variant.price * item.quantity, 0);
  const shippingThreshold = 1500;
  const shippingRemaining = Math.max(0, shippingThreshold - subtotal);
  const freeShippingUnlocked = subtotal >= shippingThreshold;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === 'POCKET10') {
      setPromoDiscount(0.1); // 10% Off
      setCouponStatus('success');
    } else {
      setCouponStatus('error');
    }
  };

  const discountAmount = subtotal * promoDiscount;
  const shippingCost = freeShippingUnlocked ? 0 : subtotal > 0 ? 99 : 0;
  const finalTotal = subtotal - discountAmount + shippingCost;

  const handleCheckoutClick = () => {
    onClose();
    setCurrentView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-overlay">
      {/* Dimmed backdrop */}
      <div 
        onClick={onClose} 
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs transition-opacity duration-300"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        {/* Main Sliding Drawer Container */}
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between" id="cart-drawer-container">
          
          {/* Drawer Header */}
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-slate-900" />
              <h2 className="text-base font-bold text-slate-900">Your Cart</h2>
              <span className="bg-slate-100 text-slate-700 text-xs font-bold px-2 py-0.5 rounded-full">
                {cart.reduce((acc, x) => acc + x.quantity, 0)}
              </span>
            </div>
            <button 
              onClick={onClose} 
              className="p-2 text-slate-400 hover:text-slate-900 rounded-full cursor-pointer transition"
              id="btn-close-cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Contents */}
          <div className="flex-1 overflow-y-auto px-5 py-4 custom-scrollbar flex flex-col gap-5">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center py-20 gap-4 flex-1">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Your cart is empty</h3>
                <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                  Add some high-performance pocket-sized RC cars to get started with your desktop drift Grand Prix!
                </p>
                <button
                  onClick={() => { onClose(); setCurrentView('collection'); }}
                  className="mt-2 px-6 py-2.5 bg-slate-900 hover:bg-orange-600 text-white rounded-xl text-xs font-bold tracking-wider uppercase transition-colors"
                >
                  Browse Store
                </button>
              </div>
            ) : (
              <>
                {/* Dynamic Free Shipping Progress Bar */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col gap-2 text-left" id="shipping-progress">
                  <div className="text-xs font-bold text-slate-800">
                    {freeShippingUnlocked ? (
                      <span className="text-emerald-600 flex items-center gap-1.5">
                        🎉 CONGRATULATIONS! YOU UNLOCKED FREE SHIPPING!
                      </span>
                    ) : (
                      <span>
                        Add <strong className="font-mono text-orange-600">₹{shippingRemaining.toLocaleString('en-IN')}</strong> more for <strong className="text-orange-600">FREE SHIPPING!</strong>
                      </span>
                    )}
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${freeShippingUnlocked ? 'bg-emerald-500' : 'bg-orange-600'}`}
                      style={{ width: `${Math.min(100, (subtotal / shippingThreshold) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* List of Line Items */}
                <div className="flex flex-col gap-4" id="cart-item-list">
                  {cart.map((item) => (
                    <div 
                      key={`${item.product.id}-${item.variant.id}`} 
                      className="flex gap-3.5 pb-4 border-b border-slate-100 items-start text-left"
                    >
                      {/* Product Thumbnail */}
                      <img 
                        src={item.product.images[0]} 
                        alt={item.product.title} 
                        className="w-16 h-16 rounded-lg object-cover bg-slate-50 border border-slate-100 shrink-0"
                        referrerPolicy="no-referrer"
                      />

                      {/* Product Details & Editors */}
                      <div className="flex-1 flex flex-col gap-1.5">
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 leading-snug line-clamp-1">{item.product.title}</h4>
                          <span className="text-[10px] text-slate-400 font-semibold uppercase">{item.variant.options['Package'] ? `${item.variant.options['Color']} / ${item.variant.options['Package']}` : item.variant.name}</span>
                        </div>

                        {/* Price & Quantity Adjuster */}
                        <div className="flex items-center justify-between gap-2 mt-1">
                          <div className="flex items-center border border-slate-200 rounded-lg h-7 overflow-hidden">
                            <button 
                              onClick={() => updateQuantity(item.product.id, item.variant.id, item.quantity - 1)}
                              className="px-2 text-slate-500 hover:bg-slate-50 h-full flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-bold text-slate-950 font-mono select-none">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.product.id, item.variant.id, item.quantity + 1)}
                              className="px-2 text-slate-500 hover:bg-slate-50 h-full flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-950 font-mono">
                              ₹{(item.variant.price * item.quantity).toLocaleString('en-IN')}
                            </span>
                            <button 
                              onClick={() => removeFromCart(item.product.id, item.variant.id)}
                              className="p-1.5 text-slate-400 hover:text-orange-500 rounded transition cursor-pointer"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Drawer Footer & Checkout Action */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-slate-100 bg-slate-50 flex flex-col gap-4 text-left">
              {/* Promo Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Promo Code (POCKET10)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-orange-600 text-slate-800 font-semibold"
                />
                <button 
                  type="submit" 
                  className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold uppercase cursor-pointer flex items-center gap-1 shrink-0"
                >
                  {couponStatus === 'success' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Ticket className="w-3.5 h-3.5 text-orange-500" />}
                  <span>Apply</span>
                </button>
              </form>
              
              {couponStatus === 'success' && (
                <span className="text-[11px] text-emerald-600 font-bold">✓ Coupon POCKET10 applied! 10% Discount active.</span>
              )}
              {couponStatus === 'error' && (
                <span className="text-[11px] text-orange-600 font-bold">❌ Invalid coupon code. Try POCKET10!</span>
              )}

              {/* Subtotal & Breakdown */}
              <div className="flex flex-col gap-1.5 text-xs font-semibold text-slate-600 border-b border-slate-200 pb-3">
                <div className="flex justify-between items-center">
                  <span>Cart Subtotal</span>
                  <span className="font-mono text-slate-950">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {promoDiscount > 0 && (
                  <div className="flex justify-between items-center text-emerald-600">
                    <span>Discount (10% Off)</span>
                    <span className="font-mono">-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span>Shipping Cost</span>
                  <span className="font-mono text-slate-950">
                    {freeShippingUnlocked ? 'FREE' : `₹${shippingCost.toLocaleString('en-IN')}`}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm font-bold text-slate-950 pt-1.5">
                  <span>Estimated Total</span>
                  <span className="font-mono">₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Core CTA */}
              <button
                onClick={handleCheckoutClick}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3.5 px-6 rounded-xl text-sm font-bold tracking-wide uppercase transition-colors duration-200 flex items-center justify-center gap-2 shadow-lg shadow-orange-600/10 cursor-pointer"
                id="btn-drawer-checkout"
              >
                <ShieldCheck className="w-4.5 h-4.5" />
                <span>SECURE CHECKOUT NOW</span>
              </button>

              <div className="flex items-center justify-center gap-1 text-[10px] text-slate-400 font-semibold">
                <span>✓ Verified Secure checkout with Shopify SSL encryption</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
