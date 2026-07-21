import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, ChevronDown, CheckCircle2, ShieldCheck, Heart, Users, Compass, Search, AlertCircle, ArrowLeft, Clock, Truck } from 'lucide-react';
import { faqData } from '../data/faq';

// --- ABOUT US VIEW ---
export function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-left animate-fade-in-up" id="about-page">
      <div className="flex flex-col gap-8">
        
        {/* Header Block */}
        <div className="flex flex-col gap-3 text-center items-center">
          <span className="text-xs font-black text-orange-600 tracking-widest uppercase">OUR BRAND STORY</span>
          <h1 className="font-display font-black text-3xl sm:text-4xl text-slate-950 uppercase tracking-tight">ABOUT POCKET RC CARS</h1>
          <p className="text-sm text-slate-500 max-w-xl leading-relaxed">
            Pioneering the world of miniature high-performance desk racing and low-speed rock crawling.
          </p>
        </div>

        {/* Brand Mission illustrated */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-4">
          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex flex-col gap-2">
            <Heart className="w-5 h-5 text-orange-600" />
            <h4 className="font-bold text-slate-900 text-sm">Passionate Design</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed font-sans">Every single 1:76 ultra-micro car in our catalog undergoes comprehensive hardware calibration prior to packaging.</p>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex flex-col gap-2">
            <Users className="w-5 h-5 text-orange-600" />
            <h4 className="font-bold text-slate-900 text-sm">Hobbyist Community</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed font-sans">We support hundreds of racers globally, hosting online track custom challenges and giving away scale accessories.</p>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex flex-col gap-2">
            <Compass className="w-5 h-5 text-orange-600" />
            <h4 className="font-bold text-slate-900 text-sm">Hobbyist Warranties</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed font-sans">We back our micro cars with actual 1-year limited electronic repair guarantees and continuous parts availability.</p>
          </div>
        </div>

        {/* Story paragraph blocks */}
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 sm:p-8 font-sans text-xs sm:text-sm text-slate-700 leading-relaxed flex flex-col gap-4 font-medium">
          <p>Founded in 2024 by a small team of engineering hobbyists and remote control racing competitors, <strong>Pocket RC Cars</strong> was born out of a simple, fun realization: full-sized hobbies take up too much space, and desk toys are usually boring plastic statuettes.</p>
          <p>We set out to bridge that gap. By leveraging micro-battery advancements, advanced gyroscope ESP controllers, and digital proportional radio modules, we managed to package true, professional hobby-grade control into a chassis measuring less than 50mm long.</p>
          <p>Today, our pocket drifters, climbers, and buggies are loved by programmers, students, mechanical engineers, and parents alike. We turn mundane study tables and hectic office desks into thriving racing grand-prix tracks, bringing micro thrills straight to your fingertips.</p>
        </div>

      </div>
    </div>
  );
}

