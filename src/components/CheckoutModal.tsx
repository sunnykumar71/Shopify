import React, { useState } from 'react';
import { ShoppingBag, ArrowLeft, ShieldCheck, CheckCircle2, Copy, ExternalLink, CreditCard, Truck } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  cart: CartItem[];
  promoDiscount: number;
  clearCart: () => void;
  setCurrentView: (view: string) => void;
}

export default function CheckoutModal({
  cart,
  promoDiscount,
  clearCart,
  setCurrentView
}: CheckoutModalProps) {
  // Wizard steps: 'details' | 'success'
  const [step, setStep] = useState<'details' | 'success'>('details');

  // Checkout Form State
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  
  // Card Details State
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Receipt Order Stats
  const [orderId, setOrderId] = useState('');
  const [customerName, setCustomerName] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + item.variant.price * item.quantity, 0);
  const discountAmount = subtotal * promoDiscount;
  const freeShippingUnlocked = subtotal >= 1500;
  const shippingCost = freeShippingUnlocked ? 0 : subtotal > 0 ? 99 : 0;
  const finalTotal = subtotal - discountAmount + shippingCost;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !firstName || !lastName || !address || !city || !postalCode) {
      alert('Please fill out all required shipping fields.');
      return;
    }

    // Generate receipt values
    const randomId = `#POCKET-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(randomId);
    setCustomerName(`${firstName} ${lastName}`);
    setStep('success');
  };

  const handleFinishCheckout = () => {
    clearCart();
    setCurrentView('collection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (step === 'success') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-left" id="checkout-success-view">
        <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-xl flex flex-col gap-6 items-center text-center">
          
          {/* Animated checkmark */}
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 animate-pulse">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="flex flex-col gap-1.5">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-950">THANK YOU FOR YOUR ORDER!</h2>
            <p className="text-sm text-slate-500">Your pocket RC adventures are about to begin.</p>
          </div>

          {/* Receipt Info Panel */}
          <div className="w-full bg-slate-50 rounded-2xl border border-slate-100 p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left font-sans text-xs">
            <div className="flex flex-col gap-1">
              <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Order Reference</span>
              <span className="font-mono text-sm font-bold text-slate-900">{orderId}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Payment Method</span>
              <span className="font-bold text-slate-800 text-sm uppercase">
                {paymentMethod === 'cod' ? '💵 Cash on Delivery (COD)' : '💳 Secured Online Card'}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Customer Name</span>
              <span className="font-bold text-slate-800 text-sm">{customerName}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Estimated Delivery</span>
              <span className="font-bold text-orange-600 text-sm">3 - 5 Business Days (Tracked)</span>
            </div>
          </div>

          {/* Next Steps / Instructions */}
          <div className="w-full text-left bg-orange-600/5 border border-orange-500/10 rounded-2xl p-5 text-xs text-slate-700 leading-relaxed flex flex-col gap-2">
            <h4 className="font-bold text-orange-600 uppercase tracking-wider text-[10px]">What happens next?</h4>
            <p>1. <strong>Verification:</strong> A member of our courier verification team will call or WhatsApp you at <span className="font-bold">{phone || 'your phone number'}</span> to confirm your dispatch details.</p>
            <p>2. <strong>Express Shipping:</strong> Once verified, your pocket RC cars are carefully packed in a protective box and dispatched within 24 hours.</p>
            <p>3. <strong>Cash on Delivery (COD):</strong> Keep the exact cash total of <strong>Rs {finalTotal.toFixed(2)}</strong> ready. You will pay the courier agent upon physical receipt of your package.</p>
          </div>

          <button
            onClick={handleFinishCheckout}
            className="w-full sm:w-auto px-10 py-3.5 bg-slate-950 hover:bg-orange-600 text-white rounded-xl text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left" id="checkout-form-view">
      {/* Return to cart button */}
      <button 
        onClick={() => setCurrentView('collection')}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-orange-600 mb-6 transition cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>BACK TO CATALOG</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Hand: Checkout Form */}
        <form onSubmit={handleSubmitOrder} className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          
          {/* Section 1: Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-slate-900 border-b border-slate-100 pb-2">1. Contact Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">Email Address *</label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-orange-600 text-slate-800 font-semibold"
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">Phone Number * (For COD Call)</label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-orange-600 text-slate-800 font-semibold"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 2: Shipping */}
          <div className="flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-slate-900 border-b border-slate-100 pb-2">2. Delivery Address</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">First Name *</label>
                <input
                  type="text"
                  placeholder="John"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-orange-600 text-slate-800 font-semibold"
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">Last Name *</label>
                <input
                  type="text"
                  placeholder="Doe"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-orange-600 text-slate-800 font-semibold"
                  required
                />
              </div>
            </div>
            
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-600">Street Address *</label>
              <input
                type="text"
                placeholder="Apartment, suite, unit, building, street"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-orange-600 text-slate-800 font-semibold"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">City / Town *</label>
                <input
                  type="text"
                  placeholder="New York"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-orange-600 text-slate-800 font-semibold"
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">Postal / ZIP Code *</label>
                <input
                  type="text"
                  placeholder="10001"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-orange-600 text-slate-800 font-semibold"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 3: Payment */}
          <div className="flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-slate-900 border-b border-slate-100 pb-2">3. Payment Method</h3>
            <div className="flex flex-col gap-3">
              {/* COD Option - Exclusive */}
              <div className="flex items-start gap-3.5 p-5 rounded-2xl border-2 border-orange-600 bg-orange-50/5">
                <div className="mt-1 p-1.5 bg-orange-100 text-orange-600 rounded-lg">
                  <Truck className="w-5 h-5 text-orange-600" />
                </div>
                <div className="flex flex-col gap-1 text-left">
                  <span className="text-xs font-bold text-slate-950 uppercase tracking-wide flex items-center gap-1.5">
                    💵 Cash on Delivery (COD) <span className="bg-orange-600 text-white font-bold text-[8px] px-1.5 py-0.5 rounded">EXCLUSIVE GATEWAY</span>
                  </span>
                  <p className="text-[11px] text-slate-500 leading-normal mt-1">
                    Pay with physical cash, local mobile transfer, or debit card directly to our courier agent once your package is hand-delivered safely. Zero risk!
                  </p>
                  <p className="text-[11px] text-orange-700 font-bold mt-1">
                    ✓ Zero extra fees! Pay only the exact invoice total upon physical delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-orange-600 hover:bg-orange-700 text-white py-4 px-6 rounded-xl text-xs font-bold tracking-wider uppercase transition-colors shadow-lg cursor-pointer flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>CONFIRM & PLACE ORDER</span>
          </button>
        </form>

        {/* Right Hand: Cart Review Sidebar */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-100 rounded-3xl p-6 flex flex-col gap-5 text-left sticky top-28">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <ShoppingBag className="w-5 h-5 text-slate-900" />
            <h3 className="font-display font-bold text-base text-slate-900">Order Summary</h3>
          </div>

          {/* Cart Line Items */}
          <div className="flex flex-col gap-4 max-h-60 overflow-y-auto custom-scrollbar pr-1">
            {cart.map((item) => (
              <div key={`${item.product.id}-${item.variant.id}`} className="flex gap-3 items-center justify-between text-xs">
                <div className="flex gap-2.5 items-center">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    className="w-10 h-10 rounded-lg object-cover bg-white border border-slate-200 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 line-clamp-1">{item.product.title}</h4>
                    <span className="text-[9px] text-slate-400 uppercase font-semibold">{item.variant.options['Package'] || item.variant.name} (x{item.quantity})</span>
                  </div>
                </div>
                <span className="font-mono font-bold text-slate-950">₹{(item.variant.price * item.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>

          {/* Pricing Math Block */}
          <div className="border-t border-slate-200 pt-4 flex flex-col gap-2 text-xs font-semibold text-slate-600">
            <div className="flex justify-between">
              <span>Cart Subtotal</span>
              <span className="font-mono text-slate-950">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            {promoDiscount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>Discount (10% Off)</span>
                <span className="font-mono">-₹{discountAmount.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Shipping & Delivery</span>
              <span className="font-mono text-slate-950">
                {freeShippingUnlocked ? 'FREE' : `₹${shippingCost.toLocaleString('en-IN')}`}
              </span>
            </div>
            <div className="border-t border-slate-200 pt-3 flex justify-between text-sm font-bold text-slate-950">
              <span>Total Payment</span>
              <span className="font-mono">₹{finalTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Guarantee Badges */}
          <div className="bg-white border border-slate-200 p-4 rounded-xl flex flex-col gap-2 text-[10px] text-slate-500 font-semibold">
            <span className="font-bold text-slate-700 uppercase tracking-wider">🔒 Guaranteed SSL Security</span>
            <p className="leading-relaxed">All transaction credentials undergo active sandbox encryption. No physical payment cards are billed in this mock storefront experience.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