// --- FULL FAQS VIEW ---
export function FAQPage() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 text-left animate-fade-in-up" id="faq-page">
      <div className="flex flex-col gap-8">
        
        <div className="flex flex-col gap-3 text-center items-center">
          <span className="text-xs font-black text-orange-600 tracking-widest uppercase">CUSTOMER CENTER</span>
          <h1 className="font-display font-black text-3xl sm:text-4xl text-slate-950 uppercase tracking-tight">KNOWLEDGE BASE & FAQS</h1>
          <p className="text-sm text-slate-500 max-w-xl leading-relaxed">
            Find immediate, helpful answers to all of our commonly received technical and shipping queries below.
          </p>
        </div>

        {/* Categorized FAQs list */}
        <div className="flex flex-col gap-3.5 mt-2">
          {faqData.map((faq, idx) => {
            const isOpen = activeIdx === idx;
            return (
              <div 
                key={idx} 
                className="bg-slate-50 hover:bg-slate-100/70 border border-slate-200 rounded-xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setActiveIdx(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 font-bold text-slate-950 text-sm cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-orange-500 shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180 text-orange-600' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans border-t border-slate-200/50">
                    <p className="font-bold text-orange-600 uppercase text-[9px] tracking-wider mb-2">{faq.category} SUPPORT ANSWER:</p>
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

// --- CONTACT / SUPPORT VIEW ---
export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && msg.trim()) {
      setIsSent(true);
      setName('');
      setEmail('');
      setMsg('');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 text-left animate-fade-in-up" id="contact-page">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left column: Contact Info card */}
        <div className="lg:col-span-5 bg-slate-950 text-white rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-xl">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-black text-orange-500 tracking-widest uppercase">CUSTOMER CONCIERGE</span>
            <h2 className="font-display font-bold text-2xl uppercase tracking-tight">GET IN TOUCH</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Have questions about your order dispatch or need tuning advice? Shoot us a message or contact us directly.
            </p>
          </div>

          <div className="flex flex-col gap-4 text-xs font-semibold text-slate-300">
            <div className="flex items-center gap-3.5 border-b border-slate-800 pb-3">
              <Mail className="w-5 h-5 text-orange-500" />
              <div className="flex flex-col">
                <span className="text-slate-500 text-[10px]">EMAIL ADDRESS</span>
                <span className="text-white">support@pocketrccars.com</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 border-b border-slate-800 pb-3">
              <Phone className="w-5 h-5 text-orange-500" />
              <div className="flex flex-col">
                <span className="text-slate-500 text-[10px]">WHATSAPP HELPLINE</span>
                <span className="text-white">+1 (800) 555-POCKET</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <MapPin className="w-5 h-5 text-orange-500" />
              <div className="flex flex-col">
                <span className="text-slate-500 text-[10px]">FULFILLMENT HOUSE</span>
                <span className="text-white">Suite 400, Desk Racer Blvd, NYC</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-5 text-[10px] text-slate-500 flex flex-col gap-1.5 leading-relaxed">
            <strong className="text-slate-400 font-bold uppercase">HELPLINE HOURS:</strong>
            <span>Our support agents are active between 9:00 AM and 6:00 PM EST, Monday through Friday. We usually respond to emails in under 3 hours!</span>
          </div>
        </div>

        {/* Right column: Interactive form */}
        <div className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-5">
          <h3 className="font-display font-bold text-lg text-slate-900 border-b border-slate-100 pb-2">MESSAGE CONCIERGE FORM</h3>
          
          {isSent ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-5 flex flex-col gap-2">
              <span className="font-bold flex items-center gap-1.5 text-xs sm:text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                MESSAGE SENT SUCCESSFULLY!
              </span>
              <p className="text-xs text-slate-600 leading-normal font-sans">
                Thank you for contacting us! A Pocket RC tech wizard or order concierge will review your query and respond to your email in under 3 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-600">Your Full Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Alex Jones"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-600">Your Email Address *</label>
                  <input
                    type="email"
                    placeholder="alex@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5 text-xs font-semibold">
                <label className="text-slate-600">Your Message Details *</label>
                <textarea
                  placeholder="Ask about Cash on Delivery (COD), order tracking, or drift gyro tuning details..."
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-xs focus:outline-none h-32"
                  required
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-bold tracking-wider uppercase transition cursor-pointer flex items-center gap-1.5 w-fit"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}

// --- LEGAL: REFUND & REPLACEMENT POLICY ---
export function ReturnsPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 text-left font-sans text-slate-700 leading-relaxed animate-fade-in-up text-xs sm:text-sm font-medium" id="returns-policy-page">
      <div className="flex flex-col gap-6">
        <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-950 uppercase tracking-tight border-b border-slate-100 pb-3">Refund & Return Policy</h1>
        <p className="text-slate-500">Last updated: July 21, 2026</p>
        
        <div className="flex flex-col gap-4">
          <h3 className="font-bold text-slate-950 text-sm uppercase tracking-wide">7-Day Free Replacement Guarantee</h3>
          <p>We take absolute pride in our product durability and packaging. In the highly unlikely event that your pocket RC car arrives with any transit damages, battery faults, or technical defects, we will dispatch a brand new replacement package immediately at 100% zero cost to you!</p>
          <p>Simply send us a quick photo or a 5-second video highlighting the issue over email at <span className="text-orange-600 font-bold">support@pocketrccars.com</span> or WhatsApp within 7 days of receiving your box, and our team will handle the rest.</p>
        </div>

        <div className="flex flex-col gap-4 border-t border-slate-100 pt-5">
          <h3 className="font-bold text-slate-950 text-sm uppercase tracking-wide">1-Year Limited Hobby Warranty</h3>
          <p>Furthermore, all our micro scale toys are covered by our standard <strong>1-Year Limited Mechanical Warranty</strong>. This covers defects in digital proportional steering gears, rear differentials, gyroscope circuitry, and transmitter radios. If parts break due to normal wear-and-tear, we will mail replacement electronics or fix them at our warehouse.</p>
        </div>

        <div className="flex flex-col gap-4 border-t border-slate-100 pt-5">
          <h3 className="font-bold text-slate-950 text-sm uppercase tracking-wide">Hassle-Free Refunds</h3>
          <p>If you change your mind and would like a standard refund, we accept unopened, pristine packages returned back to our fulfillment center within 30 days of purchase. Once received, our auditing team will credit your payment immediately.</p>
        </div>
      </div>
    </div>
  );
}

// --- LEGAL: PRIVACY POLICY ---
export function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 text-left font-sans text-slate-700 leading-relaxed animate-fade-in-up text-xs sm:text-sm font-medium" id="privacy-policy-page">
      <div className="flex flex-col gap-6">
        <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-950 uppercase tracking-tight border-b border-slate-100 pb-3">Privacy Policy</h1>
        <p className="text-slate-500">Last updated: July 21, 2026</p>
        
        <p>At <strong>Pocket RC Cars</strong>, we respect your confidentiality. This Privacy Policy documents what data we collect when you browse, sign up, or purchase items from our online Shopify store replica, and how we protect it.</p>
        
        <div className="flex flex-col gap-4 border-t border-slate-100 pt-5">
          <h3 className="font-bold text-slate-950 text-sm uppercase tracking-wide">1. Information We Collect</h3>
          <p>When you browse or interact with our storefront, we collect standard credentials such as your email (for newsletters/promotions), physical street addresses (for tracked shipping dispatches), and phone numbers (specifically to verify and coordinate Cash on Delivery orders).</p>
        </div>

        <div className="flex flex-col gap-4 border-t border-slate-100 pt-5">
          <h3 className="font-bold text-slate-950 text-sm uppercase tracking-wide">2. Secured SSL Transacting</h3>
          <p>We implement strict 256-bit SSL encryption across all of our order workflows. No real credit card, financial, or personal password data is kept or billed inside our mock sandboxed storefront database.</p>
        </div>
      </div>
    </div>
  );
}

// --- LEGAL: SHIPPING POLICY ---
export function ShippingPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 text-left font-sans text-slate-700 leading-relaxed animate-fade-in-up text-xs sm:text-sm font-medium" id="shipping-policy-page">
      <div className="flex flex-col gap-6">
        <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-950 uppercase tracking-tight border-b border-slate-100 pb-3">Shipping & Delivery Policy</h1>
        <p className="text-slate-500">Last updated: July 21, 2026</p>
        
        <div className="flex flex-col gap-4">
          <h3 className="font-bold text-slate-950 text-sm uppercase tracking-wide">Fast Tracked Dispatches</h3>
          <p>We process and pack all pocket RC car orders with exceptional care. Every order is packed in heavy, protective custom bubble boxes and dispatched from our local fulfillment warehouse within <strong>24 hours</strong> of placement (excluding weekends).</p>
        </div>

        <div className="flex flex-col gap-4 border-t border-slate-100 pt-5">
          <h3 className="font-bold text-slate-950 text-sm uppercase tracking-wide">Shipping Speeds & Costs</h3>
          <ul className="list-disc list-inside space-y-2 text-xs">
            <li><strong>Standard Express Shipping:</strong> Takes 3 to 5 business days. Flat-rate cost is Rs 5.99.</li>
            <li><strong>Free Express Shipping:</strong> Automatically unlocked for all orders with subtotals over <strong>Rs 50.00</strong>!</li>
          </ul>
        </div>

        <div className="flex flex-col gap-4 border-t border-slate-100 pt-5">
          <h3 className="font-bold text-slate-950 text-sm uppercase tracking-wide">Cash on Delivery (COD) Protocol</h3>
          <p>For shoppers utilizing our <strong>Cash on Delivery (COD)</strong> facility, our delivery dispatch team will make a short verification call or send a WhatsApp message to confirm your exact delivery coordinates before shipping.</p>
          <p>Please ensure that the exact cash total is kept ready for your courier agent when they physically hand-deliver your pocket RC package to your doorstep.</p>
        </div>
      </div>
    </div>
  );
}

// --- ORDER TRACKER VIEW ---
interface OrderTrackerPageProps {
  setCurrentView: (view: string) => void;
}

export function OrderTrackerPage({ setCurrentView }: OrderTrackerPageProps) {
  const [orderId, setOrderId] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [trackedId, setTrackedId] = useState('');
  const [error, setError] = useState('');

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) {
      setError('Please enter a valid Order ID.');
      setIsTracking(false);
      return;
    }

    setError('');
    setIsLoading(true);
    setIsTracking(false);

    setTimeout(() => {
      setIsLoading(false);
      setIsTracking(true);
      setTrackedId(orderId.trim().toUpperCase());
    }, 850);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 text-left animate-fade-in-up font-sans" id="order-tracker-page">
      {/* Back to store */}
      <button 
        onClick={() => setCurrentView('collection')}
        className="flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 transition cursor-pointer select-none mb-10 group"
      >
        <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
        <span>Back to store</span>
      </button>

      {/* Main Track Section */}
      <div className="flex flex-col gap-1.5">
        <span className="text-[11px] font-black tracking-[0.2em] text-red-600 uppercase">
          TRACK YOUR ORDER
        </span>
        <h1 className="font-display font-black text-3xl sm:text-4xl text-slate-950 uppercase tracking-tight leading-none mt-1">
          Where's my drift?
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-4 font-medium">
          Enter the order ID from your WhatsApp / SMS confirmation. Looks like <span className="font-bold text-slate-800">PRC-XXXXXXXX</span>.
        </p>
      </div>

      {/* Input container */}
      <form onSubmit={handleTrack} className="mt-6 flex flex-col sm:flex-row gap-3 w-full">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="PRC-A1B2C3D4"
            value={orderId}
            onChange={(e) => {
              setOrderId(e.target.value);
              if (error) setError('');
            }}
            className="w-full bg-white text-slate-900 border-2 border-red-600 rounded-xl pl-11 pr-4 py-3.5 text-xs sm:text-sm font-semibold focus:outline-none placeholder:text-slate-300 shadow-sm"
          />
        </div>
        <button
          type="submit"
          className="px-8 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs sm:text-sm tracking-wider transition cursor-pointer select-none shadow hover:shadow-md shrink-0 flex items-center justify-center min-w-[110px]"
        >
          {isLoading ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            'Track'
          )}
        </button>
      </form>

      {/* Helper message below search input */}
      <div className="mt-3.5 flex items-start gap-1.5 text-red-600">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
        <span className="text-[11px] sm:text-xs font-semibold leading-normal">
          Order IDs look like PRC-XXXXXXXX (the format on your WhatsApp confirmation).
        </span>
      </div>

      {error && (
        <div className="mt-3 text-xs font-semibold text-red-600">
          {error}
        </div>
      )}

      {/* Live Tracking Status Panel */}
      {isTracking && (
        <div className="mt-10 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 animate-fade-in-up">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-5 mb-6">
            <div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">ORDER IDENTIFIER</span>
              <span className="font-mono font-bold text-slate-900 text-base">{trackedId}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                In Transit via Express Air
              </span>
            </div>
          </div>

          {/* Stepper tracker */}
          <div className="flex flex-col gap-6">
            {/* Step 1 */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center text-white text-xs font-bold shadow-sm shrink-0">
                  ✓
                </div>
                <div className="w-[2px] bg-emerald-600 flex-1 my-1 min-h-[30px]"></div>
              </div>
              <div className="flex flex-col gap-1 text-left pb-4">
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">Order Placed & Verified</h4>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Your checkout is verified. Digital invoice generated and approved for dispatch.</p>
                <span className="text-[10px] text-slate-400 font-bold font-mono uppercase">July 20, 2026 - 10:45 AM</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center text-white text-xs font-bold shadow-sm shrink-0">
                  ✓
                </div>
                <div className="w-[2px] bg-emerald-600 flex-1 my-1 min-h-[30px]"></div>
              </div>
              <div className="flex flex-col gap-1 text-left pb-4">
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">Courier Handover & Packing</h4>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Secured in a heavy, impact-resistant bubble box at our Yelahanka, Bengaluru warehouse.</p>
                <span className="text-[10px] text-slate-400 font-bold font-mono uppercase">July 20, 2026 - 4:15 PM</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center text-white text-xs font-bold shadow-sm shrink-0">
                  ✓
                </div>
                <div className="w-[2px] bg-emerald-600 flex-1 my-1 min-h-[30px]"></div>
              </div>
              <div className="flex flex-col gap-1 text-left pb-4">
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">Dispatched from Bangalore Hub</h4>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Package departed Bengaluru sorting facility. Loaded onto Express Air cargo transit.</p>
                <span className="text-[10px] text-slate-400 font-bold font-mono uppercase">July 21, 2026 - 9:00 AM</span>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-6 h-6 rounded-full bg-red-100 border border-red-300 flex items-center justify-center text-red-600 text-xs font-bold shadow-sm shrink-0 animate-pulse">
                  ⟳
                </div>
                <div className="w-[2px] bg-slate-200 flex-1 my-1 min-h-[30px]"></div>
              </div>
              <div className="flex flex-col gap-1 text-left pb-4">
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  In Transit to Delivery Station
                </h4>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Package is en-route to your nearest distribution hub. Expected arrival within 12-24 hours.</p>
                <span className="text-[10px] text-red-500 font-bold font-mono uppercase">IN PROGRESS</span>
              </div>
            </div>

            {/* Step 5 */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-6 h-6 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 text-xs font-bold shrink-0">
                  ✓
                </div>
              </div>
              <div className="flex flex-col gap-1 text-left">
                <h4 className="text-xs sm:text-sm font-bold text-slate-400">Delivered & Signed</h4>
                <p className="text-[11px] sm:text-xs text-slate-400 font-medium">Receive physical delivery and pay via Cash on Delivery (COD) directly to courier agent.</p>
                <span className="text-[10px] text-slate-400 font-bold font-mono uppercase">PENDING</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Thin Divider */}
      <div className="border-t border-slate-200 my-10 w-full"></div>

      {/* Help section at bottom */}
      <div className="flex flex-col gap-4 font-sans text-left">
        <span className="text-[11px] font-black tracking-[0.2em] text-red-600 uppercase">
          CAN'T FIND YOUR ORDER ID?
        </span>
        <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
          Check the WhatsApp confirmation we sent to <span className="font-bold text-slate-900">+91 63623 46498</span> after your order. The ID is in the first message and looks like <span className="font-bold text-slate-900 font-mono text-xs">PRC-XXXXXXXX</span>.
        </p>
        <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed mt-1">
          Still stuck? <a href="https://wa.me/916362346498" target="_blank" rel="noopener noreferrer" className="text-red-600 font-bold hover:underline">WhatsApp us</a> your name + delivery PIN and we'll find it.
        </p>
      </div>
    </div>
  );
}
